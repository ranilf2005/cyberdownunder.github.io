"""Turns articles/source/*.md into web pages. Run from the Website folder:  python build_articles.py
Needs pandoc (https://pandoc.org). Also refreshes articles/index.html, the latest articles on the home page, and sitemap.xml."""
import datetime, html, pathlib, re, subprocess

ROOT = pathlib.Path(__file__).resolve().parent
SITE = "https://web.cyberdownunder.com/"
AUTHOR = "Ranil Fernando"
TOPICS = {"Firewalls": "orange", "AI and automation": "sky", "Security design": "mint", "Careers and certifications": "sun"}
esc = lambda s: html.escape(s, quote=True)
plain = lambda h: html.unescape(re.sub(r"<[^>]+>", "", h)).strip()


def load(path):
    head, body = re.match(r"---\n(.*?)\n---\n(.*)", path.read_text(encoding="utf-8").replace("\r\n", "\n"), re.S).groups()
    a = dict(line.split(": ", 1) for line in head.splitlines())
    a["slug"], a["day"] = path.stem, datetime.date.fromisoformat(a["date"])
    if a["topic"] not in TOPICS:
        raise SystemExit(f"{path.name}: topic must be one of {', '.join(TOPICS)}")
    a["nice"] = f"{a['day'].day} {a['day']:%B %Y}"
    a["mins"] = max(1, round(len(body.split()) / 200))
    body = re.sub(r"\A\s*# .*\n", "", body)  # the page header already shows the title
    h = subprocess.run(["pandoc", "-f", "gfm", "-t", "html5", "--wrap=none"], input=body, capture_output=True, text=True, encoding="utf-8", check=True).stdout
    h = re.sub(r'<a href="#cb[^>]*></a>', "", h)
    h = re.sub(r"<(/?)h1\b", r"<\1h2", h)
    h = h.replace("<table>", '<div class="scroll" tabindex="0" role="region" aria-label="Table"><table>').replace("</table>", "</table></div>")
    h = re.sub(r'<a href="(https?:)', r'<a target="_blank" rel="noopener" href="\1', h)
    a["html"] = h
    a["toc"] = re.findall(r'<h2 id="([^"]+)">(.*?)</h2>', h, re.S)
    return a


def page(title, desc, path, up, main, kind="website", extra=""):
    return f"""<!DOCTYPE html>
<html lang="en-AU">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{esc(title)} | Cyber Down Under</title>
<meta name="description" content="{esc(desc)}">
<link rel="canonical" href="{SITE}{path}">
<meta property="og:title" content="{esc(title)}">
<meta property="og:description" content="{esc(desc)}">
<meta property="og:image" content="{SITE}images/share.jpg">
<meta property="og:url" content="{SITE}{path}">
<meta property="og:type" content="{kind}">
{extra}<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#7556F2">
<link rel="icon" href="{up}images/logo.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="{up}images/apple-touch-icon.png">
<link rel="stylesheet" href="{up}styles.css">
<link rel="stylesheet" href="{up}articles/articles.css">
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="top">
  <a class="brand" href="{up}"><img src="{up}images/logo.svg" alt="" width="44" height="44"><span>Cyber Down Under</span></a>
  <nav aria-label="Main">
    <a href="{up}#attack">Attack map</a><a href="{up}#videos">Videos</a><a href="{up}articles/">Articles</a><a href="{up}#today">Stay safe</a><a href="{up}#about">About</a><a href="{up}#contact">Contact</a>
  </nav>
</header>
<main id="main">
{main}
</main>
<footer><div class="wrap"><img src="{up}images/logo.svg" alt="" width="36" height="36"> <span>Cyber Down Under. Technology, explained clearly.</span><nav aria-label="More"><a href="{up}articles/">All articles</a><a href="{up}#videos">Videos</a><a href="{up}#contact">Follow and contact</a></nav></div></footer>
<script src="{up}articles/articles.js"></script>
</body>
</html>
"""


def card(a, up, level="h3"):
    return f"""<a class="card art" href="{up}articles/{a['slug']}/"><span class="band {TOPICS[a['topic']]}"><img src="{up}images/icons/{a['icon']}.svg" alt="" width="84" height="84" loading="lazy"></span><span class="body"><span class="meta">{a['nice']}, {a['mins']} min read</span><{level}>{esc(a['title'])}</{level}><span class="sum">{esc(a['description'])}</span></span></a>"""


def article(a, others):
    toc = ""
    if len(a["toc"]) > 3:
        toc = '<details class="toc"><summary>In this article</summary><ol>' + "".join(f'<li><a href="#{i}">{esc(plain(t))}</a></li>' for i, t in a["toc"]) + "</ol></details>"
    first = f' First published on <a href="{esc(a["first_published"])}">blog.ranilfernando.com</a>.' if a.get("first_published") else ""
    main = f"""<article>
<header class="arthead {TOPICS[a['topic']]}"><div class="wrap arthead-in"><div><p class="meta"><a href="../">Articles</a> / {a['topic']}</p>
<h1>{esc(a['title'])}</h1><p class="lede">{esc(a['description'])}</p>
<p class="by">By {AUTHOR}, <time datetime="{a['date']}">{a['nice']}</time>. {a['mins']} min read.</p></div>
<img src="../../images/icons/{a['icon']}.svg" alt="" width="170" height="170"></div></header>
<div class="wrap prose">
{toc}
{a['html']}
<p class="note">For education only. Always get permission before you test any system. The views are my own.{first}</p>
</div></article>
<section class="more"><div class="wrap"><h2 class="sub">Read next</h2><div class="grid">{''.join(card(o, '../../') for o in others)}</div></div></section>"""
    extra = f'<meta property="article:published_time" content="{a["date"]}">\n<meta name="author" content="{AUTHOR}">\n'
    return page(a["title"], a["description"], f"articles/{a['slug']}/", "../../", main, "article", extra)


def main():
    arts = sorted((load(p) for p in (ROOT / "articles/source").glob("*.md")), key=lambda a: a["day"], reverse=True)
    for a in arts:
        near = [o for o in arts if o is not a and o["topic"] == a["topic"]] + [o for o in arts if o["topic"] != a["topic"]]
        out = ROOT / "articles" / a["slug"]
        out.mkdir(exist_ok=True)
        (out / "index.html").write_text(article(a, near[:3]), encoding="utf-8", newline="\n")
    key = lambda t: re.sub(r"\W+", "-", t.lower())
    groups = [(t, [a for a in arts if a["topic"] == t]) for t in TOPICS]
    groups = [g for g in groups if g[1]]
    jump = '<nav class="jump" aria-label="Topics">' + "".join(f'<a class="chip" href="#{key(t)}">{t}</a>' for t, _ in groups) + "</nav>"
    lists = "".join(f'<section id="{key(t)}" class="group"><h2 class="sub">{t}</h2><div class="grid">{"".join(card(a, "../") for a in g)}</div></section>' for t, g in groups)
    if len(arts) < 7:  # a short list reads better without topic headings
        jump, lists = "", '<div class="grid pair">' + "".join(card(a, "../", "h2") for a in arts) + "</div>"
    desc = "Practical guides on AI automation, security design and cybersecurity careers."
    idx = f"""<header class="arthead violet"><div class="wrap"><h1>Articles</h1><p class="lede">{desc}</p>{jump}</div></header>
<div class="wrap groups">{lists}<p class="note">Written by {AUTHOR}. The views are my own.</p></div>"""
    (ROOT / "articles/index.html").write_text(page("Articles", desc, "articles/", "../", idx), encoding="utf-8", newline="\n")
    home = ROOT / "index.html"
    t = home.read_text(encoding="utf-8")
    new = re.sub(r"(<!-- latest articles -->).*?(<!-- end -->)", lambda m: m[1] + "".join(card(a, "") for a in arts[:3]) + m[2], t, flags=re.S)
    home.write_text(new, encoding="utf-8", newline="\n")
    urls = "".join(f"<url><loc>{SITE}{u}</loc></url>\n" for u in ["", "articles/"] + [f"articles/{a['slug']}/" for a in arts])
    (ROOT / "sitemap.xml").write_text(f'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n{urls}</urlset>\n', encoding="utf-8", newline="\n")
    print(f"Built {len(arts)} articles")


main()
