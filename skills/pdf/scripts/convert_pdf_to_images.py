# Modified by jstack from Anthropic's PDF renderer to support local PDFium
# with form appearances and prevent overwriting previous page evidence.
from contextlib import closing
from pathlib import Path
import sys


def render_pages(pdf_path, max_dim):
    try:
        import pypdfium2 as pdfium
    except ImportError:
        from pdf2image import convert_from_path
        yield from convert_from_path(pdf_path, dpi=200, size=max_dim)
        return

    with pdfium.PdfDocument(pdf_path) as document:
        document.init_forms()
        for page in document:
            with closing(page):
                scale = max_dim / max(page.get_size())
                with closing(page.render(scale=scale, draw_annots=True, may_draw_forms=True)) as bitmap:
                    yield bitmap.to_pil().copy()


def convert(pdf_path, output_dir, max_dim=1000):
    target = Path(output_dir)
    target.mkdir(parents=True, exist_ok=True)
    count = 0
    for count, image in enumerate(render_pages(pdf_path, max_dim), 1):
        path = target / f"page_{count}.png"
        with path.open("xb") as stream:
            image.save(stream, format="PNG")
        print(f"Saved page {count} as {path} (size: {image.size})")
    if not count:
        raise ValueError("No PDF pages were rendered")
    print(f"Converted {count} pages to PNG images")


if __name__ == "__main__":
    if len(sys.argv) != 3:
        sys.exit("Usage: convert_pdf_to_images.py [input pdf] [output directory]")
    convert(sys.argv[1], sys.argv[2])
