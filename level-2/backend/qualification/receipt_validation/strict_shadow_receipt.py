"""Offline validation for synthetic EA shadow receipts; no provider access."""
import hashlib
import json
import re

PREFIX = "EA_SHADOW_RECEIPT "
SCHEMA = "ea.synthetic.shadow.v1"
KEYS = {"schema", "source_revision", "result", "checks"}
CHECKS = {"restricted_roles", "fresh_interpreter_replay", "lost_ack_replay",
          "concurrent_single_insert", "independent_readback", "local_cluster_stop"}


def _unique_object(pairs):
    result = {}
    for key, value in pairs:
        if key in result:
            raise ValueError("duplicate JSON member")
        result[key] = value
    return result


def _bad_constant(value):
    raise ValueError("invalid JSON constant")


def validate_receipt(log, source_revision, default_status, test_status):
    """Return validated PASS receipt or raise ValueError; statuses are independent."""
    if (type(default_status) is not int or default_status != 1
            or type(test_status) is not int or test_status != 42):
        raise ValueError("unexpected exit status")
    if type(source_revision) is not str or not re.fullmatch(r"[0-9a-f]{40}", source_revision):
        raise ValueError("invalid expected revision")
    if type(log) is not str:
        raise ValueError("invalid log")
    receipts = [line for line in log.splitlines() if line.startswith(PREFIX.rstrip())]
    if len(receipts) != 1 or not receipts[0].startswith(PREFIX):
        raise ValueError("expected exactly one receipt")
    encoded, sep, digest = receipts[0][len(PREFIX):].rpartition(" sha256=")
    if (not sep or not re.fullmatch(r"[0-9a-f]{64}", digest)
            or hashlib.sha256(encoded.encode()).hexdigest() != digest):
        raise ValueError("receipt digest mismatch")
    receipt = json.loads(encoded, object_pairs_hook=_unique_object,
                         parse_constant=_bad_constant)
    if type(receipt) is not dict or set(receipt) != KEYS:
        raise ValueError("unexpected receipt fields")
    if (receipt["schema"] != SCHEMA or receipt["source_revision"] != source_revision
            or receipt["result"] != "PASS"):
        raise ValueError("receipt identity or result mismatch")
    checks = receipt["checks"]
    if (type(checks) is not list or len(checks) != len(CHECKS)
            or any(type(check) is not str for check in checks) or set(checks) != CHECKS):
        raise ValueError("unexpected receipt checks")
    return receipt
