"""Five member-card masters in the Abi palette, text-free (text is laid over in the page)."""
import os, random
D = os.path.dirname(os.path.abspath(__file__))
LOGO = __import__('re').search(r' d="([^"]+)"', open(os.path.join(D, '../../../../apps/web/public/brand/logo-mark.svg')).read()).group(1)
W, H = 856, 540

C = dict(n950='#0e1238', n900='#1b2563', n800='#223f73', n700='#2b5690', n500='#4d88c0', n300='#98bfe2',
         n50='#f1f6fb', cream='#f4e5bf', paper='#f6f1e6', saffron='#e6b43f', brass='#85600a', siniz='#1f7074')

DEFS = f'''
<symbol id="logo" viewBox="63 36 473 510"><path fill-rule="evenodd" d="{LOGO}"/></symbol>
<symbol id="fluke" viewBox="-12.5 0 25 21"><path d="M0 20C-.6 16-1.2 13-2.4 11C-4.5 9.5-8 8.6-12 5.2C-10 4.4-7 4.2-4.6 5C-2.6 5.6-1 6.6 0 8.2C1 6.6 2.6 5.6 4.6 5C7 4.2 10 4.4 12 5.2C8 8.6 4.5 9.5 2.4 11C1.2 13 .6 16 0 20Z"/></symbol>
<symbol id="star" viewBox="-10 -10 20 20"><path d="M0-9.5Q1.1-1.1 9.5 0Q1.1 1.1 0 9.5Q-1.1 1.1-9.5 0Q-1.1-1.1 0-9.5Z"/></symbol>
<symbol id="wave" viewBox="-12 -12 24 24"><circle r="10.6" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M-7.4 1.6Q-5.4-2.4-3.2 0.4Q-1 3.2 1 0Q3-3.2 5.2 0.2Q6.4 2 7.6 1" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><circle cy="-4.6" r="1.2"/></symbol>
<linearGradient id="gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="{C['brass']}"/><stop offset=".35" stop-color="{C['saffron']}"/><stop offset=".55" stop-color="{C['cream']}"/><stop offset=".75" stop-color="{C['saffron']}"/><stop offset="1" stop-color="{C['brass']}"/></linearGradient>
<linearGradient id="silver" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="{C['n300']}"/><stop offset=".5" stop-color="{C['n50']}"/><stop offset="1" stop-color="{C['n300']}"/></linearGradient>
<filter id="emboss" x="-5%" y="-5%" width="110%" height="110%"><feOffset dx="0" dy="1.2" in="SourceAlpha" result="d"/><feFlood flood-color="#000" flood-opacity=".45"/><feComposite in2="d" operator="in" result="sh"/><feOffset dx="0" dy="-1" in="SourceAlpha" result="u"/><feFlood flood-color="#fff" flood-opacity=".18"/><feComposite in2="u" operator="in" result="hi"/><feMerge><feMergeNode in="sh"/><feMergeNode in="hi"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
'''

def monogram(pid, color, op, size=150, glyph=34):
    """LV-style canvas: logo and star on one row, fluke and wave medallion on the next, offset."""
    s, g = size, glyph
    h = g / 2
    return f'''<pattern id="{pid}" width="{s}" height="{s}" patternUnits="userSpaceOnUse" patternTransform="translate(-20 -12)">
  <g fill="{color}" color="{color}" opacity="{op}">
    <use href="#logo" x="{s*.25-h}" y="{s*.25-h*1.08}" width="{g}" height="{g*1.08}"/>
    <use href="#star" x="{s*.75-h*.62}" y="{s*.25-h*.62}" width="{g*.62}" height="{g*.62}"/>
    <use href="#fluke" x="{-h*.9}" y="{s*.75-h*.9}" width="{g*.9}" height="{g*.9}"/>
    <use href="#fluke" x="{s-h*.9}" y="{s*.75-h*.9}" width="{g*.9}" height="{g*.9}"/>
    <use href="#wave" x="{s*.5-h*.8}" y="{s*.75-h*.8}" width="{g*.8}" height="{g*.8}"/>
  </g></pattern>'''

def card(defs, body, frame=''):
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W*2}" height="{H*2}">
<defs>{DEFS}{defs}<clipPath id="cl"><rect width="{W}" height="{H}" rx="38"/></clipPath></defs>
<g clip-path="url(#cl)">{body}</g>{frame}</svg>'''

def coach(color, inset=22, w=1.4, op=1):
    return f'<rect x="{inset}" y="{inset}" width="{W-2*inset}" height="{H-2*inset}" rx="{38-inset*.6}" fill="none" stroke="{color}" stroke-width="{w}" opacity="{op}"/>'

def emblem(fill, x=None, y=60, size=64, filt=''):
    x = W - 60 - size if x is None else x
    return f'<use href="#logo" x="{x}" y="{y}" width="{size}" height="{size*1.08}" fill="{fill}" {filt}/>'

def medallion(fill, ring, cx=96, cy=H-96, r=34):
    return f'''<g><circle cx="{cx}" cy="{cy}" r="{r}" fill="none" stroke="{ring}" stroke-width="1.6"/>
<circle cx="{cx}" cy="{cy}" r="{r-6}" fill="none" stroke="{ring}" stroke-width=".8" opacity=".7"/>
<use href="#fluke" x="{cx-17}" y="{cy-19}" width="34" height="34" fill="{fill}"/></g>'''

cards = {}

# 1 موج: cream canvas, tone-on-tone monogram, navy foil emblem, navy coachline
cards['1-mowj'] = card(monogram('m1', C['brass'], .13),
    f'''<rect width="{W}" height="{H}" fill="{C['cream']}"/><rect width="{W}" height="{H}" fill="url(#m1)"/>
<rect width="{W}" height="{H}" fill="{C['paper']}" opacity=".25"/>
{coach(C['n900'], 22, 1.2, .8)}{emblem(C['n900'])}{medallion(C['n900'], C['n900'])}''')

# 2 مد: the café's gingham tablecloth as a damier, crochet scallop lace along the bottom
stripes = ''.join(f'<rect x="{x}" y="0" width="12" height="{H}"/>' for x in range(0, W, 24))
hstr = ''.join(f'<rect x="0" y="{y}" width="{W}" height="12"/>' for y in range(0, H, 24))
lace = ''
for i, x in enumerate(range(-10, W + 30, 28)):
    lace += f'<circle cx="{x}" cy="{H-40}" r="15"/>'
holes = ''.join(f'<circle cx="{x}" cy="{H-40}" r="4.2" fill="{C["n300"]}" opacity=".55"/>' for x in range(-10, W + 30, 28))
holes += ''.join(f'<circle cx="{x+14}" cy="{H-58}" r="2.2" fill="{C["n300"]}" opacity=".45"/>' for x in range(-10, W + 30, 28))
cards['2-madd'] = card('',
    f'''<rect width="{W}" height="{H}" fill="{C['n50']}"/>
<g fill="{C['n300']}" opacity=".42">{stripes}</g><g fill="{C['n300']}" opacity=".42">{hstr}</g>
<g fill="{C['paper']}"><rect x="0" y="{H-40}" width="{W}" height="40"/>{lace}</g>{holes}
<rect x="0" y="{H-66}" width="{W}" height="1.4" fill="{C['n700']}" opacity=".5"/>
{emblem(C['n800'], y=56)}{medallion(C['n800'], C['n800'], cy=H-130)}''')

# 3 توفان: siniz runner, woven texture, teal dripping into cream at the bottom, brass fluke
weave = ''.join(f'<rect x="0" y="{y}" width="{W}" height="1" fill="#000" opacity=".07"/>' for y in range(0, H, 4))
weave += ''.join(f'<rect x="{x}" y="0" width="1" height="{H}" fill="#fff" opacity=".035"/>' for x in range(0, W, 5))
random.seed(7)
top = H - 175
fr = ''
for x in range(0, W + 3, 3):
    ln = random.choice([6, 10, 14, 20, 30, 46, 70, 100, 12, 8]) * random.uniform(.7, 1.2)
    fr += f'<line x1="{x}" y1="{top-2}" x2="{x}" y2="{top+ln:.1f}"/>'
drip = None
cards['3-toofan'] = card('',
    f'''<rect width="{W}" height="{H}" fill="{C['siniz']}"/>
<rect x="0" y="{top}" width="{W}" height="{H-top}" fill="{C['cream']}"/><g stroke="{C['siniz']}" stroke-width="2.2" stroke-linecap="round">{fr}</g>{weave}
{coach('url(#gold)', 22, 1.3, .9)}{emblem('url(#gold)', y=56)}''')

# 4 عمق: navy monogram canvas in saffron, gold coachline, gold medallion
cards['4-omgh'] = card(monogram('m4', C['saffron'], .32),
    f'''<rect width="{W}" height="{H}" fill="{C['n900']}"/><rect width="{W}" height="{H}" fill="url(#m4)"/>
<rect x="0" y="{H-120}" width="{W}" height="120" fill="{C['n950']}" opacity=".0"/>
{coach('url(#gold)', 22, 1.6)}{emblem('url(#gold)')}{medallion('url(#gold)', 'url(#gold)')}''')

# 5 نهنگ: black badge, embossed tone-on-tone monogram, starlight, gold fluke and line
random.seed(3)
stars = ''.join(f'<circle cx="{random.uniform(0,W):.1f}" cy="{random.uniform(0,H*.62):.1f}" r="{random.choice([.6,.8,1,1.3]):.1f}" fill="{C["cream"]}" opacity="{random.uniform(.25,.85):.2f}"/>' for _ in range(90))
cards['5-nahang'] = card(monogram('m5', C['n800'], .5, 150, 34),
    f'''<rect width="{W}" height="{H}" fill="{C['n950']}"/><rect width="{W}" height="{H}" fill="#000" opacity=".55"/>
<rect width="{W}" height="{H}" fill="url(#m5)"/>{stars}
<rect x="0" y="{H-64}" width="{W}" height="1.2" fill="url(#gold)"/>
{emblem('url(#gold)')}{medallion('url(#gold)', 'url(#gold)', cy=H-120)}''')

for k, v in cards.items():
    open(os.path.join(D, f'card-{k}.svg'), 'w').write(v)
print('ok')
