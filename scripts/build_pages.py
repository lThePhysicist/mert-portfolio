#!/usr/bin/env python3
"""Write the static HTML pages from one shared header/footer, so every tab looks the same.
Run after editing a page body here: python3 scripts/build_pages.py"""
import hashlib, os, re

ROOT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "public")
SITE = "https://mert-portfolio.web.app/"

HEAD = """<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="author" content="Mert Konyar">
<meta name="theme-color" content="#0b0e11">
<link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Barlow+Semi+Condensed:wght@500;600&family=Barlow:wght@400;500&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/css/site.css">
<script src="assets/js/boot.js"></script>
<title>{title}</title>
<meta name="description" content="{desc}">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<meta property="og:image" content="{site}img/hw_pcg_iso.jpg">
<meta property="og:url" content="{site}{file}">
</head>
<body data-page="{page}">
"""

TABS = [("index.html", "nav.about", "About"), ("work.html", "nav.work", "Work"), ("portfolio.html", "nav.portfolio", "Portfolio"),
        ("experience.html", "nav.experience", "Experience"), ("contact.html", "nav.contact", "Contact")]


def top(current):
    links = "\n".join(f'    <a href="{f}"{" aria-current=\"page\"" if f == current else ""} data-i18n="{k}">{d}</a>' for f, k, d in TABS)
    return f"""<canvas id="bg" aria-hidden="true"></canvas>
<header class="top"><div class="wrap">
  <a class="brand" href="index.html"><i></i>MERT KONYAR</a>
  <button class="menu-btn" type="button" aria-expanded="false" aria-controls="nav">Menu</button>
  <nav class="nav" id="nav">
{links}
    <button class="lang-btn" type="button" data-i18n="lang.switch">Türkçe</button>
  </nav>
</div></header>
"""


FOOT = """<footer><div class="wrap"><span>© <span id="year">2026</span> Mert Konyar</span><span data-i18n="footer.built"></span></div></footer>
<script src="assets/js/i18n.js"></script>
<script src="assets/js/data.js"></script>
<script src="assets/js/main.js"></script>
<script src="assets/js/bg.js"></script>
{extra}
{module}</body>
</html>
"""

INTRO = """<div class="intro" aria-hidden="true">
  <svg viewBox="0 0 520 150">
    <path class="tr" d="M10 75 H120 L140 55 H200"/>
    <path class="tr b" d="M10 100 H90 L115 125 H200"/>
    <path class="tr c" d="M510 75 H400 L380 95 H320"/>
    <rect class="chip" x="200" y="40" width="120" height="100"/>
    <circle class="pad" cx="200" cy="55" r="4"/><circle class="pad" cx="200" cy="125" r="4"/><circle class="pad" cx="320" cy="95" r="4"/>
    <text x="260" y="22" text-anchor="middle">MERT KONYAR</text>
    <text class="sub" x="260" y="96" text-anchor="middle">POWER-ON</text>
  </svg>
</div>
"""


def head(title, desc, label, h1, lead):
    return f"""<div class="page-head"><div class="wrap">
  <p class="label">{label}</p>
  <h1 data-i18n="{h1}"></h1>
  <p data-i18n="{lead}"></p>
</div></div>
"""


PAGES = {
 "index.html": dict(page="about", title="Mert Konyar — Embedded, FPGA &amp; Radar DSP",
   desc="Mert Konyar, electronics and communication engineering student. FPGA signal processing, Zephyr/nRF firmware, FMCW radar, PCB design.",
   pre=INTRO, body="""<main>
<section class="home">
  <div class="wrap home-grid">
   <div>
    <p class="kicker" data-i18n="hero.kicker"></p>
    <h1>Mert <span>Konyar</span></h1>
    <p class="lead" data-i18n="hero.lead"></p>
    <p class="status" data-i18n="hero.status"></p>
    <div class="btns">
      <a class="btn solid" href="work.html" data-i18n="hero.cta.work"></a>
      <a class="btn cv-link" href="docs/CV_Mert_Konyar_EN.pdf" target="_blank" rel="noopener" data-i18n="hero.cta.cv"></a>
      <a class="btn" href="docs/Portfolio_Mert_Konyar.pdf" target="_blank" rel="noopener" data-i18n="hero.cta.portfolio"></a>
    </div>
   </div>
    <figure class="portrait frame"><img src="img/mert.jpg" alt="Mert Konyar" width="640" height="796"></figure>
  </div>
  <div class="wrap scope"><span class="tag">CH1 · PCG envelope</span><span class="tag r">AUTO</span><canvas id="scope"></canvas></div>
</section>
<section class="about tight" id="about">
  <div class="wrap cols">
    <div><p class="label">01</p><h2 data-i18n="about.title"></h2></div>
    <div class="prose reveal"><p data-i18n="about.p1"></p><p data-i18n="about.p2"></p></div>
    <dl class="facts reveal">
      <div><dt data-i18n="about.facts.edu"></dt><dd data-i18n="about.facts.edu.v"></dd></div>
      <div><dt data-i18n="about.facts.abroad"></dt><dd data-i18n="about.facts.abroad.v"></dd></div>
      <div><dt data-i18n="about.facts.focus"></dt><dd data-i18n="about.facts.focus.v"></dd></div>
      <div><dt data-i18n="about.facts.lang"></dt><dd data-i18n="about.facts.lang.v"></dd></div>
    </dl>
  </div>
</section>
</main>
"""),
 "work.html": dict(page="work", title="Work — Mert Konyar", desc="Selected embedded, FPGA and radar projects by Mert Konyar.",
   body=head("", "", "02", "work.title", "work.sub") + """<main class="page-body"><div class="wrap">
  <div id="work-list"></div>
  <h2 class="sub-head" data-i18n="work.other"></h2>
  <div class="smalls" id="small-list"></div>
</div></main>
"""),
 "portfolio.html": dict(page="portfolio", title="Portfolio — Mert Konyar",
   desc="Case studies: FPGA heart-murmur analyzer, 77 GHz FMCW radar, nRF5340 wearable, ESP32-S3 watch, Polaris voice assistant.",
   body="""<main>
<div class="page-head"><div class="wrap">
  <p class="label">03</p>
  <h1 data-i18n="pf.title"></h1>
  <p data-i18n="pf.lead"></p>
  <p class="btns"><a class="btn solid" href="docs/Portfolio_Mert_Konyar.pdf" target="_blank" rel="noopener" data-i18n="pf.pdf"></a></p>
</div></div>
<div class="wrap pf-grid">
  <nav class="toc" aria-label="Contents"><p class="label" data-i18n="pf.toc"></p><ol id="toc"></ol></nav>
  <div id="cases"></div>
</div>
<section id="boards">
  <div class="wrap">
    <div class="sec-head"><div><p class="label">PCB</p><h2 data-i18n="pf.boards"></h2></div><p data-i18n="pf.boards.sub"></p></div>
    <div class="boards" id="board-list"></div>
  </div>
</section>
</main>
""", module='<script type="module" src="assets/js/viewer.js"></script>\n'),
 "experience.html": dict(page="experience", title="Experience — Mert Konyar", desc="Research, internships and skills of Mert Konyar.",
   body=head("", "", "04", "exp.title", "exp.sub") + """<main class="page-body"><div class="wrap">
  <ol class="timeline" id="exp-list"></ol>
  <dl class="skills" id="skills"></dl>
</div></main>
"""),
 "contact.html": dict(page="contact", title="Contact — Mert Konyar", desc="Contact Mert Konyar.",
   body=head("", "", "05", "contact.title", "contact.lead") + """<main class="page-body"><div class="wrap">
  <a class="big contact-mail" href="mailto:mertkonyarmuzik@gmail.com">mertkonyarmuzik@gmail.com</a>
  <div class="row contact-row">
    <a href="https://www.linkedin.com/in/mert-konyar-80b727253/" target="_blank" rel="noopener">LinkedIn ↗</a>
    <a href="https://github.com/lThePhysicist" target="_blank" rel="noopener">GitHub ↗</a>
    <a class="cv-link" href="docs/CV_Mert_Konyar_EN.pdf" target="_blank" rel="noopener">CV (PDF) ↗</a>
    <a href="docs/Portfolio_Mert_Konyar.pdf" target="_blank" rel="noopener">Portfolio (PDF) ↗</a>
  </div>
</div></main>
"""),
 "404.html": dict(page="404", title="404 — Mert Konyar", desc="Page not found.",
   body="""<main><div class="page-head"><div class="wrap">
  <p class="label">ERR 404 · NO CARRIER</p>
  <h1 data-i18n="e404.title">Signal lost</h1>
  <p data-i18n="e404.text">This page doesn't exist. The rest of the site is still on air.</p>
  <p class="btns"><a class="btn solid" href="index.html" data-i18n="e404.home">← Home</a></p>
</div></div></main>
"""),
}

def bust(html):
    # append ?v=<content hash> to local css/js so browsers never keep a stale copy
    def rep(m):
        path = os.path.join(ROOT, m.group(2))
        if not os.path.exists(path):
            return m.group(0)
        h = hashlib.sha1(open(path, "rb").read()).hexdigest()[:8]
        return f'{m.group(1)}{m.group(2)}?v={h}"'
    return re.sub(r'((?:href|src)=")(assets/[^"?]+\.(?:css|js))"', rep, html)


for f, p in PAGES.items():
    html = HEAD.format(title=p["title"], desc=p["desc"], site=SITE, file="" if f == "index.html" else f, page=p["page"])
    html += p.get("pre", "") + top(f) + "\n" + p["body"] + "\n" + FOOT.format(extra=p.get("extra", ""), module=p.get("module", ""))
    if f == "404.html":
        html = html.replace("<head>", '<head>\n<meta name="robots" content="noindex">', 1)
    open(os.path.join(ROOT, f), "w", encoding="utf-8").write(bust(html))
print("pages:", ", ".join(PAGES))
