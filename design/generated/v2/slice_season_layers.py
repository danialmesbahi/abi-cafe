"""Cut the seasonal cards' layer sheets into small WebP pieces.

Each sheet (design/generated/v2/season-layers/<theme>.png, 1536x1024, transparent; prompt in
prompt-season-layers-*.txt) holds the decorations of one month's card: the garland across the
top band, then the corner sprig, the perch and the back fan side by side below it. This trims
every piece to its alpha, scales it to its size on a card, writes apps/web/public/brand/seasons/layers/<theme>/<piece>.webp and
regenerates apps/web/src/modules/menu/seasonLayers.data.ts (each piece's intrinsic size).

    python design/generated/v2/slice_season_layers.py            # every sheet present
    python design/generated/v2/slice_season_layers.py mehr azar  # only these
"""

import json
import sys
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage

ROOT = Path(__file__).resolve().parents[3]
SHEETS = ROOT / 'design/generated/v2/season-layers'
OUT = ROOT / 'apps/web/public/brand/seasons/layers'
DATA = ROOT / 'apps/web/src/modules/menu/seasonLayers.data.ts'

# longest side of each piece, in px (about 2x its largest size on a card)
PIECES = ('garland', 'corner', 'perch', 'back')
MAX = {'garland': 760, 'corner': 320, 'perch': 300, 'back': 340, 'strip': 680}
# each season's strip sheet (strips-<season>.png): one bottom strip per row, in this order
STRIPS = {
    'spring': ['farvardin', 'ordibehesht', 'khordad', 'spring'],
    'summer': ['tir', 'mordad', 'shahrivar', 'summer'],
    'autumn': ['mehr', 'aban', 'azar', 'autumn'],
    'winter': ['dey', 'bahman', 'esfand', 'winter'],
}
ORDER = ['farvardin', 'ordibehesht', 'khordad', 'spring', 'tir', 'mordad', 'shahrivar', 'summer',
         'mehr', 'aban', 'azar', 'autumn', 'dey', 'bahman', 'esfand', 'winter']


def trim(im: Image.Image, pad: int = 4) -> Image.Image:
    a = np.array(im.getchannel('A'))
    ys, xs = np.nonzero(a > 12)
    if not len(xs):
        raise ValueError('empty piece')
    box = (max(0, xs.min() - pad), max(0, ys.min() - pad), min(im.width, xs.max() + pad + 1), min(im.height, ys.max() + pad + 1))
    return im.crop(box)


def fit(im: Image.Image, longest: int) -> Image.Image:
    s = min(1.0, longest / max(im.size))
    return im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS) if s < 1 else im


def save(im: Image.Image, path: Path) -> list[int]:
    path.parent.mkdir(parents=True, exist_ok=True)
    im.save(path, 'WEBP', quality=66, method=6, alpha_quality=80)
    return [im.width, im.height]


def cut(theme: str) -> dict:
    """Every shape belongs to the area its centre lies in (a piece may reach over a border)."""
    im = Image.open(SHEETS / f'{theme}.png').convert('RGBA')
    alpha = np.array(im.getchannel('A'))
    if alpha.min() > 12:
        raise ValueError(f'{theme}: the sheet has no transparency')
    solid = alpha > 12
    lab, n = ndimage.label(ndimage.binary_dilation(solid, iterations=6))
    third = im.width / 3
    # two bottom pieces drawn touching each other come out as one shape: cut it at the borders
    cols = np.arange(im.width)[None, :]
    for k, sl in enumerate(ndimage.find_objects(lab), start=1):
        if sl and sl[0].start > im.height * 0.41 and sl[1].stop - sl[1].start > third * 1.15:
            shape = lab == k
            for c in (1, 2):
                n += 1
                lab[shape & (cols >= third * c)] = n
    area: dict[str, list[int]] = {k: [] for k in PIECES}
    for k, (cy, cx) in enumerate(ndimage.center_of_mass(solid, lab, range(1, n + 1)), start=1):
        if np.isnan(cx) or ndimage.sum(solid, lab, k) < 150:  # specks
            continue
        if cy < im.height * 0.41:
            area['garland'].append(k)
        else:
            area[('corner', 'perch', 'back')[min(2, int(cx // third))]].append(k)

    def piece(labels: list[int], clean: bool) -> Image.Image:
        if not labels:
            raise ValueError(f'{theme}: a piece is missing')
        mask = np.isin(lab, labels) & solid
        # drop crumbs a cut at a border left behind (tiny bits apart from the piece)
        bits, m = ndimage.label(ndimage.binary_dilation(mask, iterations=3))
        if clean and m > 1:
            size = ndimage.sum(mask, bits, range(1, m + 1))
            mask &= np.isin(bits, [i + 1 for i, v in enumerate(size) if v >= size.max() * 0.02])
        out = im.copy()
        out.putalpha(Image.fromarray(np.where(mask, alpha, 0).astype('uint8')))
        return trim(out)

    # only the bottom pieces can have been cut at a border (a garland's loose drops stay)
    return {k: save(fit(piece(area[k], k != 'garland'), MAX[k]), OUT / theme / f'{k}.webp') for k in PIECES}


def strip(theme: str) -> list[int]:
    """The month's bottom strip: the shapes centred in its row of its season's strip sheet."""
    season, themes = next((k, v) for k, v in STRIPS.items() if theme in v)
    im = Image.open(SHEETS / f'strips-{season}.png').convert('RGBA')
    alpha = np.array(im.getchannel('A'))
    solid = alpha > 12
    lab, n = ndimage.label(ndimage.binary_dilation(solid, iterations=6))
    row = themes.index(theme)
    keep = [k for k, (cy, cx) in enumerate(ndimage.center_of_mass(solid, lab, range(1, n + 1)), start=1)
            if not np.isnan(cy) and int(cy // (im.height / 4)) == row and ndimage.sum(solid, lab, k) >= 150]
    if not keep:
        raise ValueError(f'{theme}: no strip in row {row + 1} of strips-{season}.png')
    out = im.copy()
    out.putalpha(Image.fromarray(np.where(np.isin(lab, keep) & solid, alpha, 0).astype('uint8')))
    return save(fit(trim(out), MAX['strip']), OUT / theme / 'strip.webp')


def has_strip(theme: str) -> bool:
    return any(theme in v and (SHEETS / f'strips-{k}.png').exists() for k, v in STRIPS.items())


def main() -> None:
    wanted = sys.argv[1:] or [t for t in ORDER if (SHEETS / f'{t}.png').exists()]
    data = {}
    for t in ORDER:  # keep what was cut before
        if (OUT / t / 'garland.webp').exists() and t not in wanted:
            data[t] = None
    for t in wanted:
        data[t] = cut(t)
        if has_strip(t):
            data[t]['strip'] = strip(t)
        kb = sum(p.stat().st_size for p in (OUT / t).glob('*.webp')) / 1024
        print(f'{t}: {data[t]}  ({kb:.0f} KB)')
    # pieces cut earlier keep their sizes from the previous data file
    if any(v is None for v in data.values()) and DATA.exists():
        old = json.loads(DATA.read_text(encoding='utf-8').split('= ', 1)[1].rsplit(' as const', 1)[0])
        data = {k: (old.get(k) if v is None else v) for k, v in data.items()}
    data = {k: data[k] for k in ORDER if data.get(k)}
    DATA.write_text(
        '/* Generated by design/generated/v2/slice_season_layers.py: each seasonal layer\'s intrinsic\n'
        '   size [width, height] (files in public/brand/seasons/layers/<theme>/). Do not edit. */\n'
        f'export const SEASON_LAYERS = {json.dumps(data, separators=(",", ":"))} as const\n',
        encoding='utf-8',
        newline='\n',
    )


if __name__ == '__main__':
    main()
