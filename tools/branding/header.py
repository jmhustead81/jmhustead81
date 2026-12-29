"""Rebuild the shared GitHub wordmark from the portfolio fonts."""

from pathlib import Path

from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

ROOT = Path(__file__).resolve().parent
ASSETS = ROOT.parents[1] / "assets"
NAME = "Jonathan Hustead"
ROLE = "Staff Software Engineer"


def label(text, font, size, y, color, gap):
    face = TTFont(ROOT / "node_modules" / font)
    if "fvar" in face:
        instantiateVariableFont(face, {"wght": 520, "opsz": 52}, inplace=True)
    glyphs = face.getGlyphSet()
    scale = size / face["head"].unitsPerEm
    x = 210
    paths = [f'<g fill="{color}">']
    for char in text:
        glyph = glyphs[face.getBestCmap()[ord(char)]]
        pen = SVGPathPen(glyphs)
        glyph.draw(pen)
        if pen.getCommands():
            paths.append(
                f'<path transform="translate({x:.2f} {y}) scale({scale:.7f} {-scale:.7f})" '
                f'd="{pen.getCommands()}"/>'
            )
        x += glyph.width * scale + gap
    paths.append("</g>")
    return "\n".join(paths)


def main():
    mark = (ROOT / "monogram.svg").read_text(encoding="utf-8").split(">\n", 1)[1].split("</svg>")[0]
    svg = [
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 224" width="940" height="224" role="img" aria-labelledby="title">',
        f"<title id=\"title\">{NAME} | {ROLE}</title>",
        '<rect width="940" height="224" rx="18" fill="#10161c"/>',
        '<g transform="translate(52 54) scale(1.8125)">' + mark + "</g>",
        label(NAME, "@fontsource-variable/source-serif-4/files/source-serif-4-latin-standard-normal.woff2",
              94, 117, "#f3f3ed", -2.5),
        label(ROLE.upper(), "@fontsource/ibm-plex-sans/files/ibm-plex-sans-latin-600-normal.woff2",
              29, 170, "#8ddbc8", 3),
        "</svg>",
    ]
    (ASSETS / "header.svg").write_text("\n".join(svg) + "\n", encoding="utf-8")


if __name__ == "__main__":
    main()
