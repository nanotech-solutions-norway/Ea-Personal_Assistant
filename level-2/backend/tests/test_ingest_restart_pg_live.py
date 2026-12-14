"""Disposable CI-only PostgreSQL ingestion restart and replay tests.

These tests exercise the existing store and application, not a live provider,
production database, managed deployment or business writer.
"""
import base64
from concurrent.futures import ThreadPoolExecutor
import json
import os
import pathlib
import subprocess
import sys
import unittest
import uuid

ROOT = pathlib.Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "runtime"))

from ea_runtime.events import parse_gmail_pubsub
from ea_runtime.postgres_store import PostgresEventStore

DSN = os.getenv("EA_TEST_DATABASE_URL", "")
CI = os.getenv("GITHUB_ACTIONS") == "true"

# Each invocation creates a fresh Python interpreter, application and store.
CHILD = """
import io, json, os, sys
from ea_runtime.app import create_app
from ea_runtime.auth import AllowAllTestAuthenticator
from ea_runtime.postgres_store import PostgresEventStore
from preflight import REQUIRED

data = json.load(sys.stdin)
env = dict.fromkeys(REQUIRED, "synthetic")
env.update(EA_ENV="test", EA_LEVEL_2B_ENABLED="false",
           EA_EXTERNAL_SEND_ENABLED="false", EA_EXTERNAL_CALENDAR_ENABLED="false")
app = create_app(store=PostgresEventStore.from_dsn(os.environ["EA_TEST_DATABASE_URL"]),
                 authenticator=AllowAllTestAuthenticator(), env=env)
body = json.dumps(data["payload"]).encode()
seen = {}
def start(status, headers):
    seen["status"] = status
    seen["headers"] = dict(headers)
response = b"".join(app({"PATH_INFO": "/hooks/gmail",
    "REQUEST_METHOD": "POST", "CONTENT_LENGTH": str(len(body)),
    "wsgi.input": io.BytesIO(body)}, start))
if data["lose_ack"]:
    assert seen["status"].startswith("204"), seen
    os._exit(77)  # insert committed; caller has not received the result
print(json.dumps({"status": seen["status"],
                  "body": json.loads(response) if response else {}}))
"""


@unittest.skipUnless(CI and DSN, "Requires existing disposable GitHub CI database")
class IngestRestartTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        import psycopg
        from psycopg.conninfo import conninfo_to_dict
        cfg = conninfo_to_dict(DSN)
        # Refuse to run destructive setup against a non-CI target.
        if (cfg.get("host"), cfg.get("port"), cfg.get("dbname"), cfg.get("user")) != (
                "localhost", "5432", "ea_ci_synthetic", "postgres"):
            raise RuntimeError("Unexpected synthetic database target")
        cls.psycopg = psycopg
        with psycopg.connect(DSN) as conn:
            with conn.cursor() as cur:
                for cmd in (ROOT / "sql" / "002_ingestion_events.sql").read_text(
                        encoding="utf-8").split(";"):
                    if cmd.strip() and any(
                            not line.lstrip().startswith("--") and line.strip()
                            for line in cmd.splitlines()):
                        cur.execute(cmd)

    def setUp(self):
        unique = uuid.uuid4().hex
        self.payload = {"message": {
            "messageId": "synthetic-" + unique,
            "data": base64.b64encode(json.dumps({
                "emailAddress": "synthetic@example.invalid", "historyId": "123456"
            }).encode()).decode()}}
        self.event = parse_gmail_pubsub(self.payload)

    def fresh_process(self, lose_ack=False):
        env = dict(os.environ)
        env["PYTHONPATH"] = str(ROOT / "runtime")
        return subprocess.run(
            [sys.executable, "-c", CHILD],
            input=json.dumps({"payload": self.payload, "lose_ack": lose_ack}),
            capture_output=True, text=True, timeout=30, cwd=ROOT, env=env,
        )

    def independent_rows(self):
        with self.psycopg.connect(DSN) as conn:
            with conn.cursor() as cur:
                cur.execute(
                    "SELECT event_id, source, cursor_value, resource_key, "
                    "event_kind, metadata, processing_status FROM ea_ingest_events "
                    "WHERE event_id=%s", (self.event.event_id,))
                return cur.fetchall()

    def assert_exact_one(self):
        rows = self.independent_rows()
        self.assertEqual(rows, [(
            self.event.event_id, self.event.source, self.event.cursor,
            self.event.resource_key, self.event.event_kind,
            self.event.metadata, "RECEIVED")])

    def test_replay_after_new_interpreter_is_duplicate(self):
        first = self.fresh_process()
        self.assertEqual(first.returncode, 0, first.stderr)
        self.assertTrue(json.loads(first.stdout)["status"].startswith("204"))
        self.assert_exact_one()
        second = self.fresh_process()
        self.assertEqual(second.returncode, 0, second.stderr)
        response = json.loads(second.stdout)
        self.assertTrue(response["status"].startswith("200"))
        self.assertIs(response["body"]["duplicate"], True)
        self.assertEqual(response["body"]["event_id"], self.event.event_id)
        self.assert_exact_one()

    def test_commit_then_lost_ack_replay_is_duplicate(self):
        first = self.fresh_process(lose_ack=True)
        self.assertEqual(first.returncode, 77, first.stderr)
        self.assertEqual(first.stdout, "")
        self.assert_exact_one()
        second = self.fresh_process()
        self.assertEqual(second.returncode, 0, second.stderr)
        self.assertIs(json.loads(second.stdout)["body"]["duplicate"], True)
        self.assert_exact_one()

    def test_concurrent_duplicate_ingestion_single_insert(self):
        def attempt(_):
            return PostgresEventStore.from_dsn(DSN).put_if_absent(self.event)
        with ThreadPoolExecutor(max_workers=8) as pool:
            results = list(pool.map(attempt, range(8)))
        self.assertEqual(results.count(True), 1)
        self.assertEqual(results.count(False), 7)
        self.assert_exact_one()


if __name__ == "__main__":
    unittest.main()
