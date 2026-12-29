# Modified by jstack from Anthropic's scripts/fill_pdf_form_with_annotations.py to preserve existing files and supply a visible text appearance.
import json
import math
import re
import sys

from pypdf import PdfReader, PdfWriter
from pypdf.annotations import FreeText
from pypdf.generic import DecodedStreamObject, DictionaryObject, NameObject, RectangleObject, TextStringObject


def set_appearance(writer, annotation, text, rect, size, color, font):
    # Some viewers will not synthesize a FreeText appearance from /Contents.
    if not text.isprintable() or font not in ("Helvetica", "Courier", "Times-Roman"):
        raise ValueError("Use a font-aware PDF editor for multiline text or custom fonts")
    try:
        encoded = text.encode("cp1252").hex()
    except UnicodeEncodeError as exc:
        raise ValueError("Text needs an embedded font. Use a Unicode-capable PDF editor.") from exc
    width, height = rect[2] - rect[0], rect[3] - rect[1]
    if not all(math.isfinite(x) and x > 0 for x in (width, height, size)) or size > height:
        raise ValueError("Invalid entry dimensions or font size")
    if not re.fullmatch(r"[0-9a-fA-F]{6}", color):
        raise ValueError("Use a six-digit RGB color")
    rgb = " ".join(f"{byte/255:.5f}" for byte in bytes.fromhex(color))
    style = f"/F1 {size:.4f} Tf {rgb} rg"
    baseline = (height - size) / 2 + size * 0.2
    normal = DecodedStreamObject()
    normal.update({
        NameObject("/Type"): NameObject("/XObject"),
        NameObject("/Subtype"): NameObject("/Form"),
        NameObject("/BBox"): RectangleObject([0, 0, width, height]),
        NameObject("/Resources"): DictionaryObject({
            NameObject("/Font"): DictionaryObject({
                NameObject("/F1"): DictionaryObject({
                    NameObject("/Type"): NameObject("/Font"),
                    NameObject("/Subtype"): NameObject("/Type1"),
                    NameObject("/BaseFont"): NameObject("/" + font),
                    NameObject("/Encoding"): NameObject("/WinAnsiEncoding"),
                })
            })
        }),
    })
    normal.set_data(f"BT {style} 0 {baseline:.4f} Td <{encoded}> Tj ET".encode("ascii"))
    annotation[NameObject("/DA")] = TextStringObject(style)
    annotation[NameObject("/AP")] = DictionaryObject({NameObject("/N"): writer._add_object(normal)})


def transform_from_image_coords(bbox, image_width, image_height, pdf_width, pdf_height):
    x_scale = pdf_width / image_width
    y_scale = pdf_height / image_height

    left = bbox[0] * x_scale
    right = bbox[2] * x_scale

    top = pdf_height - (bbox[1] * y_scale)
    bottom = pdf_height - (bbox[3] * y_scale)

    return left, bottom, right, top


def transform_from_pdf_coords(bbox, pdf_height):
    left = bbox[0]
    right = bbox[2]

    pypdf_top = pdf_height - bbox[1]
    pypdf_bottom = pdf_height - bbox[3]

    return left, pypdf_bottom, right, pypdf_top


def fill_pdf_form(input_pdf_path, fields_json_path, output_pdf_path):

    with open(fields_json_path, encoding='utf-8-sig') as f:
        fields_data = json.load(f)

    reader = PdfReader(input_pdf_path)
    writer = PdfWriter()

    writer.append(reader)

    pdf_dimensions = {}
    for i, page in enumerate(reader.pages):
        mediabox = page.mediabox
        pdf_dimensions[i + 1] = [mediabox.width, mediabox.height]

    annotations = []
    for field in fields_data["form_fields"]:
        page_num = field["page_number"]

        page_info = next(p for p in fields_data["pages"] if p["page_number"] == page_num)
        pdf_width, pdf_height = pdf_dimensions[page_num]

        if "pdf_width" in page_info:
            transformed_entry_box = transform_from_pdf_coords(
                field["entry_bounding_box"],
                float(pdf_height)
            )
        else:
            image_width = page_info["image_width"]
            image_height = page_info["image_height"]
            transformed_entry_box = transform_from_image_coords(
                field["entry_bounding_box"],
                image_width, image_height,
                float(pdf_width), float(pdf_height)
            )

        if "entry_text" not in field or "text" not in field["entry_text"]:
            continue
        entry_text = field["entry_text"]
        text = entry_text["text"]
        if not text:
            continue

        font_name = entry_text.get("font", "Helvetica")
        size = float(entry_text.get("font_size", 14))
        font_color = entry_text.get("font_color", "000000")

        annotation = FreeText(
            text=text,
            rect=transformed_entry_box,
            font=font_name,
            font_size=f"{size:g}pt",
            font_color=font_color,
            border_color=None,
            background_color=None,
        )
        placed = writer.add_annotation(page_number=page_num - 1, annotation=annotation)
        set_appearance(writer, placed, text, transformed_entry_box, size, font_color, font_name)
        annotations.append(placed)

    with open(output_pdf_path, "xb") as output:
        writer.write(output)

    print(f"Successfully filled PDF form and saved to {output_pdf_path}")
    print(f"Added {len(annotations)} text annotations")


if __name__ == "__main__":
    if len(sys.argv) != 4:
        print("Usage: fill_pdf_form_with_annotations.py [input pdf] [fields.json] [output pdf]")
        sys.exit(1)
    input_pdf = sys.argv[1]
    fields_json = sys.argv[2]
    output_pdf = sys.argv[3]

    fill_pdf_form(input_pdf, fields_json, output_pdf)
