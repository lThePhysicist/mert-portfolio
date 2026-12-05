/* Rendering + interactions for index.html and portfolio.html.
   Everything is built with DOM APIs (textContent), never innerHTML with data. */
"use strict";

function el(tag, attrs = {}, ...kids) {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v == null) continue;
    if (k === "class") n.className = v;
    else if (k === "text") n.textContent = v;
    else n.setAttribute(k, v);
  }
  for (const k of kids.flat()) if (k != null) n.append(k instanceof Node ? k : document.createTextNode(k));
  return n;
}

const chips = (list) => el("ul", { class: "chips" }, list.map(s => el("li", { text: s })));

/* Repos synced from GitHub by scripts/sync_repos.py (assets/data/repos.json). */
let SYNCED = [];
const safeUrl = (u, hosts) => {
  try { const x = new URL(u); return x.protocol === "https:" && hosts.includes(x.hostname) ? x.href : null; } catch (_) { return null; }
};
const IMG_HOSTS = ["raw.githubusercontent.com", "github.com", "user-images.githubusercontent.com"];

const kpiList = (kpis, cls) => el("dl", { class: cls }, kpis.map(([n, d]) => el("div", {}, el("dt", { text: n }), el("dd", { text: t(d) }))));
const ghLink = (repo, text) => el("a", { href: GH + repo, target: "_blank", rel: "noopener", text });
const badge = (p) => p.status ? el("span", { class: "badge", text: t(p.status) }) : null;
const viewer = (src) => el("div", { class: "viewer", "data-src": src },
  el("div", { class: "load" }, t("viewer.load"), el("i")), el("span", { class: "hint", text: t("viewer.hint") }));

/* ---------- home page ---------- */
function renderWork() {
  const host = document.getElementById("work-list");
  if (!host) return;
  host.replaceChildren(...PROJECTS.filter(p => p.featured).map((p, i) =>
    el("article", { class: "work reveal" + (i % 2 ? " flip" : "") },
      el("a", { class: "work-media frame", href: `portfolio.html#${p.id}`, "aria-label": t(p.title) },
        el("img", { src: p.cover, alt: t(p.title), loading: "lazy" })),
      el("div", { class: "work-text" },
        el("p", { class: "idx", text: String(i + 1).padStart(2, "0") }),
        el("h3", {}, t(p.title), badge(p)),
        el("p", { text: t(p.tagline) }),
        kpiList(p.kpis.slice(0, 3), "kpis"),
        chips(p.stack),
        el("p", { class: "links" },
          el("a", { href: `portfolio.html#${p.id}`, text: t("work.more") + " →" }),
          p.repo ? ghLink(p.repo, t("work.code") + " ↗") : null)))));
  renderSmalls();
}

function smallCard(p) {
  const internal = !!p.anchor;
  return el("a", internal ? { class: "small internal reveal", href: p.anchor }
                          : { class: "small reveal", href: p.url || GH + p.repo, target: "_blank", rel: "noopener" },
    el("h4", { text: p.title }),
    el("p", { class: "stack", text: p.stack }),
    el("p", { text: typeof p.text === "object" ? t(p.text) : p.text }));
}

function renderSmalls() {
  const small = document.getElementById("small-list");
  if (!small) return;
  const synced = SYNCED.map(r => ({ title: r.title, anchor: "portfolio.html#gh-" + r.name,
    stack: [r.language, ...(r.topics || []).slice(0, 2)].filter(Boolean).join(" · "), text: r.description || "" }));
  small.replaceChildren(...SMALL_PROJECTS.map(smallCard), ...synced.map(smallCard));
}

function renderExperience() {
  const host = document.getElementById("exp-list");
  if (!host) return;
  host.replaceChildren(...EXPERIENCE.map(e =>
    el("li", { class: "reveal" },
      el("p", { class: "when", text: t(e.when) }),
      el("div", {},
        el("h3", { text: t(e.role) }),
        el("p", { class: "org", text: e.org }),
        t(e.points).length ? el("ul", {}, t(e.points).map(s => el("li", { text: s }))) : null))));
  const sk = document.getElementById("skills");
  if (sk) sk.replaceChildren(...SKILLS.map(([k, v]) => el("div", {}, el("dt", { text: t(k) }), el("dd", { text: v }))));
}

/* ---------- portfolio page ---------- */
const figGrid = (figs) => figs.length ? el("div", { class: "figs n" + Math.min(figs.length, 3) },
  figs.map(([src, cap]) => el("figure", {},
    el("a", { href: src, target: "_blank", rel: "noopener" }, el("img", { src, alt: t(cap), loading: "lazy" })),
    el("figcaption", { text: t(cap) })))) : null;

function caseSection(p, i) {
  return el("section", { class: "case", id: p.id },
    el("header", {},
      el("p", { class: "idx", text: String(i + 1).padStart(2, "0") }),
      el("h2", {}, t(p.title), badge(p)),
      el("p", { class: "lead", text: t(p.tagline) }),
      el("p", { class: "links" },
        p.repo ? ghLink(p.repo, "github.com/lThePhysicist/" + p.repo + " ↗") : null,
        p.repo2 ? ghLink(p.repo2, p.repo2 + " ↗") : null)),
    kpiList(p.kpis, "kpis wide"),
    el("figure", { class: "hero-fig" }, el("img", { src: p.cover, alt: t(p.title), loading: "lazy" })),
    el("div", { class: "case-body" },
      el("div", { class: "prose" }, el("h3", { text: t("pf.built") }), t(p.body).map(s => el("p", { text: s }))),
      el("aside", {}, el("h3", { text: t("pf.stack") }), chips(p.stack))),
    p.model ? el("div", {}, el("p", { class: "block-title", text: t("pf.model") }), viewer(p.model.src),
      el("p", { class: "viewer-cap", text: t(p.model.caption) })) : null,
    p.demo ? el("div", {}, el("p", { class: "block-title", text: t("pf.demo") }),
      el("iframe", { class: "demo", src: p.demo.src + "?lang=" + currentLang, title: t(p.title), loading: "lazy", sandbox: "allow-scripts allow-same-origin" }),
      el("p", { class: "viewer-cap", text: t(p.demo.caption) })) : null,
    figGrid(p.figures || []));
}

/* README blocks were reduced to plain text by the sync script; only text nodes are created here. */
function syncedSection(r, i) {
  const blocks = (r.readme || []).map(b => {
    if (b.t === "h") return el("h3", { text: b.x });
    if (b.t === "p") return el("p", { text: b.x });
    if (b.t === "li") return el("ul", {}, (b.x || []).map(s => el("li", { text: s })));
    if (b.t === "code") return el("pre", {}, el("code", { text: b.x }));
    if (b.t === "img") { const src = safeUrl(b.x, IMG_HOSTS); return src ? el("img", { src, alt: b.alt || "", loading: "lazy", crossorigin: "anonymous" }) : null; }
    return null;
  });
  const cover = r.cover && safeUrl(r.cover, IMG_HOSTS);
  const home = r.homepage && safeUrl(r.homepage, [new URL(r.homepage).hostname]);
  return el("section", { class: "case", id: "gh-" + r.name },
    el("header", {},
      el("p", { class: "idx", text: String(i + 1).padStart(2, "0") }),
      el("h2", { text: r.title }),
      r.description ? el("p", { class: "lead", text: r.description }) : null,
      el("p", { class: "meta" },
        r.language ? el("span", { text: t("pf.lang") + ": " + r.language }) : null,
        r.updated ? el("span", { text: t("pf.updated") + ": " + r.updated.slice(0, 10) }) : null),
      el("p", { class: "links" }, ghLink(r.name, "github.com/lThePhysicist/" + r.name + " ↗"),
        home ? el("a", { href: home, target: "_blank", rel: "noopener", text: "Demo ↗" }) : null)),
    cover ? el("figure", { class: "hero-fig" }, el("img", { src: cover, alt: r.title, loading: "lazy", crossorigin: "anonymous" })) : null,
    (r.topics || []).length ? chips(r.topics) : null,
    el("div", { class: "md" }, blocks));
}

function renderPortfolio() {
  const host = document.getElementById("cases");
  if (!host) return;
  const n = PROJECTS.length;
  const toc = document.getElementById("toc");
  if (toc) toc.replaceChildren(
    ...PROJECTS.map((p, i) => el("li", {}, el("a", { href: "#" + p.id, text: `${String(i + 1).padStart(2, "0")}  ${t(p.title)}` }))),
    el("li", {}, el("a", { href: "#boards", text: "PCB  " + t("pf.boards") })),
    ...SYNCED.map((r, i) => el("li", {}, el("a", { href: "#gh-" + r.name, text: `${String(n + i + 1).padStart(2, "0")}  ${r.title}` }))));
  host.replaceChildren(...PROJECTS.map(caseSection), ...SYNCED.map((r, i) => syncedSection(r, n + i)));

  const boards = document.getElementById("board-list");
  if (boards) boards.replaceChildren(...BOARDS.map(b => el("article", { class: "reveal" },
    el("h3", { text: b.title }), viewer(b.model), figGrid(b.figs),
    el("p", { class: "links" }, ghLink(b.repo, t("work.code") + " ↗")))));
  renderSmalls();
}

function initToc() {
  const links = [...document.querySelectorAll("#toc a")];
  if (!links.length || !("IntersectionObserver" in window)) return;
  initToc.obs && initToc.obs.disconnect();
  initToc.obs = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    links.forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id));
  }), { rootMargin: "-40% 0px -55% 0px" });
  links.forEach(a => { const s = document.getElementById(a.getAttribute("href").slice(1)); if (s) initToc.obs.observe(s); });
}

/* ---------- dark mask for figures with white backgrounds ----------
   Plots and drawings exported on white are re-mapped in the browser: grey pixels have their
   lightness flipped onto the site's palette, coloured pixels are kept. The files themselves
   are untouched. Animated GIFs are decoded frame by frame where ImageDecoder exists. */
const BG = [17, 22, 27], FG = [216, 224, 230];
function remap(data) {
  for (let i = 0; i < data.length; i += 4) {
    const r = data[i], g = data[i + 1], b = data[i + 2];
    const mx = Math.max(r, g, b), sat = mx - Math.min(r, g, b);
    const w = Math.max(0, 1 - sat / 70);                 // 1 = grey, 0 = coloured
    if (!w) continue;
    const L = (0.299 * r + 0.587 * g + 0.114 * b) / 255, k = 1 - L;
    for (let c = 0; c < 3; c++) data[i + c] = data[i + c] * (1 - w) + (BG[c] + (FG[c] - BG[c]) * k) * w;
  }
}
function whiteShare(img) {
  const c = document.createElement("canvas"); c.width = c.height = 48;
  const g = c.getContext("2d", { willReadFrequently: true });
  g.drawImage(img, 0, 0, 48, 48);
  const d = g.getImageData(0, 0, 48, 48).data; let n = 0;
  for (let i = 0; i < d.length; i += 4) if (Math.min(d[i], d[i + 1], d[i + 2]) > 225) n++;
  return n / (48 * 48);
}
async function darkGif(img) {
  const res = await fetch(img.src); const dec = new ImageDecoder({ data: res.body, type: "image/gif" });
  await dec.tracks.ready; const n = dec.tracks.selectedTrack.frameCount;
  const first = (await dec.decode({ frameIndex: 0 })).image;
  const cv = document.createElement("canvas"); cv.width = first.displayWidth; cv.height = first.displayHeight;
  cv.className = img.className; cv.setAttribute("role", "img"); cv.setAttribute("aria-label", img.alt);
  const g = cv.getContext("2d", { willReadFrequently: true });
  const frames = [];
  for (let i = 0; i < n; i++) {
    const f = i ? (await dec.decode({ frameIndex: i })).image : first;
    g.drawImage(f, 0, 0); const d = g.getImageData(0, 0, cv.width, cv.height); remap(d.data);
    frames.push([d, (f.duration || 100000) / 1000]); f.close();
  }
  img.replaceWith(cv);
  let k = 0; const step = () => { if (!cv.isConnected) return; g.putImageData(frames[k][0], 0, 0); setTimeout(step, frames[k][1]); k = (k + 1) % frames.length; };
  step();
}
const darkCache = new Map();
function darken(img) {
  if (img.dataset.dark || img.closest(".portrait")) return;
  img.dataset.dark = "1";
  if (darkCache.has(img.src)) { const v = darkCache.get(img.src); if (v) img.src = v; return; }
  const run = () => {
    try {
      const src = img.src;
      if (whiteShare(img) < 0.25) { darkCache.set(src, null); return; }
      if (/\.gif($|\?)/i.test(img.src) && "ImageDecoder" in window) { darkGif(img).catch(() => {}); return; }
      const W = Math.min(img.naturalWidth, 1800), H = Math.round(img.naturalHeight * W / img.naturalWidth);
      const c = document.createElement("canvas"); c.width = W; c.height = H;
      const g = c.getContext("2d", { willReadFrequently: true }); g.drawImage(img, 0, 0, W, H);
      const d = g.getImageData(0, 0, W, H); remap(d.data); g.putImageData(d, 0, 0);
      img.src = c.toDataURL("image/jpeg", .9); darkCache.set(src, img.src);
    } catch (_) { img.classList.add("dim"); }       // cross-origin without CORS: just dim it
  };
  if (!img.src.startsWith(location.origin)) img.crossOrigin = "anonymous";
  img.complete && img.naturalWidth ? run() : img.addEventListener("load", run, { once: true });
}
const darkenAll = () => document.querySelectorAll("main img").forEach(darken);

/* ---------- shared UI ---------- */
function initNav() {
  const btn = document.querySelector(".menu-btn");
  const nav = document.querySelector(".nav");
  if (btn && nav) {
    btn.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", open);
    });
    nav.addEventListener("click", e => { if (e.target.closest("a")) { nav.classList.remove("open"); btn.setAttribute("aria-expanded", false); } });
  }
  document.querySelectorAll(".lang-btn").forEach(b => b.addEventListener("click", toggleLang));
}

let observer;
function initReveal() {
  if (!("IntersectionObserver" in window)) { document.querySelectorAll(".reveal").forEach(n => n.classList.add("in")); return; }
  observer = observer || new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); observer.unobserve(e.target); }
  }), { rootMargin: "0px 0px -8% 0px" });
  document.querySelectorAll(".reveal:not(.in)").forEach(n => observer.observe(n));
}

function renderAll() {
  renderWork(); renderExperience(); renderPortfolio();
  document.querySelectorAll(".cv-link").forEach(a => { a.href = currentLang === "tr" ? "docs/CV_Mert_Konyar_TR.pdf" : "docs/CV_Mert_Konyar_EN.pdf"; });
  const y = document.getElementById("year"); if (y) y.textContent = new Date().getFullYear();
  initReveal(); initToc(); darkenAll();
  document.querySelectorAll("iframe.demo").forEach(f => f.contentWindow && f.contentWindow.postMessage({ lang: currentLang }, "*"));
  document.dispatchEvent(new Event("rendered"));
  if (location.hash && !renderAll.scrolled) {        // content is rendered late: honour #anchors
    renderAll.scrolled = true;
    const target = document.getElementById(location.hash.slice(1));
    if (target) {
      requestAnimationFrame(() => target.scrollIntoView());
      // images above the anchor change the layout while loading: re-align once everything is in
      window.addEventListener("load", () => target.scrollIntoView(), { once: true });
    }
  }
}

document.addEventListener("langchange", renderAll);
document.addEventListener("DOMContentLoaded", () => { initNav(); applyI18n(); });

fetch("assets/data/repos.json", { cache: "no-cache" })
  .then(r => r.ok ? r.json() : null)
  .then(d => { if (d && Array.isArray(d.repos)) { SYNCED = d.repos.filter(r => r && /^[\w.-]+$/.test(r.name)); renderAll(); } })
  .catch(() => {});
