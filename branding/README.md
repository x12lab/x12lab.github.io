# x12lab — One Bit Error

The square X12 / LAB mark and horizontal x12lab. wordmark share the digit
outlines, nominal stroke widths, monochrome palette, and a detached square
module. The displaced corner is intentional: it is not a printing error and
not a scannable QR code. Do not reconnect it.

## Asset selection

Assets live in [static/img/brand](../static/img/brand/).

| Stem | Use |
| --- | --- |
| `mark` | Square avatar, application or publisher mark |
| `wordmark` | Navigation, charts, graphical signatures and product endorsements |
| `lockup-en` | English expanded identity |
| `lockup-ru` | Russian expanded identity |
| `bit` | Detached square graphic element |

Every family is available as SVG and PNG, in four color treatments:

- **black** — black on transparent; use on light backgrounds.
- **white** — white on transparent; use on dark backgrounds.
- **positive** — black on white.
- **negative** — white on black.

The SVG files are resolution-independent, use outlined letters, and do not
depend on installed fonts or external resources. PNGs: square mark 1024 px,
wordmark 1600 px wide, lockups 2000 px wide, detached bit 256 px.
Use the SVG originals whenever possible. Do not stretch, add shadows, or
change the relationship between the detached bit and the frame.
Allow at least one detached-bit width of clear space around artwork in layouts.

The adaptive SVG favicon uses the browser's color scheme. The ICO fallback
contains 16 (pixel-hinted), 32 and 48 px versions; PNGs are also provided at 16, 32, 48, 180,
192 and 512 px. Prefer the larger sizes for readability.

## Regenerating

Run `python branding/generate.py` from the repository root with Python
fontTools, Inkscape, ImageMagick 7 and DejaVu Sans (regular and bold) installed.
Use `BRAND_FONT_DIR` if those fonts are in a different directory.
Generated SVG files contain glyph outlines, so these tools are not needed
to use the artwork or build the documentation site.
