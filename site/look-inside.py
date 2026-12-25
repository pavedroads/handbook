"""Reads what a check of text can't see. It only reads and tells: site/properties.ts decides, and site/slides.ts makes the page.
look-inside.py properties FILE...           what a PDF or a picture says about itself, and every word in it, as JSON
look-inside.py pictures SLIDES.pdf FOLDER   one light picture for each page"""

import json
import sys
from pathlib import Path

import pypdfium2
from PIL import ExifTags, Image
from pypdf import PdfReader


def pdf(file: str) -> dict:
    said, reader = [], PdfReader(file)
    root = reader.trailer["/Root"]
    said += [(str(name).lstrip("/"), str(value)) for name, value in (reader.metadata or {}).items()]
    said += [(name, "") for name in ("Metadata", "OpenAction", "AA", "AcroForm", "PieceInfo", "Collection") if f"/{name}" in root]
    said += [(name, "") for name in ("EmbeddedFiles", "JavaScript") if f"/{name}" in root.get("/Names", {})]
    for page in reader.pages:
        said += [(name, "") for name in ("Metadata", "PieceInfo", "AA") if f"/{name}" in page]
        for note in page.get("/Annots") or []:
            note = note.get_object()
            does = note["/A"].get_object() if "/A" in note else {}
            if note["/Subtype"] != "/Link":
                said.append((f"Note {note['/Subtype']}", ""))
            elif does.get("/S", "/GoTo") != "/GoTo":
                said.append(("Link", str(does["/URI"])) if "/URI" in does else (f"Start {does['/S']}", ""))
    return {"kind": "pdf", "said": said, "pages": [page.extract_text() for page in reader.pages]}


def picture(file: str) -> dict:
    with Image.open(file) as image:
        image.load()
        said = [(str(name), value if isinstance(value, str) else "") for name, value in image.info.items()]
        said += [(f"Exif {ExifTags.TAGS.get(tag, tag)}", str(value)) for tag, value in image.getexif().items()]
        return {"kind": image.format.lower(), "said": said, "pages": []}


def pictures(file: str, folder: str) -> None:
    """A slide has few colours and many sharp edges. 128 colours without any loss are smaller than the usual kind of picture, and every letter stays sharp."""
    Path(folder).mkdir(parents=True)
    for number, page in enumerate(pypdfium2.PdfDocument(file), 1):
        image = page.render(scale=1600 / page.get_width()).to_pil().convert("RGB")
        few = image.quantize(128, method=Image.Quantize.FASTOCTREE, dither=Image.Dither.NONE).convert("RGB")
        few.save(Path(folder) / f"{number:02d}.webp", lossless=True, method=4)


if sys.argv[1] == "pictures":
    pictures(*sys.argv[2:])
else:
    print(json.dumps({file: pdf(file) if Path(file).read_bytes()[:5] == b"%PDF-" else picture(file) for file in sys.argv[2:]}))
