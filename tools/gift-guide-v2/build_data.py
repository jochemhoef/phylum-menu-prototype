"""Build assets/gift-guide-v2/tiers.js for the Phylum holiday gift guide (v2).

Inputs
  bundles-pdf.json   The 37 bundles parsed from "PHYLUM-Holiday-Gift-Guide-2026-Bundles v2.pdf"
                     (set names, products, prices, defaults, launch status).
  <cache dir>        /products/<handle>.js responses from shopphylum.com, one <handle>.json each.
                     Products that 404 (not yet live) fall back to the PDF's name, price and photo.

Usage
  python3 tools/gift-guide-v2/build_data.py <cache dir> [<pdf path>]
  (the PDF is only needed to pull photos for products that are not live yet)
"""
import html, json, os, re, sys, urllib.parse

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
HERE = os.path.dirname(os.path.abspath(__file__))
CACHE = sys.argv[1]
PDF = sys.argv[2] if len(sys.argv) > 2 else None
OUT = os.path.join(ROOT, 'assets/gift-guide-v2/tiers.js')
IMG_DIR = os.path.join(ROOT, 'assets/gift-guide-v2/products')

# Tier copy comes from the bundle document. `range` is the subhead under the tier name.
# ⚠ The bundle document (Dec 1, final) prices Thoughtful at "$125 and under"; the Dec 1 check-in
#   notes say to keep $100. Six Thoughtful sets sit between $100 and $125. Change both here if needed.
TIERS = {
    'thoughtful': dict(name='Thoughtful', range='$125 and under', short='Under $125', cap=12500,
                       lede='Small in price, large in personality.',
                       sub='Stocking stuffers, host gifts, and the coworker you secretly like best.'),
    'delightful': dict(name='Delightful', range='Under $250', short='Under $250', cap=25000,
                       lede='The ones they open first.',
                       sub='Then insist on passing around the room.'),
    'memorable': dict(name='Memorable', range='Under $500', short='Under $500', cap=50000,
                      lede='Heirlooms in training.',
                      sub='Built to last for decades, and be talked about for at least as long.'),
    'exceptional': dict(name='Exceptional', range='$500 and up', short='$500 and up', cap=None,
                        lede='For the person who has everything.',
                        sub='Except for this.'),
}

# Defaults the PDF lists as several variant ids of one listing (one of each).
MULTI = {
    ('The Gracious Guest', 'trivet'): [63183803482481, 63183803449713, 63183803318641],
    ('Counter Culture', 'trivet'): [63183803482481, 63225430966641, 63183803154801],
    ('Graze Anatomy', 'mud-australia-flared-bowl-small'): [55793352966513, 55793352999281],
    ('Say Cheese', 'mud-australia-pebble-bowl-small'): [55793494655345, 55793495081329, 55793495048561],
    ('Say Cheese', 'mud-australia-pickle-dish'): [55793455137137, 55793455071601, 55793454678385],
}
# Mix and Mingle: four napkin designs are separate listings, offered as one dropdown.
NAPKINS = ['hors-doeuvres-cocktail-napkins-set-of-4', 'citrus-cocktail-napkins-set-of-4',
           'tennis-cocktail-napkins-set-of-4', 'martini-cocktail-napkins']

# Shorter display names, where the listing title is long or carries the option in it.
NAMES = {
    'trivet': 'Silicone Trivet', 'chocolate-bar-70g': 'Chocolate Bar', 'wolf-ceramics-wolf-mug': 'Wolf Mug',
    'h5pkeoa2f2nxyellfocsru3b': 'Granola', 'incense-holder': 'Incense Holder', 'bumble-medium': 'Bumble Lamp, Medium',
    'brew-cork-12oz': 'Glass To-Go Cup, 12oz', 'city-pallet-pens': 'City Pallet Pens', 'octaevo-book-mark': 'Bookmark',
    'original-duckhead-duck-umbrella': 'Duck Umbrella', 'dona-tea-sachets': 'Tea Sachets', 'bar-soap': 'Bar Soap',
    'botanica-flameless-rechargeable-lighter': 'DuoTone Flameless Lighter', 'mini-kyomo-watch': 'Signature Watch',
    'w6rdokxb3tlbtxmmumqdo36h': 'Keychain', 'remember-glass-bowl-groove': 'Glass Bowl Groove',
    'mud-australia-flared-bowl-small': 'Flared Bowl, Small', 'woody-bumble': 'Woody Bumble Lamp, Medium',
    'hoptimist-lamp': 'Hoptimist Lamp', 'fruit-mugs': 'Fruit Mug', 'hors-doeuvres-cocktail-napkins-set-of-4': 'Cocktail Napkins, Set of 4',
    't46p22p3kt5orcenfdwm5zo4': 'Desert Blanket', 'earl-of-east-soy-wax-candle-260ml': 'Soy Wax Candle, 260ml',
    'medium-earth-bowl': 'Medium Earth Bowl', 'the-mother-bag': 'The Mother Bag', '4ckubrqdu44ds4k3hhigqa36': 'The Charger',
    'nma3rny2hxmalydrjeqd4p7d': 'Aalto Vase, 160mm', 'b74nscsxk7jpdrfngisgrbpe': 'Kastehelmi Tealight Holder',
    'paper-cocktail-napkins': 'Paper Cocktail Napkins', 'mud-australia-pebble-bowl-small': 'Pebble Bowl, Small',
    'mud-australia-pickle-dish': 'Pickle Dish', 'earl-of-east-hand-wash-300ml': 'Hand Wash, 300ml',
    'earl-of-east-hand-balm-300ml': 'Hand Balm, 300ml', 'extra-large-salt-pepper-mill': 'Extra Large Mill',
    'small-leaf-bowl': 'Small Leaf Bowl', 'efetxsc6clt22amykivqumps': 'Aalto Vase, 251mm', 'koppel-bonbonniere': 'Koppel Bonbonnière',
    'mason-scarf': 'Mason Scarf', 'premium-slimwallet': 'Premium Slimwallet', 'ring-vase': 'Ring Vase',
    'candle-20-15-presque-prete-250g': '20:15 Presque Prête Candle', 'candle-23-15-a-labri-des-regards-250g': "23:15 À l'Abri des Regards Candle",
    'candle-9-15-en-tete-a-tete-250g': '09:15 En Tête-à-Tête Candle', 'stone-cheese-knife': 'Stone Cheese Knife',
    'long-stone-servers': 'Long Stone Servers', 'flow-salad-bowl': 'Flow Salad Bowl', 'large-rock-jug': 'Large Rock Jug',
    'wine-bottle-coaster': 'Terrazzo Wine Bottle Coaster', 'earl-of-east-made-in-japan-incense-sticks': 'Made in Japan Incense Sticks',
    '7oh7fvz7bubrkxi6it5nhhd6': 'Feilden Throw, Turquoise', 'ac7kk2djbzdjzsfcvs5zp4vd': 'Cocktail Mixing Glass, Deco Print',
    'qbr3xxknuyj5ewrfigac3y6v': 'Coffee Beans, Guatemala', 'umpkefrxhixqcjyyu5ck456d': 'Herbes de Poblanos',
    'yfpdcnauuw3d5alkxq2evazk': 'Classic Dipping Herbs', 'ldf34lkdq2huwbbw27ol4t7k': 'Smooth Handle Bar Spoons, Set of 2',
    '773cover6xsqoujbyff64vne': 'Ruby Valencia & Apricot Spread', 'x3yesywvhrwyzpfq5dkjtcue': 'Birdie Wine Decanter',
    'sea-green-stacking-tumbler': 'Sea Green Stacking Tumbler', 'eye-mask-3d-contoured-blackout-sleep-mask': '3D Contoured Eye Mask',
    'av86-1960-racing-chronograph-steel-sky-blue-green': '1960 Racing Chronograph', '1954-amalfi-mechanical-gold-gold': '1954 Amalfi Mechanical, Gold',
    'creamer': 'Stainless Steel Creamer', 'sugar-pot': 'Stainless Steel Sugar Pot', 'cafetiere-8-cup': 'Cafetière, 8 Cup',
    'round-tray-with-mat': 'Round Tray with Mat', 'khem-norr-board-ebonized-ash': 'Norr Board, Ebonized Ash',
    'wine-os-merino-wool-round-wine-markers-midcentury': "Wine-O's Wine Markers, Midcentury",
    'checker-sky-cocktail-napkin': 'Checker Cocktail Napkins, Sky', 'kitchen-tea-towel-blockprint-eclipse': 'Tea Towel, Blockprint Eclipse',
    'kitchen-tea-towel-stacked-stripes': 'Tea Towel, Stacked Stripes', 'heirloom-grain-pancake-mix': 'Heirloom Grain Pancake Mix',
    'postcard-watercolor-set': 'Postcard Watercolor Set', 'jotblock-full-circle-chunky-sketchpad': 'Jotblock Chunky Sketchpad',
    'memory-game': 'Jeu de Mémoire', 'stripes-organic-basil-olive-oil': 'Stripes Basil Olive Oil',
    'linen-bathrobe-flax': 'Linen Bathrobe, Flax', 'wine-and-bar-corkscrew': 'Wine & Bar Corkscrew',
}
# Option labels, by listing, where Shopify's option name is internal ("Hoptimist Colors").
OPT = {'botanica-flameless-rechargeable-lighter': 'Color', 'hors-doeuvres-cocktail-napkins-set-of-4': 'Design',
       'h5pkeoa2f2nxyellfocsru3b': 'Flavor', '4ckubrqdu44ds4k3hhigqa36': 'Color', 'w6rdokxb3tlbtxmmumqdo36h': 'Color',
       'extra-large-salt-pepper-mill': 'Finish', 'woody-bumble': 'Wood', 'dona-tea-sachets': 'Blend'}


def slug(s):
    return re.sub(r'[^a-z0-9]+', '-', s.lower().replace('&', 'and')).strip('-')


def cdn(src, w=640):
    if not src:
        return ''
    if src.startswith('//'):
        src = 'https:' + src
    src = re.sub(r'([?&])width=\d+', r'\1', src).rstrip('?&')
    return src + ('&' if '?' in src else '?') + f'width={w}'


def load(handle):
    p = os.path.join(CACHE, handle + '.json')
    return json.load(open(p)) if os.path.exists(p) else None


def clean_opt(name):
    n = re.sub(r'^(hoptimist|zone|mud|dinosaur designs|earl of east)\s+', '', name.strip(), flags=re.I)
    n = n.rstrip('s') if n.lower().endswith(('colors', 'colours', 'scents', 'sizes', 'styles', 'flavors')) else n
    n = {'colour': 'Color', 'title': 'Option'}.get(n.lower(), n)
    return n[:1].upper() + n[1:].lower()


def variants_of(prod):
    opts = prod['options']
    keep = [i for i, o in enumerate(opts) if len(o['values']) > 1]
    out = []
    for v in prod['variants']:
        parts = [v['options'][i] for i in keep] if keep else []
        t = ' / '.join(p[:1].upper() + p[1:] for p in parts)
        img = (v.get('featured_image') or {}).get('src') or prod.get('featured_image')
        out.append([v['id'], t, v['price'], 1 if v['available'] else 0, cdn(img)])
    label = ' / '.join(clean_opt(opts[i]['name']) for i in keep) if keep else ''
    return out, label


pdf = None
if PDF:
    import fitz  # PyMuPDF
    pdf = fitz.open(PDF)
os.makedirs(IMG_DIR, exist_ok=True)


def pdf_photo(item, handle):
    """Save the PDF's product photo for a listing that is not live yet."""
    name = f'{handle}-{slug(item["name"])[:40]}.webp'
    path = os.path.join(IMG_DIR, name)
    if not os.path.exists(path) and pdf is not None and item.get('xref'):
        from PIL import Image
        import io
        pix = fitz.Pixmap(pdf, item['xref'])
        if pix.n - pix.alpha >= 4:
            pix = fitz.Pixmap(fitz.csRGB, pix)
        im = Image.open(io.BytesIO(pix.tobytes('png'))).convert('RGB')
        im.thumbnail((640, 800))
        im.save(path, 'WEBP', quality=84)
    return 'assets/gift-guide-v2/products/' + name if os.path.exists(path) else ''


bundles = json.load(open(os.path.join(HERE, 'bundles-pdf.json')))
report = []
data = []
for tier in bundles:
    meta = dict(TIERS[tier['id']])
    sets = []
    for s in tier['sets']:
        items = []
        for it in s['items']:
            u = urllib.parse.urlparse(it['url'])
            handle = u.path.split('/products/')[1]
            vid = urllib.parse.parse_qs(u.query).get('variant', [None])[0]
            vid = int(vid) if vid else None
            brand = it['brand'] or it['status'].replace('Not yet live on shopphylum.com', '').replace('Draft in Shopify', '').strip()
            brand = re.sub(r'\s*(Not yet live.*|Draft in Shopify.*)$', '', brand).strip()
            status = ''
            for k in ('Not yet live', 'Draft in Shopify'):
                if k in (it['status'] + it['note']):
                    status = 'soon'
            name_pdf = it['name']
            count = 1
            m = re.search(r',\s*(\d+)\s*\(\$\d+ each\)$', name_pdf)
            if m:
                count = int(m.group(1))
            prod = load(handle)
            entry = dict(name=NAMES.get(handle, re.sub(r',\s*\d+\s*\(\$\d+ each\)$', '', name_pdf)),
                         brand=brand, handle=handle, url=f'https://shopphylum.com/products/{handle}')
            if handle in NAPKINS:
                vs = []
                for h in NAPKINS:
                    p = load(h)
                    if p:
                        v = p['variants'][0]
                        label = re.sub(r'\s*(Cocktail Napkins.*)$', '', p['title']).strip()
                        vs.append([v['id'], label, v['price'], 1 if v['available'] else 0, cdn(p['featured_image']), f'https://shopphylum.com/products/{h}'])
                entry.update(v=vs, opt='Design', picks=[[vs[0][0], 1]])
            elif prod:
                vs, label = variants_of(prod)
                entry['opt'] = OPT.get(handle, label)
                ids = MULTI.get((s['title'], handle))
                if ids:
                    picks = [[i, 1] for i in ids]
                elif vid and any(v[0] == vid for v in vs):
                    picks = [[vid, count]]
                else:
                    first = next((v for v in vs if v[3]), vs[0])
                    picks = [[first[0], count]]
                    if len(vs) > 1:
                        report.append(f'{s["title"]}: {entry["name"]} default to confirm, using "{first[1]}"')
                entry.update(v=vs, picks=picks)
                if not prod['available']:
                    status = 'sold'
                elif any(not next(v for v in vs if v[0] == p[0])[3] for p in picks):
                    status = 'sold'
            else:
                status = 'soon'
                img = pdf_photo(it, handle)
                label = ''
                dm = re.search(r'Defaults?: ([^(]+)\(', it['note'])
                if dm:
                    label = dm.group(1).strip()
                price = it['price'] * 100 // count
                entry.update(v=[[vid or 0, label, price, 1, img]], opt='', picks=[[vid or 0, count]])
            if status:
                entry['status'] = status
            items.append(entry)
            # Check the PDF price against the live one.
            live = sum(next(v for v in entry['v'] if v[0] == p[0])[2] * p[1] for p in entry['picks'])
            if live != it['price'] * 100:
                report.append(f'{s["title"]}: {entry["name"]} is ${live/100:g} live, ${it["price"]} in the PDF')
        total = sum(next(v for v in e['v'] if v[0] == p[0])[2] * p[1] for e in items for p in e['picks'] if e.get('status') != 'sold')
        sets.append(dict(slug=slug(s['title']), title=s['title'], items=items))
        cap = meta['cap']
        if cap and total > cap:
            report.append(f'⚠ {s["title"]} totals ${total/100:g}, over its ${cap/100:g} cap')
        if not cap and total < 50000:
            report.append(f'⚠ {s["title"]} totals ${total/100:g}, under $500')
    meta.update(id=tier['id'], sets=sets)
    data.append(meta)

js = ('/* Phylum holiday gift guide, v2: 37 pairings in four budgets.\n'
      '   Generated by tools/gift-guide-v2/build_data.py from the Dec 1 bundle document and live\n'
      '   /products/<handle>.js data. Each item: v = variants [id, label, price in cents, in stock, photo, url?],\n'
      '   picks = [[variant id, qty], ...] (the set as Phylum paired it). status: soon = not live yet, sold = sold out. */\n'
      'window.PHYLUM_GG = ' + json.dumps({'tiers': data}, ensure_ascii=False, separators=(',', ':')) + ';\n')
open(OUT, 'w').write(js)
print('wrote', OUT, len(js))
print('\n'.join(report))
