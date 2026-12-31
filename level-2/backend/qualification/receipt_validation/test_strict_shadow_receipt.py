"""Synthetic fixtures only; no image, network or provider operations."""
import hashlib
import json
import unittest

from strict_shadow_receipt import CHECKS, PREFIX, SCHEMA, validate_receipt

REV = "a" * 40
VALID = {"schema": SCHEMA, "source_revision": REV, "result": "PASS",
         "checks": sorted(CHECKS)}


def raw_line(encoded):
    return PREFIX + encoded + " sha256=" + hashlib.sha256(encoded.encode()).hexdigest()


def line(**changes):
    return raw_line(json.dumps(dict(VALID, **changes)))


class ReceiptTests(unittest.TestCase):
    def test_valid(self):
        self.assertEqual(validate_receipt("noise\n" + line() + "\nend", REV, 1, 42), VALID)

    def test_order_independent(self):
        self.assertEqual(set(validate_receipt(line(checks=list(reversed(VALID["checks"]))), REV, 1, 42)["checks"]), CHECKS)

    def test_duplicate_check(self):
        with self.assertRaises(ValueError):
            validate_receipt(line(checks=VALID["checks"] + [VALID["checks"][0]]), REV, 1, 42)

    def test_extra_contradictory_fields(self):
        with self.assertRaises(ValueError):
            validate_receipt(line(failure_type="CheckFailed", failure_code="socket_only"), REV, 1, 42)

    def test_duplicate_json_member(self):
        with self.assertRaises(ValueError):
            validate_receipt(raw_line(json.dumps(VALID)[:-1] + ', "result": "PASS"}'), REV, 1, 42)

    def test_missing_key(self):
        missing = dict(VALID)
        del missing["result"]
        with self.assertRaises(ValueError):
            validate_receipt(raw_line(json.dumps(missing)), REV, 1, 42)

    def test_bad_check_types(self):
        for checks in (None, {}, "restricted_roles", [None] * 6, [[]] * 6):
            with self.subTest(checks=checks), self.assertRaises(ValueError):
                validate_receipt(line(checks=checks), REV, 1, 42)

    def test_wrong_check(self):
        with self.assertRaises(ValueError):
            validate_receipt(line(checks=VALID["checks"][:-1] + ["unknown"]), REV, 1, 42)

    def test_missing_check(self):
        with self.assertRaises(ValueError):
            validate_receipt(line(checks=VALID["checks"][:-1]), REV, 1, 42)

    def test_invalid_digest(self):
        with self.assertRaises(ValueError):
            validate_receipt(line()[:-64] + "0" * 64, REV, 1, 42)

    def test_wrong_revision(self):
        with self.assertRaises(ValueError):
            validate_receipt(line(source_revision="b" * 40), REV, 1, 42)

    def test_bad_expected_revision(self):
        with self.assertRaises(ValueError):
            validate_receipt(line(), "a", 1, 42)

    def test_wrong_identity(self):
        for changes in ({"schema": "v2"}, {"result": "FAIL"}):
            with self.subTest(changes=changes), self.assertRaises(ValueError):
                validate_receipt(line(**changes), REV, 1, 42)

    def test_wrong_exit(self):
        for statuses in ((0, 42), (1, 0), (True, 42), (1, 42.0)):
            with self.subTest(statuses=statuses), self.assertRaises(ValueError):
                validate_receipt(line(), REV, *statuses)

    def test_multiple_or_missing_receipts(self):
        for log in ("", line() + "\n" + line(), line() + "\nEA_SHADOW_RECEIPT"):
            with self.subTest(log=log[:20]), self.assertRaises(ValueError):
                validate_receipt(log, REV, 1, 42)

    def test_malformed_json(self):
        for encoded in ("{", "[]", "null", '{"a": NaN}'):
            with self.subTest(encoded=encoded), self.assertRaises(ValueError):
                validate_receipt(raw_line(encoded), REV, 1, 42)


if __name__ == "__main__":
    unittest.main()
