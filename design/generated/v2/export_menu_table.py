"""Export the «میز آبی» menu-hero art (design/generated/v2/menu-hero) to apps/web/public/brand/table as WebP.

Cups are trimmed to their saucer and saved at 1100px; props are trimmed and saved small.
Run from the repo root: python design/generated/v2/export_menu_table.py
"""

from pathlib import Path

from PIL import Image

SRC = Path('design/generated/v2/menu-hero')
OUT = Path('apps/web/public/brand/table')
OUT.mkdir(parents=True, exist_ok=True)

CUPS = {'cup-whale': 'cappuccino', 'cup-iced': 'iced-latte', 'cup-karak': 'karak', 'cup-chocolate': 'hot-chocolate'}
PROPS = ['beans', 'sugar', 'cardamom', 'coaster']


def trim(im: Image.Image) -> Image.Image:
    box = im.getchannel('A').point(lambda a: 255 if a > 12 else 0).getbbox()
    return im.crop(box) if box else im


def square(im: Image.Image) -> Image.Image:
    """Centre a trimmed cup on a square canvas so every cup turns around the same point."""
    side = max(im.size)
    canvas = Image.new('RGBA', (side, side), (0, 0, 0, 0))
    canvas.alpha_composite(im, ((side - im.width) // 2, (side - im.height) // 2))
    return canvas


for src, name in CUPS.items():
    path = SRC / f'{src}.png'
    if not path.exists():
        print('missing', path)
        continue
    im = square(trim(Image.open(path).convert('RGBA'))).resize((1100, 1100), Image.LANCZOS)
    im.save(OUT / f'{name}.webp', 'WEBP', quality=84, method=6)
    print('cup', name, (OUT / f'{name}.webp').stat().st_size // 1024, 'KB')

for name in PROPS:
    im = trim(Image.open(SRC / 'props' / f'{name}.png').convert('RGBA'))
    im.thumbnail((300, 300), Image.LANCZOS)
    im.save(OUT / f'{name}.webp', 'WEBP', quality=84, method=6)
    print('prop', name, im.size, (OUT / f'{name}.webp').stat().st_size // 1024, 'KB')
