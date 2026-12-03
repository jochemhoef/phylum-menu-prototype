"""Draw the two graphic bands for the holiday gift guide (for Phylum to choose between).

A  "Frieze":       square tiles, each a full-bleed Bauhaus shape: the four tier icons plus dots and
                   triangles, repeated as one rhythm.
B  "Small world":  a parade of triangle firs, lollipop trees and Palm Springs palms, hung with dots, on colour-block ground.

band-b-dark.svg is B recoloured for espresso grounds.
Both tile horizontally (background-repeat: repeat-x), so they run any width.
Usage: python3 tools/gift-guide-v2/build_bands.py
"""
import math, os

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
OUT = os.path.join(ROOT, 'assets/gift-guide-v2')
C = dict(olive='#535538', teal='#407575', aqua='#B6E4E5', espresso='#3E2B30', linen='#EEEEE5', crisp='#FBFAF7',
         sun='#F2A900', terra='#CC6118', rust='#A34B14', apricot='#FFBFAC', citrus='#F1EE80', sage='#8A8E4F')
STAR = [(50, 0), (57.03, 28.35), (79.37, 9.56), (68.42, 36.58), (97.53, 34.56), (72.78, 50), (97.53, 65.44), (68.42, 63.42),
        (79.37, 90.44), (57.03, 71.65), (50, 100), (42.97, 71.65), (20.63, 90.44), (31.58, 63.42), (2.47, 65.44), (27.22, 50),
        (2.47, 34.56), (31.58, 36.58), (20.63, 9.56), (42.97, 28.35)]


def f(x):
    return f'{x:.2f}'.rstrip('0').rstrip('.')


def star(cx, cy, r, fill):
    pts = ' '.join(f'{f(cx + (x - 50) * r / 50)},{f(cy + (y - 50) * r / 50)}' for x, y in STAR)
    return f'<polygon points="{pts}" fill="{fill}"/>'


def circle(cx, cy, r, fill):
    return f'<circle cx="{f(cx)}" cy="{f(cy)}" r="{f(r)}" fill="{fill}"/>'


def rect(x, y, w, h, fill):
    return f'<rect x="{f(x)}" y="{f(y)}" width="{f(w)}" height="{f(h)}" fill="{fill}"/>'


def tri(x0, y0, x1, y1, x2, y2, fill):
    return f'<polygon points="{f(x0)},{f(y0)} {f(x1)},{f(y1)} {f(x2)},{f(y2)}" fill="{fill}"/>'


def svg(w, h, body, title):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}" preserveAspectRatio="xMinYMax meet">'
            f'<title>{title}</title>{body}</svg>\n')


# ---------- A: Frieze ----------
S = 80
cells = []


def cell(i, bg, *shapes):
    x = i * S
    cells.append(rect(x, 0, S + 0.5, S, bg) + ''.join(s(x) for s in shapes))


# 1 Thoughtful: citrus disc, sun centre, on teal
cell(0, C['teal'], lambda x: circle(x + 40, 40, 32, C['citrus']), lambda x: circle(x + 40, 40, 12.6, C['sun']))
# 2 dots: four teal dots on citrus
cell(1, C['citrus'], *[(lambda dx, dy: (lambda x: circle(x + dx, dy, 11, C['teal'])))(dx, dy) for dx in (22, 58) for dy in (22, 58)])
# 3 Delightful: teal triangle, sun dot, on aqua
cell(2, C['aqua'], lambda x: tri(x + 40, 8, x + 74, 72, x + 6, 72, C['teal']), lambda x: circle(x + 40, 51, 11, C['sun']))
# 4 triangles: two apricot triangles on terracotta
cell(3, C['terra'], lambda x: tri(x + 22, 18, x + 38, 62, x + 6, 62, C['apricot']), lambda x: tri(x + 58, 18, x + 74, 62, x + 42, 62, C['apricot']))
# 5 Memorable: terracotta quarter on apricot, full bleed
cell(4, C['apricot'], lambda x: f'<path d="M{f(x)} 80A80 80 0 0 1 {f(x + 80)} 0V80Z" fill="{C["terra"]}"/>')
# 6 sun: a half disc rising on olive
cell(5, C['olive'], lambda x: f'<path d="M{f(x + 6)} 80A34 34 0 0 1 {f(x + 74)} 80Z" fill="{C["sun"]}"/>', lambda x: circle(x + 40, 22, 9, C['apricot']))
# 7 Exceptional: sun star, terracotta dot, on espresso
cell(6, C['espresso'], lambda x: star(x + 40, 40, 33, C['sun']), lambda x: circle(x + 40, 40, 10, C['terra']))
# 8 dots in a row on linen: aqua, teal
cell(7, C['linen'], lambda x: circle(x + 40, 40, 26, C['aqua']), lambda x: circle(x + 40, 40, 10, C['teal']))
A = svg(S * 8, S, ''.join(cells), 'Holiday gift guide band, frieze')
open(os.path.join(OUT, 'band-a.svg'), 'w').write(A)

# ---------- B: Small world ----------
W, H = 960, 160
GROUND = 132
parts = []
# The ground: colour blocks, then the parade standing on it.
blocks = [C['teal'], C['sun'], C['olive'], C['apricot'], C['espresso'], C['terra'], C['aqua'], C['citrus']]
bw = W / len(blocks)
for i, col in enumerate(blocks):
    parts.append(rect(i * bw, GROUND, bw + 0.5, H - GROUND, col))
    # a row of small dots stitched along each block
    dot = {C['teal']: C['citrus'], C['sun']: C['terra'], C['olive']: C['apricot'], C['apricot']: C['terra'],
           C['espresso']: C['sun'], C['terra']: C['apricot'], C['aqua']: C['teal'], C['citrus']: C['teal']}[col]
    for k in range(4):
        parts.append(circle(i * bw + bw * (k + 0.5) / 4, GROUND + (H - GROUND) / 2, 3.2, dot))

# Fir: two stacked triangles with dot ornaments and a star.
def fir(cx, h, col, orn, star_col):
    w = h * 0.62
    y0 = GROUND - h
    out = [rect(cx - 3, GROUND - 10, 6, 10, C['espresso'])]
    out.append(tri(cx, y0 + h * 0.18, cx + w * 0.5, GROUND - 8, cx - w * 0.5, GROUND - 8, col))
    out.append(tri(cx, y0 + h * 0.05, cx + w * 0.36, y0 + h * 0.58, cx - w * 0.36, y0 + h * 0.58, col))
    for (dx, dy) in ((-0.16, 0.52), (0.2, 0.7), (-0.24, 0.86), (0.05, 0.36)):
        out.append(circle(cx + dx * w, y0 + dy * h, 3.4, orn))
    out.append(star(cx, y0 + h * 0.02, 8, star_col))
    return ''.join(out)


# Lollipop: a disc on a stem with a centre dot (the Thoughtful icon, planted).
def lolly(cx, h, col, centre):
    r = h * 0.24
    y = GROUND - h + r
    return rect(cx - 2.5, y, 5, GROUND - y, C['espresso']) + circle(cx, y, r, col) + circle(cx, y, r * 0.4, centre)


# Sun dome: a half disc on the ground with a dot above (the Delightful triangle's dot, rising).
def dome(cx, r, col, dot):
    return f'<path d="M{f(cx - r)} {GROUND}A{f(r)} {f(r)} 0 0 1 {f(cx + r)} {GROUND}Z" fill="{col}"/>' + circle(cx, GROUND - r - 12, 6, dot)


# Palm: a straight trunk with four fronds meeting at its top, two citrus arching up and two
# olive drooping down (Phylum's reference drawing, measured on a 302-unit trunk).
def palm(cx, h, up=None, down=None):
    up, down = up or C['citrus'], down or C['olive']
    u = h / 302
    tx, ty = cx, GROUND - h
    def P(x, y):
        return f'{f(tx + x * u)} {f(ty + y * u)}'
    out = [rect(cx - max(2.6, 7 * u), ty, max(5.2, 14 * u), h, C['espresso'])]
    for sx in (-1, 1):
        # lower frond first, so the upper one sits over the join
        out.append(f'<path d="M{P(0, 0)}Q{P(sx * 104, -13)} {P(sx * 132, 87)}Q{P(sx * 79, 22)} {P(0, 0)}Z" fill="{down}"/>')
    for sx in (-1, 1):
        out.append(f'<path d="M{P(0, 0)}Q{P(sx * 64, -78)} {P(sx * 122, -26)}Q{P(sx * 59, -23)} {P(0, 0)}Z" fill="{up}"/>')
    return ''.join(out)


xs = [40 + i * 60 for i in range(16)]
kinds = ['fir', 'lolly', 'fir', 'palm', 'fir', 'lolly', 'dome', 'palm',
         'fir', 'lolly', 'fir', 'palm', 'fir', 'lolly', 'fir', 'tri']
firs = [(C['teal'], C['citrus'], C['sun']), (C['olive'], C['apricot'], C['sun']), (C['terra'], C['citrus'], C['sun']),
        (C['espresso'], C['sun'], C['sun']), (C['aqua'], C['terra'], C['sun']), (C['sage'], C['citrus'], C['sun']),
        (C['rust'], C['apricot'], C['sun']), (C['teal'], C['apricot'], C['sun'])]
lollies = [(C['sun'], C['terra']), (C['apricot'], C['olive']), (C['aqua'], C['teal']), (C['citrus'], C['sun'])]
# Palms in Phylum's drawing, each in its own pair: upper fronds, lower fronds.
palms = [(C['citrus'], C['olive']), (C['apricot'], C['teal']), (C['aqua'], C['sage'])]
# Palms (4th, 8th, 12th) are drawn shorter: their fronds rise about a quarter above the trunk,
# so these heights bring their tops in line with the firs' stars.
heights = [100, 84, 92, 80, 108, 78, 0, 76, 100, 90, 88, 82, 106, 80, 96, 0]
fi = li = pi = 0
for x, kind, h in zip(xs, kinds, heights):
    if kind == 'fir':
        col, orn, st = firs[fi % len(firs)]; fi += 1
        parts.append(fir(x, h, col, orn, st))
    elif kind == 'lolly':
        col, centre = lollies[li % len(lollies)]; li += 1
        parts.append(lolly(x, h, col, centre))
    elif kind == 'palm':
        up, down = palms[pi % len(palms)]; pi += 1
        parts.append(palm(x, h, up, down))
    elif kind == 'dome':
        parts.append(dome(x, 24, C['apricot'] if x < 480 else C['citrus'], C['terra']))
    else:
        parts.append(tri(x, GROUND - 40, x + 18, GROUND, x - 18, GROUND, C['terra'] if x < 480 else C['olive']) + circle(x, GROUND - 14, 6, C['sun']))
B = svg(W, H, ''.join(parts), 'Holiday gift guide band, small world')
open(os.path.join(OUT, 'band-b.svg'), 'w').write(B)

# The same parade for espresso grounds (the closing section): every espresso shape turns linen
# (trunks and stems in birch, the dark fir dusted with snow), and the colours that sink into
# espresso step up a shade: olive to sage, rust to terracotta.
DARK = {C['espresso']: C['linen'], C['olive']: C['sage'], C['rust']: C['terra']}
import re
BD = re.sub('|'.join(re.escape(k) for k in DARK), lambda m: DARK[m.group(0)], B).replace('small world', 'small world, for espresso')
open(os.path.join(OUT, 'band-b-dark.svg'), 'w').write(BD)
print('ok', len(A), len(B))
