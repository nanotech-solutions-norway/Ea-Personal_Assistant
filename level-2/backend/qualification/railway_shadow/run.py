"""One-shot, synthetic-only PostgreSQL acceptance candidate. Never serve traffic."""
import base64
from concurrent.futures import ThreadPoolExecutor
import hashlib
import json
import os
from pathlib import Path
import runpy
import subprocess
import sys
import tempfile
import uuid

ROOT = Path("/app")
PG = Path("/usr/lib/postgresql/15/bin")
PASS_EXIT, FAIL_EXIT = 42, 43
SAFE_ENV = {"PATH": "/usr/local/bin:/usr/bin:/bin", "LANG": "C.UTF-8",
            "PYTHONPATH": str(ROOT / "runtime"), "HOME": "/tmp"}


class CheckFailed(RuntimeError):
    """A fixed, non-sensitive check code."""


def require(condition, label):
    if not condition:
        raise CheckFailed(label)


def command(args, seconds=25):
    return subprocess.run([str(x) for x in args], check=True, timeout=seconds,
                          env=SAFE_ENV, stdout=subprocess.DEVNULL,
                          stderr=subprocess.DEVNULL)


def execute():
    # Do not inherit provider variables, libpq defaults, or credentials.
    os.environ.clear()
    os.environ.update(SAFE_ENV)
    require(os.geteuid() != 0, "nonroot")
    import psycopg
    from psycopg import sql
    from psycopg.conninfo import make_conninfo
    from ea_runtime.events import parse_gmail_pubsub
    from ea_runtime.postgres_store import PostgresEventStore

    fixture = runpy.run_path(str(ROOT / "tests/test_ingest_restart_pg_live.py"))
    child = fixture["CHILD"]  # reuse existing fresh-interpreter / lost-ACK fixture
    with tempfile.TemporaryDirectory(prefix="ea-shadow-", dir="/tmp") as tmp:
        root = Path(tmp)
        data, sock = root / "db", root / "sock"
        sock.mkdir(mode=0o700)
        command([PG / "initdb", "-D", data, "-U", "postgres",
                 "--auth-local=peer", "--auth-host=reject", "--no-locale", "--encoding=UTF8"])
        (data / "pg_hba.conf").write_text(
            "local all postgres peer\n"
            "local ea_ci_synthetic ea_shadow_writer,ea_shadow_reader scram-sha-256\n"
            "local all all reject\n", encoding="utf-8")
        ctl = [PG / "pg_ctl", "-D", data]
        common = dict(host=str(sock), port=5432, connect_timeout=5,
                      sslmode="disable", options="-c statement_timeout=10000")
        admin_dsn = make_conninfo(**common, dbname="postgres", user="postgres")
        try:
            command(ctl + ["-l", root / "postgres.log", "-o",
                           f"-c listen_addresses='' -k {sock} -c unix_socket_permissions=0700",
                           "-w", "-t", "15", "start"])
            writer_pw, reader_pw = uuid.uuid4().hex, uuid.uuid4().hex
            with psycopg.connect(admin_dsn, autocommit=True) as admin:
                admin.execute("CREATE DATABASE ea_ci_synthetic")
                admin.execute("REVOKE CONNECT ON DATABASE ea_ci_synthetic FROM PUBLIC")
                for role, pw in (("ea_shadow_writer", writer_pw),
                                 ("ea_shadow_reader", reader_pw)):
                    admin.execute(sql.SQL("CREATE ROLE {} LOGIN NOSUPERUSER NOCREATEDB NOCREATEROLE NOBYPASSRLS PASSWORD {}").format(
                        sql.Identifier(role), sql.Literal(pw)))
                    admin.execute(sql.SQL("GRANT CONNECT ON DATABASE ea_ci_synthetic TO {}").format(sql.Identifier(role)))
            schema_dsn = make_conninfo(admin_dsn, dbname="ea_ci_synthetic")
            with psycopg.connect(schema_dsn) as db:
                db.execute("REVOKE ALL ON SCHEMA public FROM PUBLIC")
                db.execute((ROOT / "sql/002_ingestion_events.sql").read_text(encoding="utf-8"))
                db.execute("GRANT USAGE ON SCHEMA public TO ea_shadow_writer, ea_shadow_reader")
                db.execute("GRANT SELECT, INSERT ON ea_ingest_events TO ea_shadow_writer")
                db.execute("GRANT SELECT ON ea_ingest_events TO ea_shadow_reader")
                require(db.execute("SHOW listen_addresses").fetchone() == ("",), "socket_only")
            writer = make_conninfo(**common, dbname="ea_ci_synthetic",
                                   user="ea_shadow_writer", password=writer_pw)
            reader = make_conninfo(**common, dbname="ea_ci_synthetic",
                                   user="ea_shadow_reader", password=reader_pw)
            with psycopg.connect(reader) as db:
                require(db.execute("SELECT current_user").fetchone() == ("ea_shadow_reader",), "reader_identity")
                try:
                    db.execute("DELETE FROM ea_ingest_events WHERE FALSE")
                except psycopg.errors.InsufficientPrivilege:
                    db.rollback()
                else:
                    raise CheckFailed("reader_write_allowed")
            with psycopg.connect(writer) as db:
                require(db.execute("SELECT current_user").fetchone() == ("ea_shadow_writer",), "writer_identity")
                try:
                    db.execute("DELETE FROM ea_ingest_events WHERE FALSE")
                except psycopg.errors.InsufficientPrivilege:
                    db.rollback()
                else:
                    raise CheckFailed("writer_delete_allowed")

            def payload():
                return {"message": {"messageId": "synthetic-" + uuid.uuid4().hex,
                    "data": base64.b64encode(json.dumps({
                        "emailAddress": "synthetic@example.invalid",
                        "historyId": "123456"}).encode()).decode()}}

            def invoke(event, lose_ack=False):
                return subprocess.run([sys.executable, "-c", child],
                    input=json.dumps({"payload": event, "lose_ack": lose_ack}),
                    capture_output=True, text=True, timeout=20, cwd=ROOT,
                    env={**SAFE_ENV, "EA_TEST_DATABASE_URL": writer})

            def exact_row(event):
                with psycopg.connect(reader) as db:
                    rows = db.execute("SELECT event_id, source, cursor_value, resource_key, "
                        "event_kind, metadata, processing_status FROM ea_ingest_events WHERE event_id=%s",
                        (event.event_id,)).fetchall()
                require(rows == [(event.event_id, event.source, event.cursor,
                    event.resource_key, event.event_kind, event.metadata, "RECEIVED")], "independent_readback")

            first = payload()
            result = invoke(first)
            require(result.returncode == 0 and json.loads(result.stdout)["status"].startswith("204"), "first_commit")
            exact_row(parse_gmail_pubsub(first))
            result = invoke(first)
            require(result.returncode == 0 and json.loads(result.stdout)["body"]["duplicate"] is True, "fresh_replay")
            exact_row(parse_gmail_pubsub(first))
            second = payload()
            result = invoke(second, lose_ack=True)
            require(result.returncode == 77 and result.stdout == "", "lost_ack")
            exact_row(parse_gmail_pubsub(second))
            result = invoke(second)
            require(result.returncode == 0 and json.loads(result.stdout)["body"]["duplicate"] is True, "lost_ack_replay")
            exact_row(parse_gmail_pubsub(second))
            third = parse_gmail_pubsub(payload())
            with ThreadPoolExecutor(max_workers=8) as pool:
                results = list(pool.map(lambda _: PostgresEventStore.from_dsn(writer).put_if_absent(third), range(8)))
            require(results.count(True) == 1 and results.count(False) == 7, "concurrent_replay")
            exact_row(third)
        finally:
            # Provider deadline remains the independent hard stop.
            if (data / "postmaster.pid").exists():
                command(ctl + ["-m", "immediate", "-w", "-t", "10", "stop"], seconds=15)
    return ["restricted_roles", "fresh_interpreter_replay", "lost_ack_replay",
            "concurrent_single_insert", "independent_readback", "local_cluster_stop"]


def main():
    receipt = {"schema": "ea.synthetic.shadow.v1", "source_revision": "unknown",
               "result": "FAIL", "checks": []}
    try:
        revision = (ROOT / "source-revision").read_text().strip()
        require(len(revision) == 40 and all(x in "0123456789abcdef" for x in revision), "source_revision")
        receipt["source_revision"] = revision
        receipt["checks"] = execute()
        receipt["result"] = "PASS"
    except Exception as exc:
        # Never print exception payload, DSN, provider environment, or DB logs.
        receipt["failure_type"] = type(exc).__name__
        if isinstance(exc, CheckFailed):
            receipt["failure_code"] = str(exc)  # only fixed internal check labels
    encoded = json.dumps(receipt, sort_keys=True, separators=(",", ":")).encode()
    print("EA_SHADOW_RECEIPT " + encoded.decode() + " sha256=" + hashlib.sha256(encoded).hexdigest(), flush=True)
    return PASS_EXIT if receipt["result"] == "PASS" else FAIL_EXIT


if __name__ == "__main__":
    raise SystemExit(main())
