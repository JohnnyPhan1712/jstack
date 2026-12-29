"""Run with python -B scripts/test_pdf_forms.py using pypdf 6 and ReportLab."""
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

from pypdf import PdfReader
from reportlab.pdfgen.canvas import Canvas

PDF = Path(__file__).resolve().parents[1] / "skills" / "pdf"


class FormTest(unittest.TestCase):
    def run_tool(self, tool, *args, expected=0):
        result = subprocess.run(
            [sys.executable, "-B", "-X", "utf8", PDF / "scripts" / (tool + ".py"), *args],
            capture_output=True, text=True, encoding="utf-8",
        )
        self.assertEqual(result.returncode, expected, result.stderr or result.stdout)
        return result.stdout

    def test_choices(self):
        cases = [
            (["North", "South"], "North", "South", "South"),
            (["A", "B"], "A", "B", "B"),
            ([("North", "n"), ("South", "s")], "n", "s", "South"),
        ]
        for options, initial, value, label in cases:
            with self.subTest(options=options), tempfile.TemporaryDirectory() as tmp:
                source, info, values, output = [Path(tmp) / name for name in
                                                ("form.pdf", "info.json", "values.json", "out.pdf")]
                canvas = Canvas(str(source))
                canvas.acroForm.choice(name="region", options=options, value=initial, x=40, y=100)
                canvas.showPage()
                canvas.save()
                self.run_tool("extract_form_field_info", source, info)
                field = json.loads(info.read_text(encoding="utf-8"))[0]
                selected = field["choice_options"][1]
                self.assertEqual(selected, {"value": value, "text": label})
                field["value"] = "S"
                values.write_text(json.dumps([field]), encoding="utf-8")
                error = self.run_tool("fill_fillable_fields", source, values, output, expected=1)
                self.assertIn("Invalid value", error)
                self.assertFalse(output.exists())
                field["value"] = selected["value"]
                values.write_text(json.dumps([field]), encoding="utf-8")
                self.run_tool("fill_fillable_fields", source, values, output)
                self.assertEqual(PdfReader(output).get_fields()["region"]["/V"], value)
                self.assertEqual(PdfReader(source).get_fields()["region"]["/V"], initial)

    def test_documented_pdf_coordinates(self):
        guide = (PDF / "FORMS.md").read_text(encoding="utf-8")
        example = guide.split("### A.3:", 1)[1].split("```json", 1)[1].split("```", 1)[0]
        with tempfile.TemporaryDirectory() as tmp:
            fields = Path(tmp) / "fields.json"
            fields.write_text(example, encoding="utf-8")
            self.run_tool("check_bounding_boxes", fields)


if __name__ == "__main__":
    unittest.main()
