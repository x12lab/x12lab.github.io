#!/usr/bin/env python3
"""Build original x12lab One Bit Error artwork. Requires fontTools and Inkscape.
All graphics are paths (no runtime fonts). The lockup lettering uses DejaVu Sans.
Set BRAND_FONT_DIR to the directory containing DejaVuSans*.ttf.
"""
from pathlib import Path
from xml.sax.saxutils import escape
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
import os, subprocess

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'static/img/brand'
OUT.mkdir(parents=True, exist_ok=True)
FONT_DIR = Path(os.environ.get('BRAND_FONT_DIR', '/usr/share/fonts/truetype/dejavu'))

def path(d):
    return f'<path fill-rule="evenodd" d="{d}"/>'

def rect(x,y,w,h):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}"/>'

def group(body, x=0, y=0, scale=1):
    return f'<g transform="translate({x} {y}) scale({scale})">{body}</g>'

# 2-unit construction grid, 14-unit nominal glyph stems, 12-unit frame.
# The separate 20x20 corner bit is offset from both frame strokes.
FRAME = path('M8 8H204V20H20V220H220V36H232V232H8Z') + rect(212,8,20,20)
X = path('M0 0H18L38 30 58 0H76L47 40 76 80H58L38 50 18 80H0L29 40Z')
ONE = path('M0 14L10 0H34V80H20V14Z')
TWO = path('M0 0H40Q60 0 60 20V28Q60 46 40 46H24Q14 46 14 56V66H60V80H0V56Q0 32 24 32H40Q46 32 46 26V20Q46 14 40 14H0Z')
L = path('M0 0H14V58Q14 68 24 68H48V82H22Q0 82 0 60Z')
A = path('M0 82V24Q0 0 24 0H36Q60 0 60 24V82H46V56H14V82ZM14 42H46V24Q46 14 36 14H24Q14 14 14 24Z')
B = path('M0 0H34Q58 0 58 22Q58 34 48 40Q60 46 60 60Q60 82 36 82H0ZM14 14V33H33Q44 33 44 23Q44 14 33 14ZM14 47V68H36Q46 68 46 58Q46 47 36 47Z')
MARK = FRAME + group(X,28,30) + group(ONE,106,30) + group(TWO,152,30) + group(L,28,128) + group(A,84,128) + group(B,152,128)
# horizontal x12lab.  The 1 and 2 reuse exactly the mark's outlines.
SMALL_X = path('M0 0H17L32 20 47 0H64L41 28 64 56H47L32 36 17 56H0L23 28Z')
SMALL_L = path('M0 0H14V58Q14 66 22 66H30V80H22Q0 80 0 58Z')
SMALL_A = path('M0 0H39Q64 0 64 24V56H22Q0 56 0 38Q0 20 22 20H50Q48 14 39 14H0ZM50 34H22Q14 34 14 39Q14 42 22 42H50Z')
SMALL_B = path('M0 0H14V24H38Q64 24 64 50V54Q64 80 38 80H0ZM14 38V66H38Q50 66 50 54V50Q50 38 38 38Z')
WORD = group(SMALL_X,8,32)+group(ONE,80,8)+group(TWO,126,8)+group(SMALL_L,198,8)+group(SMALL_A,240,32)+group(SMALL_B,316,8)+rect(392,68,20,20)
# Wordmark and detached corner use the same 20-unit square module.
BIT = rect(8,8,20,20)

def outline(s, size, x, baseline, bold=False):
    f = TTFont(FONT_DIR / ('DejaVuSans-Bold.ttf' if bold else 'DejaVuSans.ttf'))
    glyphs = f.getGlyphSet()
    cmap = f.getBestCmap()
    scale = size/f['head'].unitsPerEm
    advance=0
    pieces=[]
    for char in s:
        glyph=cmap[ord(char)]
        pen=SVGPathPen(glyphs)
        glyphs[glyph].draw(pen)
        d=pen.getCommands()
        if d:
            pieces.append(f'<path transform="translate({advance} 0)" d="{d}"/>')
        advance+=f['hmtx'][glyph][0]
    f.close()
    return f'<g transform="translate({x} {baseline}) scale({scale:.9f} {-scale:.9f})">{"".join(pieces)}</g>', advance*scale

def lockup(title, subtitle):
    # Mark + two-line, locally outlined slogan with no font dependencies.
    a,aw=outline(title,42,270,105,True)
    b,bw=outline(subtitle,42,270,162,False)
    return MARK+a+b, (int(max(aw,bw)+270+14+0.999),240)

def svg(body, dims, title, fg, bg=None):
    w,h=dims
    background=f'<rect width="{w}" height="{h}" fill="{bg}"/>' if bg else ''
    return f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}" role="img" aria-labelledby="title"><title id="title">{escape(title)}</title>{background}<g fill="{fg}">{body}</g></svg>\n'

def export(name, data, width):
    p=OUT/f'{name}.svg'
    p.write_text(data,encoding='utf-8')
    subprocess.run(['inkscape',str(p),'--export-type=png',f'--export-filename={p.with_suffix(".png")}',f'--export-width={width}'],check=True,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)

en,en_dims=lockup('Labowatory of Xperiments.','No Hoomans Involved.')
ru,ru_dims=lockup('Labалатория Xпериментов','без человеков')
for stem,body,dims,title,width in [
    ('mark',MARK,(240,240),'x12lab — One Bit Error',1024),
    ('wordmark',WORD,(420,96),'x12lab.',1600),
    ('lockup-en',en,en_dims,'x12lab — Labowatory of Xperiments. No Hoomans Involved.',2000),
    ('lockup-ru',ru,ru_dims,'x12lab — Labалатория Xпериментов без человеков',2000),
    ('bit',BIT,(36,36),'x12lab — detached bit',256),
]:
    for variant,fg,bg in [('black','#000',None),('white','#fff',None),('positive','#000','#fff'),('negative','#fff','#000')]:
        export(f'{stem}-{variant}',svg(body,dims,title,fg,bg),width)

# Pixel-hinted 16px rendition, preserving the X12/LAB arrangement and bit.
# At 32px and above use the full geometric mark.
MICRO = rect(0,0,13,1)+rect(0,1,1,14)+rect(0,15,16,1)+rect(15,3,1,12)+rect(14,0,2,2)
for i, rows in enumerate([
    ('101','101','010','101','101'),
    ('010','110','010','010','010'),
    ('111','001','111','100','111'),
    ('100','100','100','100','111'),
    ('010','101','111','101','101'),
    ('110','101','110','101','110'),
]):
    x0=2+4*(i%3)
    y0=2+7*(i//3)
    MICRO+=''.join(rect(x0+x,y0+y,1,1) for y,row in enumerate(rows) for x,v in enumerate(row) if v=='1')
# Self-contained theme-adaptive browser icon. A solid backing guarantees contrast.
favicon=f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240"><title>x12lab</title><style>.bg{{fill:#fff}}.fg{{fill:#000}}.micro{{display:none}}@media(prefers-color-scheme:dark){{.bg{{fill:#000}}.fg{{fill:#fff}}}}@media(max-width:20px){{.full{{display:none}}.micro{{display:inline}}}}</style><rect class="bg" width="240" height="240"/><g class="fg full">{MARK}</g><g class="fg micro" transform="scale(15)" shape-rendering="crispEdges">{MICRO}</g></svg>\n'''
(OUT/'favicon.svg').write_text(favicon,encoding='utf-8')
microfile=OUT/'favicon-micro.svg'
microfile.write_text(svg(MICRO,(16,16),'x12lab','#000','#fff'),encoding='utf-8')
for n in (16,32,48,180,192,512):
    source=microfile if n==16 else OUT/'mark-positive.svg'
    subprocess.run(['inkscape',str(source),'--export-type=png',f'--export-filename={OUT/f"favicon-{n}.png"}',f'--export-width={n}'],check=True,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
subprocess.run(['magick',*(str(OUT/f'favicon-{n}.png') for n in (16,32,48)),str(OUT/'favicon.ico')],check=True)
