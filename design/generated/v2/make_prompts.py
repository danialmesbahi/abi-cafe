"""Write the Codex image prompts for the v2 illustration set (menu items + scenes)."""
import os

HERE = os.path.dirname(__file__)
os.makedirs(os.path.join(HERE, 'items'), exist_ok=True)
os.makedirs(os.path.join(HERE, 'scenes'), exist_ok=True)

STYLE = (
    "Match EXACTLY the illustration style of the attached reference images (they are the official Cafe Abi illustrations): "
    "flat fills in sky blue #6fa5d4, deeper blue #3a70a6, warm cream #f4e5bf, loose confident hand-drawn navy ink outlines #1b2563, "
    "occasional warm accents (red #d8412f, amber, coffee browns where the subject needs them), subtle risograph print texture, charming and artistic, "
    "no gradients, no photorealism, no text, no letters, no logos anywhere."
)

ITEM_RULES = (
    "Draw each as ONE single object, centered, three-quarter view from slightly above, on a FULLY TRANSPARENT background (PNG with alpha channel, no backdrop, no floor), "
    "square 1024x1024, the object filling about 72% of the canvas height, identical scale and viewpoint across the whole set so they look like one family. "
    "A very soft small contact shadow directly under the object is allowed. Nothing else in the frame."
)

JOBS = {
    'items-a': [
        ('espresso', 'a small white demitasse cup on a saucer, dark espresso with a golden crema'),
        ('americano', 'a tall white ceramic mug of black coffee'),
        ('latte', 'a clear tall glass showing layers (espresso at bottom, milk, foam on top) with a latte-art heart visible on top'),
        ('cappuccino', 'a wide white cappuccino cup on a saucer with thick milk foam and a cocoa-dusted heart'),
        ('cortado', 'a small clear glass, half espresso half steamed milk, clean separation'),
        ('mocha', 'a white cup of mocha with a chocolate drizzle on the foam and a small square of chocolate on the saucer'),
    ],
    'items-b': [
        ('iced-americano', 'a tall glass of dark iced coffee with clear ice cubes and a blue paper straw'),
        ('iced-latte', 'a tall glass of iced latte, espresso swirling into white milk, ice cubes, a blue paper straw'),
        ('affogato', 'a small glass bowl with a scoop of vanilla ice cream and hot espresso poured over it'),
        ('iced-mocha', 'a tall glass with chocolate syrup streaks, coffee and milk, ice, whipped cream on top'),
        ('hot-chocolate', 'a round mug of thick hot chocolate with a few small marshmallows'),
        ('masala', 'a glass cup of milky spiced masala chai with a cinnamon stick and a star anise beside it'),
        ('karak', 'a small Persian tulip glass (estekan) of caramel-coloured milky karak tea on a tiny saucer with green cardamom pods'),
    ],
    'items-c': [
        ('black-tea', 'a Persian tulip glass (estekan) of clear ruby-amber black tea on a small saucer with one sugar cube'),
        ('green-tea', 'a small clear glass teacup of pale green tea with two fresh tea leaves beside it'),
        ('saffron-tea', 'a Persian tulip glass of golden saffron tea with a saffron-crystal rock candy stick (nabat) in it'),
        ('cinnamon-tea', 'a clear glass cup of amber tea with a cinnamon stick in it'),
        ('sour-tea', 'a clear glass cup of deep ruby-red hibiscus tea with two dried hibiscus flowers beside it'),
        ('milk-tea', 'a glass mug of light caramel milk tea'),
    ],
    'items-d': [
        ('vimto', 'a tall glass of deep purple-red cordial drink with ice cubes, tiny soda bubbles and a mint sprig'),
        ('sunquick', 'a tall glass of bright orange drink with ice and an orange slice on the rim'),
        ('taroneh', 'a small clear glass bottle of clear aromatic flower distillate with a golden date-palm flower sprig lying beside it'),
        ('chicory', 'a clear glass of pale herbal distillate with a few blue chicory flowers beside it'),
        ('rose-saffron', 'a glass of golden-orange rose and saffron sherbet with ice, pink rose petals and saffron threads'),
        ('cake-of-the-day', 'a slice of layered cake with cream and berries on a small plate with a fork'),
        ('cookie', 'two chocolate-chip cookies, one slightly overlapping the other'),
    ],
}

SCENES = [
    ('hero-interior', 1600, 1000, 'The warm interior of a small art cafe seen straight on through its front window: a white gallery wall hung with nine expressive, colourful portrait paintings (yellow, blue and red grounds) in thin black frames, a cobalt-blue rectangular ceiling light frame glowing white along its inner edge, a grey sofa with blue cushions, a wooden bookshelf with a small retro orange TV on top, a floor lamp, a potted plant, late-afternoon light. Keep the most important content (the portrait wall) in the CENTER third so the image can be cropped to a tall portrait on phones. No people. Full bleed, opaque background.'),
    ('wall', 1200, 1500, 'Close view of a white gallery wall in a salon hang: nine expressive, painterly portrait paintings with bold colourful faces on yellow, blue and red grounds, thin black frames, small white labels beside each frame, the edge of a cobalt-blue ceiling light frame at the top. No people. Full bleed, opaque background.'),
    ('cover-espresso', 1600, 1000, 'Top-down editorial still life on a cream table: a white espresso cup with crema in the middle, flanked by two small ceramic bowls of coffee beans (one lighter arabica, one darker robusta), a small brass scoop, a few loose beans. Full bleed, opaque background.'),
    ('cover-walls', 1600, 1000, 'A calm corner of an art cafe: a large painting of a single date palm on kraft paper in a wooden frame on a white wall, two light wooden lounge chairs with cream cushions, a round live-edge wooden side table with a red rotary telephone, a vintage brown suitcase, a cobalt-blue ceiling light frame above. Full bleed, opaque background.'),
    ('cover-whale', 1600, 1000, 'A hand-carved wooden whale-tail pendant on a thin leather cord with small wooden beads, hanging in front of a large textured grey whale sculpture with barnacles; soft sea-blue background. Full bleed, opaque background.'),
]


def write(name: str, body: str) -> None:
    with open(os.path.join(HERE, f'prompt-{name}.txt'), 'w', encoding='utf-8') as f:
        f.write(body)


for job, items in JOBS.items():
    lines = [
        'Use your image generation tool. ' + STYLE,
        ITEM_RULES,
        'Generate these images, one file per item:',
    ]
    for slug, desc in items:
        lines.append(f'- design/generated/v2/items/{slug}.png : {desc}')
    lines.append('Save each final PNG exactly at the given path (copy it from wherever the tool writes images) and make sure the background is transparent. Reply with the list of paths.')
    write(job, '\n'.join(lines))

scene_lines = ['Use your image generation tool. ' + STYLE, 'Generate these illustrations:']
for slug, w, h, desc in SCENES:
    scene_lines.append(f'- design/generated/v2/scenes/{slug}.png ({w}x{h}): {desc}')
scene_lines.append('Save each final PNG exactly at the given path (copy it from wherever the tool writes images). Reply with the list of paths.')
write('scenes', '\n'.join(scene_lines))
print('prompts written')
