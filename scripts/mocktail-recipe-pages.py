# Статични страници на английски за 30-те безплатни рецепти в 365 Mocktails (12.2026).
# Пуска се от корена на репото: python3 scripts/mocktail-recipe-pages.py
# Изход: mocktails/recipes/<slug>/index.html и mocktails/recipes/index.html. Данните са от mocktails/data.js.
import html, json, os, re, unicodedata

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = "https://mixmaster365.eu"
PLAY = "https://play.google.com/store/apps/details?id=eu.mixmaster365.twa"
FREE = 30

s = open(f"{ROOT}/mocktails/data.js", encoding="utf-8").read()
data = json.loads(s[s.index("{"):s.rstrip().rstrip(";").rindex("}") + 1])
recipes = [r for r in data["mocktails"] if int(r["id"]) <= FREE]

def slug(t):
    t = unicodedata.normalize("NFKD", t).encode("ascii", "ignore").decode()
    return re.sub(r"[^a-z0-9]+", "-", t.lower()).strip("-")

def steps(r):
    return [html.unescape(re.sub(r"<[^>]+>", "", p)).strip() for p in re.findall(r"<p>(.*?)</p>", r["recipe_en"])]

def ingredients(r):
    return [x.strip() for x in r["ingredients_en"].split(",") if x.strip()]

for r in recipes:
    r["slug"] = slug(r["name_en"])
assert len({r["slug"] for r in recipes}) == len(recipes)

def intro(r):
    ing = ingredients(r)
    juice = next((x.split(" ml ", 1)[1].lower() for x in ing[1:] if "juice" in x.lower()), None)
    syrup = next((x.split(" ml ", 1)[1].lower() for x in ing if "syrup" in x.lower()), None)
    parts = [f"An alcohol-free drink made with {r['base_en'].lower()}"]
    if juice: parts.append(f"{juice}")
    if syrup: parts.append(f"{syrup}")
    txt = parts[0] + (", " + " and ".join(parts[1:]) if len(parts) > 1 else "")
    return f"{txt}. About {r['kcal']} kcal per glass, ready in 5 minutes."

E = html.escape
CSS = """
*{box-sizing:border-box}body{margin:0;background:#FFF7EC;color:#1C1B1A;font:16px/1.6 Inter,system-ui,sans-serif}
a{color:#2E7D5B}.wrap{max-width:720px;margin:0 auto;padding:24px 20px 48px}
.top{display:flex;align-items:center;gap:12px;text-decoration:none;color:#1C1B1A;margin-bottom:20px}
.top img{width:40px;height:40px;border-radius:10px}.top b{font-family:Gelasio,Georgia,serif;font-size:20px}
h1{font-family:Gelasio,Georgia,serif;font-size:clamp(28px,6vw,40px);line-height:1.15;margin:8px 0 10px;text-wrap:balance}
h2{font-family:Gelasio,Georgia,serif;font-size:22px;margin:28px 0 8px}
.k{color:#2E7D5B;font-weight:600;font-size:13px;letter-spacing:.12em;text-transform:uppercase}
.photo{width:100%;height:auto;aspect-ratio:900/672;object-fit:cover;border-radius:18px;display:block;background:#f1e6d6}
.meta{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0}.meta span{background:#D2ECDF;color:#1f5c42;border-radius:999px;padding:4px 12px;font-size:14px}
ul,ol{padding-left:22px}li{margin:4px 0}
.cta{display:inline-block;background:#F28C28;color:#fff;text-decoration:none;font-weight:600;border-radius:999px;padding:12px 26px;margin-top:8px}
.box{background:#fff;border-radius:18px;padding:18px 20px;margin-top:28px;box-shadow:0 2px 10px rgba(0,0,0,.05)}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:14px;margin-top:12px}
.grid a{text-decoration:none;color:#1C1B1A;font-size:14px;font-weight:500}.grid img{width:100%;height:auto;aspect-ratio:900/672;object-fit:cover;border-radius:12px;display:block;margin-bottom:6px}
footer{margin-top:40px;font-size:13px;color:#6B635A}
"""
FONTS = '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Gelasio:wght@700&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">'

def head(title, desc, url, img, extra=""):
    return f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{E(title)}</title>
<meta name="description" content="{E(desc)}">
<link rel="canonical" href="{url}">
<meta property="og:type" content="article"><meta property="og:title" content="{E(title)}"><meta property="og:description" content="{E(desc)}">
<meta property="og:url" content="{url}"><meta property="og:image" content="{img}"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/mocktails/icon-192.png">
{FONTS}
<style>{CSS}</style>
{extra}
</head>
<body><div class="wrap">
<a class="top" href="/mocktails/recipes/"><img src="/mocktails/icon-192.png" alt=""><b>365 Mocktails</b></a>
"""

def card(r):
    return f'<a href="/mocktails/recipes/{r["slug"]}/"><img src="/mocktails/{r["image"]}" alt="{E(r["name_en"])}" width="900" height="672" loading="lazy">{E(r["name_en"])}</a>'

FOOT = f"""<div class="box"><b>All 365 recipes in the app</b><br>Photos, calories and easy steps for every recipe. 30 recipes are free, works offline, in 5 languages.<br>
<a class="cta" href="{PLAY}">Get it on Google Play</a></div>
<footer>365 Mocktails by New Age Studio · <a href="/mocktails/recipes/">All free recipes</a> · <a href="/privacy-mixmaster.html">Privacy</a></footer>
</div></body></html>
"""

out = f"{ROOT}/mocktails/recipes"
os.makedirs(out, exist_ok=True)
for i, r in enumerate(recipes):
    url = f"{SITE}/mocktails/recipes/{r['slug']}/"
    img = f"{SITE}/mocktails/{r['image']}"
    desc = intro(r)
    st = steps(r); ing = ingredients(r)
    ld = {"@context": "https://schema.org", "@type": "Recipe", "name": r["name_en"], "image": [img],
          "description": desc, "author": {"@type": "Organization", "name": "New Age Studio"},
          "recipeCategory": "Drink", "keywords": "alcohol-free, mocktail, non-alcoholic drink, " + r["base_en"].lower(),
          "recipeYield": "1 glass", "prepTime": "PT5M", "totalTime": "PT5M",
          "nutrition": {"@type": "NutritionInformation", "calories": f"{r['kcal']} kcal"},
          "recipeIngredient": ing,
          "recipeInstructions": [{"@type": "HowToStep", "text": t} for t in st]}
    same = [x for x in recipes if x is not r and x["base_en"] == r["base_en"]]
    others = (same + [x for x in recipes if x is not r and x not in same])[:6]
    body = head(f"{r['name_en']}: alcohol-free drink recipe | 365 Mocktails", desc, url, img,
                f'<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script>')
    body += f"""<div class="k">Alcohol-free recipe</div>
<h1>{E(r['name_en'])}</h1>
<img class="photo" src="/mocktails/{r['image']}" alt="{E(r['name_en'])}, alcohol-free drink" width="900" height="672">
<div class="meta"><span>≈ {r['kcal']} kcal</span><span>5 minutes</span><span>1 glass</span><span>{E(r['base_en'])}</span></div>
<p>{E(desc)}</p>
<h2>Ingredients</h2>
<ul>{''.join(f'<li>{E(x)}</li>' for x in ing)}</ul>
<h2>Steps</h2>
<ol>{''.join(f'<li>{E(x)}</li>' for x in st)}</ol>
<h2>More free recipes</h2>
<div class="grid">{''.join(card(x) for x in others)}</div>
""" + FOOT
    os.makedirs(f"{out}/{r['slug']}", exist_ok=True)
    open(f"{out}/{r['slug']}/index.html", "w", encoding="utf-8").write(body)

url = f"{SITE}/mocktails/recipes/"
lst = {"@context": "https://schema.org", "@type": "ItemList",
       "itemListElement": [{"@type": "ListItem", "position": n + 1, "url": f"{SITE}/mocktails/recipes/{r['slug']}/"} for n, r in enumerate(recipes)]}
idx = head("30 free alcohol-free drink recipes with photos | 365 Mocktails",
           "30 free alcohol-free drink recipes with photos, calories and easy steps: juices, iced teas, tonics and sodas from the 365 Mocktails app.",
           url, f"{SITE}/mocktails/{recipes[0]['image']}", f'<script type="application/ld+json">{json.dumps(lst)}</script>')
idx += f"""<div class="k">Free recipes</div>
<h1>30 alcohol-free drink recipes</h1>
<p>Fresh drinks with juice, tea, tonic water and sparkling water. Every recipe has a photo, calories and easy steps.</p>
<div class="grid">{''.join(card(r) for r in recipes)}</div>
""" + FOOT
open(f"{out}/index.html", "w", encoding="utf-8").write(idx)
print(len(recipes), "страници +", "index")
