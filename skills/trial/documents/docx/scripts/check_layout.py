"""Check generated docx-js output for silent cell and list rendering errors."""
import re
import sys
from zipfile import ZipFile

from defusedxml import ElementTree

W = "{http://schemas.openxmlformats.org/wordprocessingml/2006/main}"


def check(path):
    with ZipFile(path) as doc:
        for part in doc.namelist():
            if not re.fullmatch(r"word/(document|header\d+|footer\d+|numbering)\.xml", part):
                continue
            root = ElementTree.fromstring(doc.read(part))
            for cell in root.iter(W + "tc"):
                if cell.find(W + "r") is not None or cell.find(W + "t") is not None:
                    yield f"{part}: put cell text inside Paragraph, then TextRun"
            for level in root.iter(W + "lvl"):
                fmt = level.find(W + "numFmt")
                marker = level.find(W + "lvlText")
                if fmt is not None and fmt.get(W + "val") == "bullet" and marker is not None:
                    if re.search(r"\\u[0-9a-fA-F]{4}", marker.get(W + "val", "")):
                        yield f"{part}: use the bullet character in the numbering definition"


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit("Usage: python check_layout.py output.docx")
    problems = list(check(sys.argv[1]))
    if problems:
        sys.exit("\n".join(problems))
