"""Cut design/generated/v2/voices/scene-sheet.png (the café's red phone wired to «پیغام‌گیر آبی»,
and below it the handset) into apps/web/public/brand/voices/phone-desk{,-1100}.webp and
phone-handset.webp. Both coiled cords are taken out of the drawing: the handset's cord is drawn
in code (PhoneDesk.tsx) so it stays whole when the handset is lifted.
Run from the repo root: python design/generated/v2/slice_voices_desk.py"""
from PIL import Image
import numpy as np

SRC = 'design/generated/v2/voices/scene-sheet.png'
OUT = 'apps/web/public/brand/voices/'

sheet = Image.open(SRC).convert('RGBA')


def trim(im):
    return im.crop(im.getchannel('A').point(lambda v: 255 if v > 20 else 0).getbbox())


# the phone, its line and the machine (top band); the handset (bottom band)
scene = np.array(trim(sheet.crop((0, 100, sheet.width, 960))))
hand = np.array(trim(sheet.crop((0, 980, sheet.width, sheet.height))))

# the coiled cord on the phone's left: everything left of the red body, below the cradle cups
red = (scene[:, :, 0] > 180) & (scene[:, :, 1] < 110) & (scene[:, :, 3] > 200)
for y in range(150, scene.shape[0]):
    xs = np.nonzero(red[y, :700])[0]
    if len(xs):
        scene[y, : max(xs.min() - 14, 0), 3] = 0

# the handset's own cord: left of its mouthpiece, and below its two rims
hand[:, :150, 3] = 0
hand[345:, :, 3] = 0

desk = Image.fromarray(scene)
desk.save(OUT + 'phone-desk.webp', 'WEBP', quality=86, method=6)
desk.resize((1100, round(desk.height * 1100 / desk.width)), Image.LANCZOS).save(OUT + 'phone-desk-1100.webp', 'WEBP', quality=86, method=6)
trim(Image.fromarray(hand)).save(OUT + 'phone-handset.webp', 'WEBP', quality=88, method=6)
print('desk', desk.size)
