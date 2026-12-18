import json
import tempfile
import unittest
from pathlib import Path
from validate_organic_asset_manifest import validate
from jsonschema import Draft202012Validator

SCHEMA = json.loads(Path(__file__).with_name("organic-equipment-asset-manifest-schema-01.json").read_text(encoding="utf-8"))

class ManifestTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.root = Path(self.temp.name)
        self.record = dict(piece_model_id="test-piece", body_profile_id="test-body", view="side_2d", anchor_id=SCHEMA["properties"]["anchor_id"]["enum"][0], status="pending")

    def test_schema(self):
        Draft202012Validator.check_schema(SCHEMA)

    def test_pending(self):
        self.assertTrue(validate([self.record], SCHEMA, self.root)["valid"])

    def test_invalid_view(self):
        self.assertFalse(validate([dict(self.record, view="invalid")], SCHEMA, self.root)["valid"])

    def test_duplicate(self):
        self.assertIn("duplicate_representation", [x["code"] for x in validate([self.record, self.record], SCHEMA, self.root)["issues"]])

    def test_missing_asset(self):
        record = dict(self.record, status="validated", asset_path="missing.png", pivot={"x":0,"y":0}, render_layer=1, animations=[])
        self.assertIn("missing_or_external_asset", [x["code"] for x in validate([record], SCHEMA, self.root)["issues"]])

    def test_existing_asset(self):
        (self.root / "fixture.png").write_bytes(b"fixture")
        record = dict(self.record, status="validated", asset_path="fixture.png", pivot={"x":0,"y":0}, render_layer=1, animations=[])
        self.assertTrue(validate([record], SCHEMA, self.root)["valid"])

    def test_external_asset(self):
        record = dict(self.record, status="validated", asset_path="../outside.png", pivot={"x":0,"y":0}, render_layer=1, animations=[])
        self.assertIn("missing_or_external_asset", [x["code"] for x in validate([record], SCHEMA, self.root)["issues"]])

if __name__ == "__main__":
    unittest.main()
