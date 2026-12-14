"""Synthetic P2 replay across clean Python processes; no provider or persistence."""
import json
import pathlib
import subprocess
import sys
import unittest

ROOT = pathlib.Path(__file__).resolve().parents[3]

CHILD = """
from dataclasses import asdict, replace
import json, sys
from workstreams.p2.read_only import reconcile_read_only
from workstreams.p2.tests.test_read_only import quotation, technical, sent, inbound
mode = sys.argv[1]
base = quotation()
if mode == "repeat":
    base = replace(base, sent=base.sent * 3, inbound=base.inbound * 2)
elif mode == "conflict":
    base = replace(base, sent=(sent(ref="SYNTHETIC-A"), sent(ref="SYNTHETIC-B")))
elif mode == "conflict_reversed":
    base = replace(base, sent=(sent(ref="SYNTHETIC-B"), sent(ref="SYNTHETIC-A")))
elif mode == "tie":
    base = replace(technical(), inbound=(inbound(at=sent().observed_at_utc),))
elif mode == "clear":
    base = replace(technical(), order_record_crm_link="EA-TEST-LEAD-A",
                   crm_next_actor="EXTERNAL", crm_claims_unsent_draft=False,
                   crm_last_source_message="m-out-2", source_coverage="BOUNDED_COMPLETE")
print(json.dumps(asdict(reconcile_read_only(base)), sort_keys=True))
"""


class ProcessReplayTests(unittest.TestCase):
    def run_fixture(self, mode):
        p = subprocess.run([sys.executable, "-c", CHILD, mode], cwd=ROOT,
                           capture_output=True, text=True, timeout=20)
        self.assertEqual(p.returncode, 0, p.stderr)
        result = json.loads(p.stdout)
        self.assertEqual(result["business_writes"], [])
        self.assertEqual(result["external_actions"], [])
        return result

    @staticmethod
    def codes(report):
        return {finding["code"] for finding in report["findings"]}

    def test_fresh_process_repeat_matches_original(self):
        a = self.run_fixture("baseline")
        b = self.run_fixture("repeat")
        self.assertEqual(a, b)
        self.assertEqual(a["status"], "RECONCILIATION_PROPOSED")
        self.assertTrue({"LATEST_QUOTE_NOT_DOCUMENT_INDEXED",
                         "PRESERVE_OLDER_QUOTE_VERSION",
                         "QUOTE_ATTACHMENT_METADATA_ONLY",
                         "SOURCE_COVERAGE_PARTIAL"} <= self.codes(a))

    def test_conflicting_replay_is_order_independent_and_held(self):
        a = self.run_fixture("conflict")
        b = self.run_fixture("conflict_reversed")
        self.assertEqual(a, b)
        self.assertEqual(a["status"], "BLOCKED_SOURCE_IDENTITY")
        self.assertIn("CONFLICTING_SOURCE_MESSAGE", self.codes(a))
        self.assertNotIn("LATEST_QUOTE_NOT_DOCUMENT_INDEXED", self.codes(a))

    def test_equal_timestamp_is_held_in_fresh_process(self):
        result = self.run_fixture("tie")
        self.assertEqual(result["status"], "BLOCKED_SOURCE_IDENTITY")
        self.assertIn("AMBIGUOUS_SOURCE_ORDER", self.codes(result))
        self.assertNotIn("CRM_ACTION_OWNER_STALE", self.codes(result))

    def test_clear_fixture_does_not_invent_findings(self):
        result = self.run_fixture("clear")
        self.assertEqual(result["status"], "READ_ONLY_NO_DISCREPANCY")
        self.assertEqual(result["findings"], [])


if __name__ == "__main__":
    unittest.main()
