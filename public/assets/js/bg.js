/* Background: faint routed traces with current pulses; hero oscilloscope strip.
   Both pause when the tab is hidden and respect prefers-reduced-motion. */
"use strict";
(function () {
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const C = "0,170,255";

  /* ---- full-page traces ---- */
  const bg = document.getElementById("bg");
  if (bg) {
    const g = bg.getContext("2d");
    let traces = [], pulses = [], w = 0, h = 0, dpr = 1;
    const build = () => {
      dpr = Math.min(devicePixelRatio || 1, 2);
      w = innerWidth; h = innerHeight;
      bg.width = w * dpr; bg.height = h * dpr; g.setTransform(dpr, 0, 0, dpr, 0, 0);
      traces = [];
      const n = Math.round(h / 70);
      for (let i = 0; i < n; i++) {
        let x = Math.random() < .5 ? -10 : w + 10, y = (i + .5) * h / n, dir = x < 0 ? 1 : -1;
        const pts = [[x, y]], len = w * (.25 + Math.random() * .35);
        while (Math.abs(pts[pts.length - 1][0] - pts[0][0]) < len) {
          x += dir * (60 + Math.random() * 160); pts.push([x, y]);
          if (Math.random() < .6) { const d = (Math.random() < .5 ? -1 : 1) * 24; x += dir * 24; y += d; pts.push([x, y]); }
        }
        let L = 0; const seg = [];
        for (let k = 1; k < pts.length; k++) { const l = Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1]); seg.push(l); L += l; }
        traces.push({ pts, seg, L });
      }
      pulses = traces.map((t, i) => ({ t, s: Math.random() * t.L, v: 40 + Math.random() * 70, amber: i % 6 === 3 }));
    };
    const at = (t, s) => {
      for (let k = 0; k < t.seg.length; k++) {
        if (s <= t.seg[k]) { const a = t.pts[k], b = t.pts[k + 1], f = s / t.seg[k]; return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]; }
        s -= t.seg[k];
      }
      return t.pts[t.pts.length - 1];
    };
    let last = performance.now();
    const draw = (now) => {
      const dt = Math.min(.05, (now - last) / 1000); last = now;
      g.clearRect(0, 0, w, h);
      g.lineWidth = 1; g.strokeStyle = "rgba(140,175,200,.07)";
      for (const t of traces) {
        g.beginPath(); t.pts.forEach(([x, y], k) => k ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke();
        const [ex, ey] = t.pts[t.pts.length - 1];
        g.beginPath(); g.arc(ex, ey, 2.5, 0, 7); g.stroke();
      }
      for (const p of pulses) {
        p.s += p.v * dt; if (p.s > p.t.L + 60) p.s = -Math.random() * 400;
        if (p.s < 0) continue;
        const col = p.amber ? "240,168,48" : C;
        for (let k = 0; k < 10; k++) {
          const [x, y] = at(p.t, Math.max(0, p.s - k * 4));
          g.fillStyle = `rgba(${col},${(.45 * (1 - k / 10)).toFixed(3)})`;
          g.fillRect(x - 1, y - 1, 2, 2);
        }
      }
      if (!still) requestAnimationFrame(draw);
    };
    build(); addEventListener("resize", () => { clearTimeout(build.t); build.t = setTimeout(build, 150); });
    requestAnimationFrame(draw);
  }

  /* ---- hero scope: a synthetic heart-sound envelope scrolling by ---- */
  const sc = document.getElementById("scope");
  if (sc) {
    const g = sc.getContext("2d");
    let ph = 0;
    const env = (x) => {           // S1 + S2 bumps, period 1
      const p = x - Math.floor(x);
      return Math.exp(-(((p - .1) / .035) ** 2)) + .6 * Math.exp(-(((p - .42) / .03) ** 2));
    };
    const draw = () => {
      const w = sc.clientWidth, h = sc.clientHeight, dpr = Math.min(devicePixelRatio || 1, 2);
      if (sc.width !== w * dpr) { sc.width = w * dpr; sc.height = h * dpr; }
      g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, w, h);
      g.strokeStyle = "rgba(140,175,200,.08)";
      for (let x = 0; x < w; x += 40) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
      g.beginPath(); g.strokeStyle = `rgba(${C},.85)`; g.lineWidth = 1.2;
      for (let x = 0; x <= w; x += 2) {
        const u = (x + ph) / 260, n = Math.sin(u * 91) * Math.sin(u * 53) * .05;
        const y = h * .78 - (env(u) + n) * h * .55 * (.75 + .25 * Math.sin(u * 2.1 + 1));
        x ? g.lineTo(x, y) : g.moveTo(x, y);
      }
      g.stroke();
      ph += 1.4;
      if (!still) requestAnimationFrame(draw);
    };
    requestAnimationFrame(draw);
  }
})();
