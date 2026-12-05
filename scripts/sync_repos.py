#!/usr/bin/env python3
"""Pull my public GitHub repos into public/assets/data/repos.json.

Repos already written up by hand in assets/js/data.js are skipped, as are forks, archived
repos, the profile repo, this site's repo and anything tagged with the topic `no-portfolio`.
The README is reduced to plain-text blocks (headings, paragraphs, lists, code, images);
the site renders them with textContent only, so nothing from a README can inject markup.
"""
import base64, json, os, re, sys, urllib.request
from datetime import datetime, timezone

USER = os.environ.get("GH_USER", "lThePhysicist")
SELF = os.environ.get("SITE_REPO", "mert-portfolio")
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "public", "assets", "data", "repos.json")
DATA_JS = os.path.join(ROOT, "public", "assets", "js", "data.js")
SKIP = {USER, SELF, "jarvis"}
MAX_BLOCKS, MAX_TEXT = 40, 1200


def api(path):
    req = urllib.request.Request("https://api.github.com" + path, headers={"Accept": "application/vnd.github+json", "User-Agent": "portfolio-sync"})
    tok = os.environ.get("GITHUB_TOKEN")
    if tok:
        req.add_header("Authorization", "Bearer " + tok)
    with urllib.request.urlopen(req, timeout=30) as r:
        return json.load(r)


def plain(s):
    s = re.sub(r"<[^>]+>", "", s)                          # html tags
    s = re.sub(r"!\[[^\]]*\]\([^)]*\)", "", s)               # inline images
    s = re.sub(r"\[([^\]]+)\]\([^)]*\)", r"\1", s)            # links -> text
    s = re.sub(r"[*_`]{1,3}([^*_`]+)[*_`]{1,3}", r"\1", s)   # emphasis / code
    s = re.sub(r":[a-z0-9_+-]+:", "", s)                     # :emoji:
    return re.sub(r"\s+", " ", s).strip()[:MAX_TEXT]


def img_url(src, repo, branch):
    src = src.strip().split(" ")[0]
    if src.startswith("https://"):
        return src
    if src.startswith("http"):
        return None
    return f"https://raw.githubusercontent.com/{USER}/{repo}/{branch}/{src.lstrip('./')}"


def readme_blocks(md, repo, branch):
    blocks, para, items, code = [], [], [], None
    flush = lambda: (para and blocks.append({"t": "p", "x": plain(" ".join(para))}), para.clear(),
                     items and blocks.append({"t": "li", "x": [plain(i) for i in items][:20]}), items.clear())
    title_seen = False
    for line in md.splitlines():
        if code is not None:
            if line.strip().startswith("```"):
                blocks.append({"t": "code", "x": "\n".join(code)[:MAX_TEXT]}); code = None
            else:
                code.append(line)
            continue
        s = line.strip()
        if s.startswith("```"):
            flush(); code = []; continue
        m = re.match(r"(#{1,4})\s+(.*)", s)
        if m:
            flush()
            if len(m.group(1)) == 1 and not title_seen:
                title_seen = True; continue           # the repo title is shown already
            txt = plain(m.group(2))
            if txt: blocks.append({"t": "h", "x": txt})
            continue
        for im in re.finditer(r'!\[([^\]]*)\]\(([^)]+)\)|<img[^>]*src="([^"]+)"', s):
            u = img_url(im.group(2) or im.group(3), repo, branch)
            if u and not re.search(r"shields\.io|badge", u):
                flush(); blocks.append({"t": "img", "x": u, "alt": plain(im.group(1) or "")})
        if re.match(r"[-*+]\s+|\d+\.\s+", s):
            if para: flush()
            items.append(re.sub(r"^([-*+]|\d+\.)\s+", "", s)); continue
        if not s or s.startswith("|") or s.startswith("---") or s.startswith("<"):
            flush(); continue
        if plain(s): para.append(s)
    flush()
    return [b for b in blocks if b.get("x")][:MAX_BLOCKS]


def main():
    known = set(re.findall(r'repo2?:\s*"([^"]+)"', open(DATA_JS, encoding="utf-8").read()))
    repos = api(f"/users/{USER}/repos?per_page=100&type=owner&sort=pushed")
    out = []
    for r in repos:
        name = r["name"]
        if r["fork"] or r["archived"] or r["private"] or name in SKIP or name in known or r["size"] == 0:
            continue
        if "no-portfolio" in (r.get("topics") or []):
            continue
        branch = r["default_branch"]
        try:
            md = base64.b64decode(api(f"/repos/{USER}/{name}/readme")["content"]).decode("utf-8", "replace")
        except Exception:
            md = ""
        blocks = readme_blocks(md, name, branch)
        cover = next((b["x"] for b in blocks if b["t"] == "img"), None)
        out.append({
            "name": name,
            "title": re.sub(r"[-_]+", " ", name),
            "description": (r.get("description") or "")[:300],
            "homepage": r["homepage"] if (r.get("homepage") or "").startswith("https://") else None,
            "language": r.get("language"),
            "topics": (r.get("topics") or [])[:8],
            "updated": r["pushed_at"],
            "cover": cover,
            "readme": [b for b in blocks if b.get("x") != cover] if cover else blocks,
        })
    data = {"repos": out}
    old = None
    if os.path.exists(OUT):
        old = json.load(open(OUT, encoding="utf-8")); old.pop("generated", None)
    if old == data:
        print("no change"); return
    data = {"generated": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"), **data}
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    json.dump(data, open(OUT, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(f"{len(out)} repo(s) written")


if __name__ == "__main__":
    sys.exit(main())
