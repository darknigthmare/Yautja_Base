"""Research-only manifest validator. Requires jsonschema. No runtime export."""
import argparse
import json
from pathlib import Path
from jsonschema import Draft202012Validator

def validate(records, schema, root):
    validator = Draft202012Validator(schema)
    issues = []
    seen = set()
    for i, record in enumerate(records):
        for error in validator.iter_errors(record):
            issues.append({"index": i, "code": "schema", "detail": error.message})
        if not isinstance(record, dict):
            continue
        key = tuple(str(record.get(k, "")) for k in ("piece_model_id", "body_profile_id", "view", "anchor_id", "material_id", "finish_id", "damage_state"))
        if key in seen:
            issues.append({"index": i, "code": "duplicate_representation", "detail": list(key)})
        seen.add(key)
        if record.get("status") == "validated" and isinstance(record.get("asset_path"), str):
            path = (root / record["asset_path"]).resolve()
            if not path.is_relative_to(root.resolve()) or not path.is_file():
                issues.append({"index": i, "code": "missing_or_external_asset", "detail": record["asset_path"]})
    return {"records": len(records), "issues": issues, "valid": not issues}

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("manifest", type=Path)
    parser.add_argument("--root", type=Path, default=Path.cwd())
    parser.add_argument("--schema", type=Path, default=Path(__file__).with_name("organic-equipment-asset-manifest-schema-01.json"))
    args = parser.parse_args()
    records = json.loads(args.manifest.read_text(encoding="utf-8"))
    if not isinstance(records, list):
        parser.error("manifest must be a JSON array")
    schema = json.loads(args.schema.read_text(encoding="utf-8"))
    Draft202012Validator.check_schema(schema)
    report = validate(records, schema, args.root)
    print(json.dumps(report, ensure_ascii=False, indent=2))
    raise SystemExit(0 if report["valid"] else 1)

if __name__ == "__main__":
    main()
