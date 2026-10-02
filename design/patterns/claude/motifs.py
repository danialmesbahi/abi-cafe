"""Café Abi pattern set: motifs from the café's own things, hand-placed in seamless tiles.
Each motif is drawn around (0,0) in white; a tile places motifs with (x, y, rotate, scale) and
copies any motif that crosses an edge to the opposite side so the repeat is seamless."""
import json, os
from urllib.parse import quote

OUT = r'C:\Users\Danial\Desktop\Abi Cafe\design\patterns\claude'
INK, BRASS = '#ffffff', '#d9b26a'

# ---- motifs (stroke drawings, ~10–26px) ----
WHALESHARK = (  # spotted body, crescent tail, from the menu stamp
    "<path d='M13 0c0-2.8-3.6-4.6-9-4.6L-7-3-12.5-6.6-10.6-.4-13.6 4.2-7.4 2.4C-2 4.4 8 4.4 11.4 2.6 12.6 2 13 1 13 0Z'/>"
    "<path d='M0-4.4-2.6-7.6-4-4M3 3.6.4 6.6-1 3.4M13 .8 9.6 1.4'/>"
    "<g stroke='none' fill='INK'><circle cx='6' cy='-1.4' r='.75'/><circle cx='2.4' cy='-2.4' r='.7'/>"
    "<circle cx='-1.6' cy='-.6' r='.7'/><circle cx='-5' cy='-1.6' r='.6'/><circle cx='3' cy='1' r='.6'/><circle cx='8.6' cy='-2.6' r='.6'/></g>"
)
BUBBLES = "<circle cx='0' cy='0' r='1.4'/><circle cx='2.6' cy='-3.4' r='.9'/>"
TAIL = (  # whale tail diving, from the necklace, with water strokes
    "<path d='M-1 0C-1-3.6-1.4-6-2-7.8-5-8.8-8-10.8-10-13-6-13.2-2.8-12.2 0-10 2.8-12.2 6-13.2 10-13 8-10.8 5-8.8 2-7.8 1.4-6 1-3.6 1 0'/>"
    "<path d='M-11 2.2c2.4-1.6 4.8-1.6 7.2 0s4.8 1.6 7.2 0 4.8-1.6 7.2 0'/><path d='M-6 5.6c2-1.2 4-1.2 6 0'/>"
)
RING = "<path d='M-6 0c2-1.3 4-1.3 6 0s4 1.3 6 0'/>"
DHOW = (  # a lenj with its lateen sail on short waves
    "<path d='M-12-1.6C-7 3.6 6 3.6 11-2.6L12.4-4.6'/><path d='M-12-1.6 11-2.2'/>"
    "<path d='M-1.6-2-1.6-15'/><path d='M-9.6-15.4C-5-14 1-11 6.6-6.4'/><path d='M-9-14.8C-6.6-9-4-5-1.6-3.2L6-6'/>"
    "<path d='M-13 6.4c2.2-1.4 4.4-1.4 6.6 0s4.4 1.4 6.6 0 4.4-1.4 6.6 0'/>"
)
SUN = "<circle r='2.4'/>"


def stamp(inner: str, w=17, h=21) -> str:
    """Perforated stamp edge (round-cap dots), an inner frame and a tiny scene."""
    return (f"<rect x='{-w / 2:g}' y='{-h / 2:g}' width='{w}' height='{h}' stroke-dasharray='0 3' stroke-width='1.7'/>"
            f"<rect x='{-w / 2 + 2.6:g}' y='{-h / 2 + 2.6:g}' width='{w - 5.2:g}' height='{h - 5.2:g}' rx='.6' stroke-width='1'/>" + inner)


ST_WAVE = ("<path d='M-4.6 2.4c1.5-1.2 3-1.2 4.6 0s3 1.2 4.6 0M-4.6 5c1.5-1.2 3-1.2 4.6 0s3 1.2 4.6 0' stroke-width='1'/>"
           "<circle cx='1.6' cy='-3' r='1.6' stroke-width='1'/>")
ST_FISH = "<path d='M-3.8 0c1.8-2.6 5.4-2.6 7 0-1.6 2.6-5.2 2.6-7 0ZM-3.8 0-5.4-1.8M-3.8 0-5.4 1.8' stroke-width='1'/>"
ST_BEAN = "<g transform='rotate(-25)' stroke-width='1'><ellipse rx='2.8' ry='4.2'/><path d='M-.6-3.6c1.6 1.6-.6 5 1.2 7.2'/></g>"
FISH = (  # the little fish from the logo
    "<path d='M-6 0C-3-4 3.6-4 6 0 3.6 4-3 4-6 0Z'/><path d='M-6 0-9.4-3.2-8.6 0-9.4 3.2Z'/>"
    "<path d='M1.6-2.4c.8 1.4.8 3.4 0 4.8'/><circle cx='3.6' cy='-.6' r='.5' fill='INK' stroke='none'/>"
)
BEAN = "<ellipse rx='4.4' ry='6.6'/><path d='M-.9-5.7c2.6 2.6-.9 7.9 1.8 11.4'/>"
GLASS = (  # Persian tea glass (estekan) on its saucer
    "<path d='M-4.6-8C-4.6-4-2-2.2-2.2 1-2.4 3-3.6 3.8-3.6 4.8L3.6 4.8C3.6 3.8 2.4 3 2.2 1 2-2.2 4.6-4 4.6-8Z'/>"
    "<path d='M-4.2-5.4C-1.4-4.6 1.4-4.6 4.2-5.4'/><ellipse cy='6.2' rx='7.6' ry='1.7'/>"
)
CUP = "<path d='M-6-3 6-3C6 3 3.4 5 0 5S-6 3-6-3Z'/><path d='M6-1.4c3 0 3 3.6-.6 3.6'/><ellipse cy='6.4' rx='8.4' ry='1.6'/>"
STEAM = "<path d='M0 0c-2.6-2.4 2.6-4.4 0-7.2s2.4-4.6 0-7'/>"
LEAF = "<path d='M0 8C0 0 0-4 0-9M0-2-5-6M0-2 5-6.4M0 3-4.4 0M0 3 4.6-.4M0-6.4-3-9M0-6.4 3-9.2'/>"


K = 1.25


def tile(w, h, items, sw=1.3):
    """items: (motif_svg, x, y, rotate, scale, kind); kind: 'ink' (strokes), 'dot' (ink fill), 'brass' (brass fill)."""
    body = []
    w, h = round(w * K), round(h * K)
    for svg, x, y, r, s, kind in items:
        x, y, s = round(x * K, 1), round(y * K, 1), round(s * K, 3)
        reach = 18 * s
        xs = [x] + ([x + w] if x - reach < 0 else []) + ([x - w] if x + reach > w else [])
        ys = [y] + ([y + h] if y - reach < 0 else []) + ([y - h] if y + reach > h else [])
        for xx in xs:
            for yy in ys:
                t = f"translate({xx:g} {yy:g})" + (f" rotate({r:g})" if r else '') + (f" scale({s:g})" if s != 1 else '')
                if kind == 'brass':
                    body.append(f"<g transform='{t}' fill='{BRASS}' stroke='none'>{svg}</g>")
                elif kind == 'dot':
                    body.append(f"<g transform='{t}' fill='{INK}' stroke='none'>{svg}</g>")
                else:
                    body.append(f"<g transform='{t}'>{svg.replace('INK', INK)}</g>")
    return (f"<svg xmlns='http://www.w3.org/2000/svg' width='{w}' height='{h}'>"
            f"<g fill='none' stroke='{INK}' stroke-width='{round(sw / K, 2)}' stroke-linecap='round' stroke-linejoin='round'>"
            + ''.join(body) + "</g></svg>")


def dot(r):
    return f"<circle r='{r}'/>"


PATTERNS = {
    'whaleshark': ('کوسه‌نهنگ', 'تمبر منوی کافه', tile(150, 120, [
        (WHALESHARK, 38, 34, -18, 1, 'ink'), (WHALESHARK, 108, 88, 14, .86, 'ink'),
        (BUBBLES, 62, 22, 0, 1, 'ink'), (BUBBLES, 128, 72, 0, .8, 'ink'),
        (dot(1.1), 92, 30, 0, 1, 'dot'), (dot(.9), 20, 96, 0, 1, 'dot'), (dot(1.3), 54, 100, 0, 1, 'brass'),
    ])),
    'tail': ('دُم نهنگ', 'گردنبند روی نهنگ کافه', tile(140, 120, [
        (TAIL, 36, 40, 0, 1, 'ink'), (TAIL, 104, 98, 0, .8, 'ink'),
        (RING, 100, 34, 0, .9, 'ink'), (RING, 28, 96, 0, .8, 'ink'),
        (dot(1.1), 72, 64, 0, 1, 'dot'), (dot(1.2), 124, 16, 0, 1, 'brass'),
    ])),
    'dhow': ('لنج', 'تمبر غروب روی منو', tile(160, 124, [
        (DHOW, 42, 44, 0, 1, 'ink'), (DHOW, 118, 104, 0, .78, 'ink'),
        (SUN, 70, 22, 0, 1, 'brass'), (RING, 118, 40, 0, 1, 'ink'), (RING, 30, 102, 0, .9, 'ink'),
        (dot(1), 96, 70, 0, 1, 'dot'),
    ])),
    'stamps': ('تمبرها', 'تمبرهای منوی چاپی', tile(150, 132, [
        (stamp(ST_WAVE), 34, 36, -8, 1, 'ink'), (stamp(ST_FISH, 19, 15), 110, 54, 10, 1, 'ink'),
        (stamp(ST_BEAN), 66, 104, 4, .92, 'ink'),
        (dot(1.1), 126, 112, 0, 1, 'dot'), (dot(1.2), 84, 18, 0, 1, 'brass'),
    ], sw=1.2)),
    'fish': ('ماهی‌های لوگو', 'ماهی کوچک لوگوی آبی', tile(150, 116, [
        (FISH, 30, 30, -10, 1, 'ink'), (FISH, 52, 44, -10, .8, 'ink'), (FISH, 34, 56, -10, .7, 'ink'),
        (FISH, 112, 88, 12, .9, 'ink'), (FISH, 128, 104, 12, .7, 'ink'),
        (BUBBLES, 92, 30, 0, .9, 'ink'), (dot(1.2), 76, 90, 0, 1, 'brass'),
    ])),
    'sea': ('دریای آبی', 'همه با هم: کوسه‌نهنگ، لنج، دُم نهنگ، ماهی‌ها و یک تمبر', tile(230, 190, [
        (WHALESHARK, 50, 40, -14, 1, 'ink'), (BUBBLES, 74, 26, 0, .9, 'ink'),
        (DHOW, 178, 52, 0, .9, 'ink'), (SUN, 204, 22, 0, .9, 'brass'),
        (TAIL, 120, 116, 0, .85, 'ink'),
        (FISH, 40, 136, 14, .8, 'ink'), (FISH, 58, 150, 14, .62, 'ink'),
        (stamp(ST_FISH, 19, 15), 192, 150, 9, .95, 'ink'),
        (RING, 128, 30, 0, .8, 'ink'), (RING, 30, 92, 0, .7, 'ink'),
        (dot(1), 96, 76, 0, 1, 'dot'), (dot(.9), 160, 96, 0, 1, 'dot'), (dot(1), 104, 172, 0, 1, 'dot'),
    ])),
    'cafe': ('دفترچه‌ی کافه', 'استکان، فنجان، دانه و بخار', tile(170, 140, [
        (GLASS, 34, 40, -6, 1, 'ink'), (CUP, 116, 26, 4, 1, 'ink'), (STEAM, 116, 14, 0, .6, 'ink'),
        (BEAN, 82, 76, 28, .8, 'ink'), (BEAN, 150, 98, -20, .7, 'ink'), (LEAF, 30, 112, 20, .9, 'ink'),
        (CUP, 110, 122, -6, .82, 'ink'),
        (dot(1.1), 62, 16, 0, 1, 'dot'), (dot(1.2), 60, 126, 0, 1, 'brass'),
    ])),
}


def uri(svg, o):
    """The tile with all ink at opacity o (brass keeps a little more presence)."""
    svg = svg.replace(f"stroke='{INK}' stroke-width", f"stroke='{INK}' stroke-opacity='{o}' stroke-width", 1)
    svg = svg.replace(f"fill='{INK}' stroke='none'", f"fill='{INK}' fill-opacity='{o}' stroke='none'")
    svg = svg.replace(f"fill='{BRASS}' stroke='none'", f"fill='{BRASS}' fill-opacity='{min(1, o * 2.4):.2f}' stroke='none'")
    return 'data:image/svg+xml,' + quote(svg, safe="=:/ ',.-()")


if __name__ == '__main__':
    meta = {}
    for slug, (name, src, svg) in PATTERNS.items():
        open(os.path.join(OUT, slug + '.svg'), 'w', encoding='utf8').write(svg)
        meta[slug] = {'name': name, 'from': src, 'bytes': len(svg)}
    json.dump(meta, open(os.path.join(OUT, 'meta.json'), 'w', encoding='utf8'), ensure_ascii=False, indent=1)
    print(json.dumps(meta, ensure_ascii=False))
