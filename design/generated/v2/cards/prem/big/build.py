"""
The league cards with the emblem large enough to run off the edge (Danial, 2026-12-22).

Reads the approved titanium art (../a/*.png, 1536x1024), lifts the etched emblem off the plate,
clears the plate (emblem and the baked logo; the page sets the logo itself), then etches the emblem
back several times larger, bleeding off the card. Writes 1800x1200 PNGs; the site's webp come from
these. Run: python3 -I build.py <out dir>
"""
import sys
import cv2
import numpy as np

HERE = __file__.rsplit('/', 1)[0]
SRC = f'{HERE}/../a/'
OUT = sys.argv[1] if len(sys.argv) > 1 else HERE
W, H = 1800, 1200
LINE = 7  # the etched line, px on the 1800 card
LOGO = (1335, 60, 1500, 260)  # x0, y0, x1, y1 of the baked «آبی» mark

# source file, emblem box in the source, then where it goes: height (share of the card), centre, turn
CARDS = {
    'mowj': ('1-mowj-shell', (310, 295, 650, 585), dict(h=1.18, cx=0.30, cy=0.92, rot=-12)),
    'madd': ('2-madd-moon', (355, 295, 605, 570), dict(h=1.15, cx=0.30, cy=0.80, rot=20, cut=505)),
    'toofan': ('3-toofan', (285, 290, 670, 590), dict(h=1.0, cx=0.30, cy=0.79, rot=-6)),
    'omgh': ('4-omgh', (230, 300, 730, 575), dict(h=0.95, cx=0.30, cy=0.80, rot=0)),
    'nahang': ('5-nahang', (190, 305, 770, 570), dict(h=0.88, cx=0.36, cy=0.68, rot=-8, ink=0.16, dots=True)),
}


def lift(img, box, cut=None):
    """The emblem's line strength (0..1) inside its box, and the plate with the lines cleared."""
    x0, y0, x1, y1 = box
    grey = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    base = cv2.medianBlur(grey, 25)
    line = np.clip(grey.astype(np.int16) - base.astype(np.int16) - 6, 0, 255).astype(np.float32)
    crop = line[y0:y1, x0:x1].copy()
    if cut:  # leave out what lies below (the moon's water lines)
        crop[cut - y0:] = 0
    crop = np.clip(crop / max(np.percentile(crop[crop > 0], 97), 1), 0, 1)
    plate = img.copy()
    mask = np.zeros(grey.shape, np.uint8)
    mask[y0:y1, x0:x1] = (line[y0:y1, x0:x1] > 4).astype(np.uint8) * 255
    mask = cv2.dilate(mask, np.ones((9, 9), np.uint8))
    plate = cv2.inpaint(plate, mask, 9, cv2.INPAINT_TELEA)
    # the logo: the same rows a little to the left (the brushing runs sideways)
    lx0, ly0, lx1, ly1 = LOGO
    soft = np.zeros(grey.shape, np.float32)
    soft[ly0:ly1, lx0:lx1] = 1
    soft = cv2.GaussianBlur(soft, (0, 0), 14)[..., None]
    moved = np.roll(img, 180, axis=1)
    plate = (plate * (1 - soft) + moved * soft).astype(np.uint8)
    return crop, plate


def place(crop, spec):
    """The emblem, scaled, turned and set on a card-sized canvas (may run past every edge)."""
    k = spec['h'] * H / crop.shape[0]
    big = cv2.resize(cv2.GaussianBlur(crop, (0, 0), 0.6), None, fx=k, fy=k, interpolation=cv2.INTER_CUBIC)
    # one even, fine etched line: the drawing's centre line, drawn again at one width
    ink = (big > spec.get('ink', 0.3)).astype(np.uint8) * 255
    bone = cv2.ximgproc.thinning(ink)
    line = cv2.dilate(bone, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (LINE, LINE)))
    if spec.get('dots'):  # نهنگ is drawn in stars: keep each star as a round dot on the line
        n, _, st, cen = cv2.connectedComponentsWithStats((big > 0.8).astype(np.uint8))
        for i in range(1, n):
            if st[i, 4] > k * k * 0.4:
                cv2.circle(line, (int(cen[i][0]), int(cen[i][1])), int(LINE * 1.6), 255, -1, cv2.LINE_AA)
    big = cv2.GaussianBlur(line.astype(np.float32) / 255, (0, 0), 1.1)
    h, w = big.shape
    M = cv2.getRotationMatrix2D((w / 2, h / 2), spec['rot'], 1.0)
    M[0, 2] += spec['cx'] * W - w / 2
    M[1, 2] += spec['cy'] * H - h / 2
    return cv2.warpAffine(big, M, (W, H), flags=cv2.INTER_LINEAR, borderValue=0)


for slug, (name, box, spec) in CARDS.items():
    img = cv2.imread(SRC + name + '.png')
    crop, plate = lift(img, box, spec.get('cut'))
    plate = cv2.resize(plate, (W, H), interpolation=cv2.INTER_CUBIC).astype(np.float32)
    a = place(crop, spec)[..., None]
    # cut into the metal: a soft shadow below the line, then the bright raw titanium
    shadow = np.roll(np.roll(a, 3, 0), 2, 1)
    out = plate * (1 - 0.35 * shadow)
    etch = np.array([236, 238, 240], np.float32)  # BGR, the same --etch as the words
    out = out * (1 - 0.9 * a) + etch * 0.9 * a
    cv2.imwrite(f'{OUT}/{slug}.png', np.clip(out, 0, 255).astype(np.uint8))
    print(slug)
