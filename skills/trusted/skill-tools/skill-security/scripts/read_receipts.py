"""Reconcile a supplied file inventory with read receipts. No file access."""
import json
import sys


def reconcile(record):
    required = record["required"]
    events = record["events"]
    if (not isinstance(required, list) or not required
            or not all(isinstance(p, str) and p.strip() for p in required)
            or len(set(required)) != len(required) or not isinstance(events, list)):
        raise ValueError("Expected distinct required paths and an event list")
    files = {p: {"status": "unverified"} for p in required}
    for event in events:
        path, status, ref = event["path"], event["status"], event["ref"]
        if (path not in files or status not in ("full", "partial", "failed", "indirect")
                or not isinstance(ref, str) or not ref.strip()):
            raise ValueError("Check the path, status and source reference of each event")
        if files[path]["status"] != "full":
            files[path] = {"status": status, "ref": ref}
    return {"complete": all(f["status"] == "full" for f in files.values()), "files": files}


if __name__ == "__main__":
    try:
        result = reconcile(json.load(sys.stdin))
        print(json.dumps(result, ensure_ascii=True))
        sys.exit(0 if result["complete"] else 1)
    except (TypeError, ValueError, KeyError) as error:
        print(f"Invalid record: {error}", file=sys.stderr)
        sys.exit(2)
