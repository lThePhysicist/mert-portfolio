/* Lab page: small browser versions of my projects. Each sim only runs while its tab is open.
   Strings live in the same I18N table as the rest of the site. */
"use strict";

Object.assign(I18N.en, {
  "sim.radar": "77 GHz radar", "sim.pcg": "Heart-murmur detector", "sim.noise": "Noise monitor", "sim.ir": "IR remote", "sim.watch": "RF watch",
  "radar.h": "FMCW range–Doppler", "radar.p": "Two targets in front of a 77 GHz radar. The beat signal of 64 chirps is windowed, run through a 2-D FFT, optionally MTI-filtered, and a 2-D CA-CFAR picks the detections.",
  "radar.r1": "Target A range", "radar.v1": "Target A velocity", "radar.r2": "Target B range", "radar.v2": "Target B velocity",
  "radar.noise": "Noise", "radar.cfar": "CFAR threshold", "radar.mti": "MTI (remove static clutter)", "radar.move": "Targets move", "radar.wall": "Static wall at 4 m",
  "radar.det": "detections", "radar.axes": "velocity (m/s) →   ↑ range (m)",
  "pcg.h": "PCG murmur classifier", "pcg.p": "A synthetic heart sound goes through the same chain as the FPGA: band-pass, Shannon-energy envelope, S1/S2 peak picking, and the murmur-band energy ratio in systole.",
  "pcg.hr": "Heart rate", "pcg.mur": "Murmur intensity", "pcg.noise": "Background noise", "pcg.raw": "PCG (band-passed)", "pcg.env": "Envelope + S1/S2",
  "pcg.band": "Murmur band 150–400 Hz", "pcg.ratio": "systolic/diastolic band energy", "pcg.bpm": "estimated rate", "pcg.dec": "decision",
  "pcg.normal": "NORMAL", "pcg.murmur": "MURMUR", "pcg.low": "LOW CONFIDENCE",
  "noise.h": "MSP430 noise monitor", "noise.p": "The firmware samples the microphone at 1 kHz, takes the mean square of 256 samples and runs an alarm state machine with a cool-down. Make some noise in the virtual room.",
  "noise.room": "Room level", "noise.talk": "Talk", "noise.clap": "Clap", "noise.drill": "Drill", "noise.buzzer": "Buzzer", "noise.state": "state",
  "noise.quiet": "QUIET", "noise.mid": "MEDIUM", "noise.high": "HIGH", "noise.cool": "COOL-DOWN",
  "ir.h": "ATtiny45 NEC remote", "ir.p": "Press a key: the ATtiny wakes on a pin change, sends one NEC frame on a 38 kHz carrier from its hardware timer and goes back to power-down sleep.",
  "ir.frame": "NEC frame", "ir.zoom": "38 kHz carrier inside one 562 µs burst", "ir.state": "MCU", "ir.sleep": "power-down sleep · ~0.2 µA", "ir.tx": "transmitting · ~6 mA",
  "watch.h": "ESP32-S3 RF watch", "watch.p": "The watch firmware's screens and button model. Generate signals on the right, use the buttons or arrow keys on the watch."
});
Object.assign(I18N.tr, {
  "sim.radar": "77 GHz radar", "sim.pcg": "Üfürüm dedektörü", "sim.noise": "Gürültü monitörü", "sim.ir": "IR kumanda", "sim.watch": "RF saat",
  "radar.h": "FMCW menzil–Doppler", "radar.p": "77 GHz radarın önünde iki hedef. 64 çirpin vuru sinyali pencereleniyor, 2-B FFT'den geçiyor, istenirse MTI ile süzülüyor ve 2-B CA-CFAR tespitleri seçiyor.",
  "radar.r1": "A hedefi menzil", "radar.v1": "A hedefi hız", "radar.r2": "B hedefi menzil", "radar.v2": "B hedefi hız",
  "radar.noise": "Gürültü", "radar.cfar": "CFAR eşiği", "radar.mti": "MTI (sabit yansımaları sil)", "radar.move": "Hedefler hareket etsin", "radar.wall": "4 m'de sabit duvar",
  "radar.det": "tespit", "radar.axes": "hız (m/s) →   ↑ menzil (m)",
  "pcg.h": "PCG üfürüm sınıflandırıcı", "pcg.p": "Sentetik bir kalp sesi FPGA'daki zincirin aynısından geçiyor: bant geçiren süzgeç, Shannon enerji zarfı, S1/S2 tepe seçimi ve sistoldeki üfürüm bandı enerji oranı.",
  "pcg.hr": "Kalp hızı", "pcg.mur": "Üfürüm şiddeti", "pcg.noise": "Arka plan gürültüsü", "pcg.raw": "PCG (bant geçiren)", "pcg.env": "Zarf + S1/S2",
  "pcg.band": "Üfürüm bandı 150–400 Hz", "pcg.ratio": "sistol/diyastol bant enerjisi", "pcg.bpm": "tahmini hız", "pcg.dec": "karar",
  "pcg.normal": "NORMAL", "pcg.murmur": "ÜFÜRÜM", "pcg.low": "DÜŞÜK GÜVEN",
  "noise.h": "MSP430 gürültü monitörü", "noise.p": "Yazılım mikrofonu 1 kHz'de örnekliyor, 256 örneğin ortalama karesini alıyor ve soğuma süreli bir alarm durum makinesi çalıştırıyor. Sanal odada biraz gürültü yap.",
  "noise.room": "Oda seviyesi", "noise.talk": "Konuş", "noise.clap": "Alkış", "noise.drill": "Matkap", "noise.buzzer": "Buzzer", "noise.state": "durum",
  "noise.quiet": "SESSİZ", "noise.mid": "ORTA", "noise.high": "YÜKSEK", "noise.cool": "SOĞUMA",
  "ir.h": "ATtiny45 NEC kumanda", "ir.p": "Bir tuşa bas: ATtiny pin kesmesiyle uyanıyor, donanım zamanlayıcısının 38 kHz taşıyıcısıyla tek bir NEC çerçevesi gönderiyor ve derin uykuya dönüyor.",
  "ir.frame": "NEC çerçevesi", "ir.zoom": "Tek bir 562 µs darbenin içindeki 38 kHz taşıyıcı", "ir.state": "MCU", "ir.sleep": "derin uyku · ~0.2 µA", "ir.tx": "gönderiyor · ~6 mA",
  "watch.h": "ESP32-S3 RF saat", "watch.p": "Saat yazılımının ekranları ve buton modeli. Sağdan sinyal üret, saatteki butonları ya da ok tuşlarını kullan."
});

(function () {
  const host = document.getElementById("lab"), tabs = document.getElementById("lab-tabs");
  if (!host) return;
  const h = (tag, attrs = {}, ...kids) => el(tag, attrs, ...kids);
  const C = { acc: "0,170,255", amb: "240,168,48", grid: "rgba(140,175,200,.10)", text: "#94a1ab" };

  /* ---------- tiny helpers ---------- */
  function slider(key, min, max, step, val, fmt, on) {
    const out = h("output"), inp = h("input", { type: "range", min, max, step, value: val });
    const upd = () => { out.textContent = fmt(+inp.value); on(+inp.value); };
    inp.addEventListener("input", upd);
    const lab = h("label", {}, h("span", { "data-i18n": key, text: t(key) }), out, inp);
    upd(); return lab;
  }
  function toggle(key, val, on) {
    const b = h("button", { class: "k", type: "button", "aria-pressed": String(val), "data-i18n": key, text: t(key) });
    b.addEventListener("click", () => { val = !val; b.setAttribute("aria-pressed", String(val)); on(val); });
    on(val); return b;
  }
  function plot(height) {
    const c = h("canvas", { class: "plot" }); c.style.height = height + "px";
    const fit = () => { const d = Math.min(devicePixelRatio || 1, 2); const w = c.clientWidth; if (w && c.width !== Math.round(w * d)) { c.width = Math.round(w * d); c.height = Math.round(height * d); } return [c.getContext("2d"), d]; };
    return { c, fit };
  }
  const sideCol = (k, ...kids) => h("div", { class: "ctrl" }, h("h3", { "data-i18n": k + ".h", text: t(k + ".h") }), h("p", { "data-i18n": k + ".p", text: t(k + ".p") }), ...kids);

  /* complex in-place radix-2 FFT */
  function fft(re, im) {
    const n = re.length;
    for (let i = 1, j = 0; i < n; i++) { let b = n >> 1; for (; j & b; b >>= 1) j ^= b; j ^= b; if (i < j) { [re[i], re[j]] = [re[j], re[i]]; [im[i], im[j]] = [im[j], im[i]]; } }
    for (let len = 2; len <= n; len <<= 1) {
      const a = -2 * Math.PI / len, wr = Math.cos(a), wi = Math.sin(a);
      for (let i = 0; i < n; i += len) {
        let cr = 1, ci = 0;
        for (let k = 0; k < len / 2; k++) {
          const p = i + k, q = p + len / 2, tr = re[q] * cr - im[q] * ci, ti = re[q] * ci + im[q] * cr;
          re[q] = re[p] - tr; im[q] = im[p] - ti; re[p] += tr; im[p] += ti;
          const nr = cr * wr - ci * wi; ci = cr * wi + ci * wr; cr = nr;
        }
      }
    }
  }
  const randn = () => Math.sqrt(-2 * Math.log(Math.random() + 1e-12)) * Math.cos(2 * Math.PI * Math.random());

  /* ================= 1. FMCW radar ================= */
  function radar() {
    const NR = 128, ND = 64, RRES = 0.2, VRES = 15 / ND;        // 0–25.6 m, ±7.5 m/s
    const P = { r1: 6, v1: 2, r2: 14, v2: -3.5, noise: 0.6, cfar: 13, mti: false, move: true, wall: true };
    const pl = plot(420), info = h("div", { class: "readout" });
    const hann = (i, n) => 0.5 - 0.5 * Math.cos(2 * Math.PI * i / (n - 1));
    const re = Array.from({ length: ND }, () => new Float64Array(NR)), im = Array.from({ length: ND }, () => new Float64Array(NR));
    const pow = new Float64Array(NR * ND);
    function compute() {
      const T = [[P.r1, P.v1, 1], [P.r2, P.v2, 0.6]]; if (P.wall) T.push([4, 0, 2.2]);
      for (let m = 0; m < ND; m++) for (let n = 0; n < NR; n++) {
        let a = 0, b = 0;
        for (const [r, v, A] of T) { const ph = 2 * Math.PI * (r / RRES * n / NR + v / VRES * m / ND); a += A * Math.cos(ph); b += A * Math.sin(ph); }
        re[m][n] = a + P.noise * randn() * .7; im[m][n] = b + P.noise * randn() * .7;
      }
      if (P.mti) for (let n = 0; n < NR; n++) { let a = 0, b = 0; for (let m = 0; m < ND; m++) { a += re[m][n]; b += im[m][n]; } a /= ND; b /= ND; for (let m = 0; m < ND; m++) { re[m][n] -= a; im[m][n] -= b; } }
      for (let m = 0; m < ND; m++) { const wm = hann(m, ND); for (let n = 0; n < NR; n++) { const w = wm * hann(n, NR); re[m][n] *= w; im[m][n] *= w; } fft(re[m], im[m]); }
      const cr = new Float64Array(ND), ci = new Float64Array(ND);
      for (let n = 0; n < NR; n++) {
        for (let m = 0; m < ND; m++) { cr[m] = re[m][n]; ci[m] = im[m][n]; }
        fft(cr, ci);
        for (let m = 0; m < ND; m++) { const mm = (m + ND / 2) % ND; pow[n * ND + mm] = 10 * Math.log10(cr[m] * cr[m] + ci[m] * ci[m] + 1e-9); }
      }
    }
    function cfar() {
      const G = 2, W = 4, det = [], lin = pow.map((d) => 10 ** (d / 10));
      for (let n = W + G; n < NR - W - G; n++) for (let m = W + G; m < ND - W - G; m++) {
        let s = 0, k = 0;
        for (let i = -W - G; i <= W + G; i++) for (let j = -W - G; j <= W + G; j++) {
          if (Math.abs(i) <= G && Math.abs(j) <= G) continue; s += lin[(n + i) * ND + m + j]; k++;
        }
        const cut = pow[n * ND + m];
        if (cut > 10 * Math.log10(s / k) + P.cfar) {
          let peak = true; for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) if ((i || j) && pow[(n + i) * ND + m + j] > cut) peak = false;
          if (peak) det.push([n, m, cut]);
        }
      }
      return det;
    }
    function draw() {
      const [g, d] = pl.fit(), W = pl.c.width, H = pl.c.height, L = 46 * d, B = 28 * d, pw = W - L - 8 * d, ph = H - B - 8 * d;
      g.fillStyle = "#080b0e"; g.fillRect(0, 0, W, H);
      let mx = -1e9; for (const v of pow) mx = Math.max(mx, v);
      const img = g.createImageData(ND, NR);
      for (let n = 0; n < NR; n++) for (let m = 0; m < ND; m++) {
        const x = Math.max(0, Math.min(1, (pow[n * ND + m] - mx + 50) / 50)), o = ((NR - 1 - n) * ND + m) * 4;
        img.data[o] = 255 * Math.max(0, x * 2.2 - 1.2) * 0.94 + 8 * (1 - x); img.data[o + 1] = 170 * x ** 1.4 + 10; img.data[o + 2] = 255 * Math.min(1, x * 1.5) * 0.9 + 14; img.data[o + 3] = 255;
      }
      const tmp = document.createElement("canvas"); tmp.width = ND; tmp.height = NR; tmp.getContext("2d").putImageData(img, 0, 0);
      g.imageSmoothingEnabled = true; g.drawImage(tmp, L, 8 * d, pw, ph);
      const det = cfar();
      g.strokeStyle = `rgb(${C.amb})`; g.lineWidth = 1.5 * d;
      for (const [n, m] of det) { const x = L + (m + .5) / ND * pw, y = 8 * d + (NR - n - .5) / NR * ph; g.strokeRect(x - 7 * d, y - 7 * d, 14 * d, 14 * d); }
      g.fillStyle = C.text; g.font = `${11 * d}px JetBrains Mono, monospace`; g.textAlign = "right";
      for (let r = 0; r <= 25; r += 5) { const y = 8 * d + (1 - r / (NR * RRES)) * ph; g.fillText(r + "", L - 8 * d, y + 4 * d); }
      g.textAlign = "center";
      for (let v = -6; v <= 6; v += 3) { const x = L + (v / (ND * VRES) + .5) * pw; g.fillText(v + "", x, H - 8 * d); }
      info.replaceChildren(h("span", { text: t("radar.axes") }), h("br"), h("b", { text: String(det.length) }), " " + t("radar.det") + ": ",
        det.slice(0, 5).map(([n, m]) => `${(n * RRES).toFixed(1)} m / ${((m - ND / 2) * VRES).toFixed(1)} m/s`).join(" · "));
    }
    const ctrl = sideCol("radar",
      slider("radar.r1", 1, 24, .1, P.r1, (v) => v.toFixed(1) + " m", (v) => { P.r1 = v; }),
      slider("radar.v1", -7, 7, .1, P.v1, (v) => v.toFixed(1) + " m/s", (v) => { P.v1 = v; }),
      slider("radar.r2", 1, 24, .1, P.r2, (v) => v.toFixed(1) + " m", (v) => { P.r2 = v; }),
      slider("radar.v2", -7, 7, .1, P.v2, (v) => v.toFixed(1) + " m/s", (v) => { P.v2 = v; }),
      slider("radar.noise", 0, 3, .05, P.noise, (v) => v.toFixed(2), (v) => { P.noise = v; }),
      slider("radar.cfar", 6, 24, .5, P.cfar, (v) => v.toFixed(1) + " dB", (v) => { P.cfar = v; }),
      h("div", { class: "row" }, toggle("radar.mti", P.mti, (v) => { P.mti = v; }), toggle("radar.wall", P.wall, (v) => { P.wall = v; }), toggle("radar.move", P.move, (v) => { P.move = v; })),
      info);
    const sliders = [...ctrl.querySelectorAll("input")];
    let last = 0;
    return { node: h("div", { class: "sim" }, h("div", { class: "screen" }, pl.c), ctrl),
      tick(now) {
        if (now - last < 90) return; const dt = Math.min(.2, (now - last) / 1000); last = now;
        if (P.move) {
          const wrap = (r) => r > 24 ? 1 : r < 1 ? 24 : r;
          P.r1 = wrap(P.r1 + P.v1 * dt * .5); P.r2 = wrap(P.r2 + P.v2 * dt * .5);
          sliders[0].value = P.r1; sliders[2].value = P.r2;
          sliders[0].previousElementSibling.textContent = P.r1.toFixed(1) + " m"; sliders[2].previousElementSibling.textContent = P.r2.toFixed(1) + " m";
        }
        compute(); draw();
      } };
  }

  /* ================= 2. PCG murmur detector ================= */
  function pcg() {
    const FS = 1000, SEC = 6, N = FS * SEC;
    const P = { hr: 72, mur: 0.0, noise: 0.05 };
    const pl = plot(380), info = h("div", { class: "readout" });
    let X, F, E, M, peaks = [], res = {};
    function biquad(x, type, f0, q) {
      const w = 2 * Math.PI * f0 / FS, al = Math.sin(w) / (2 * q), c = Math.cos(w);
      let b0, b1, b2; if (type === "hp") { b0 = (1 + c) / 2; b1 = -(1 + c); b2 = b0; } else { b0 = (1 - c) / 2; b1 = 1 - c; b2 = b0; }
      const a0 = 1 + al, a1 = -2 * c, a2 = 1 - al, y = new Float64Array(x.length); let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
      for (let i = 0; i < x.length; i++) { const v = (b0 * x[i] + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2) / a0; x2 = x1; x1 = x[i]; y2 = y1; y1 = v; y[i] = v; }
      return y;
    }
    function synth() {
      X = new Float64Array(N); const T = 60 / P.hr, sys = 0.3 * Math.sqrt(T);
      let seed = 1; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647 - .5;
      for (let b = 0; b * T < SEC; b++) {
        const t0 = b * T + 0.05;
        const add = (tc, dur, f, a) => { for (let i = Math.max(0, Math.floor((tc - .01) * FS)); i < Math.min(N, (tc + dur) * FS); i++) { const tt = i / FS - tc; X[i] += a * Math.sin(2 * Math.PI * f * tt) * Math.exp(-(((tt - dur / 3) / (dur / 3)) ** 2)); } };
        add(t0, .11, 45, 1); add(t0 + sys, .08, 70, .7);
        if (P.mur > 0) for (let i = Math.floor((t0 + .1) * FS); i < Math.min(N, (t0 + sys - .02) * FS); i++) X[i] += P.mur * .35 * rnd() * 2;
      }
      for (let i = 0; i < N; i++) X[i] += P.noise * rnd() * 2;
    }
    function analyse() {
      F = biquad(biquad(X, "hp", 25, .7), "lp", 400, .7);
      let mx = 1e-9; for (const v of F) mx = Math.max(mx, Math.abs(v));
      const se = F.map((v) => { const x2 = (v / mx) ** 2 + 1e-9; return -x2 * Math.log(x2); });
      const w = 40; E = new Float64Array(N); let s = 0;
      for (let i = 0; i < N; i++) { s += se[i] - (i >= w ? se[i - w] : 0); E[i] = s / w; }
      let em = 0; for (const v of E) em = Math.max(em, v); for (let i = 0; i < N; i++) E[i] /= em;
      M = biquad(biquad(F, "hp", 150, .7), "lp", 400, .7);
      peaks = []; const thr = .3, ref = .22 * FS;
      for (let i = 1; i < N - 1; i++) if (E[i] > thr && E[i] >= E[i - 1] && E[i] > E[i + 1] && (!peaks.length || i - peaks.at(-1) > ref)) peaks.push(i);
      const iv = peaks.slice(1).map((p, i) => p - peaks[i]);
      const lab = peaks.map((_, i) => (i < iv.length ? iv[i] : iv[i - 1]) < (i ? iv[i - 1] || 1e9 : 1e9) ? "S1" : "S2");
      // label: S1 starts the shorter (systolic) interval
      for (let i = 0; i < peaks.length; i++) { const a = iv[i] ?? 1e9, b = iv[i - 1] ?? 1e9; lab[i] = a < b ? "S1" : "S2"; }
      let es = 0, ed = 0, ns = 0, nd = 0;
      for (let i = 0; i + 1 < peaks.length; i++) {
        const a = peaks[i] + 60, b = peaks[i + 1] - 40; if (b <= a) continue;
        let e = 0; for (let k = a; k < b; k++) e += M[k] * M[k]; e /= (b - a);
        if (lab[i] === "S1") { es += e; ns++; } else { ed += e; nd++; }
      }
      const ratio = ns && nd ? (es / ns) / (ed / nd + 1e-12) : NaN;
      const s1 = peaks.filter((_, i) => lab[i] === "S1"), bpm = s1.length > 1 ? 60 * FS / ((s1.at(-1) - s1[0]) / (s1.length - 1)) : NaN;
      const ok = Number.isFinite(ratio) && Number.isFinite(bpm) && Math.abs(bpm - P.hr) < 15;
      res = { ratio, bpm, lab, dec: !ok ? "pcg.low" : ratio > 3 ? "pcg.murmur" : "pcg.normal" };
    }
    function update() { synth(); analyse(); }
    let off = 0;
    function draw() {
      const [g, d] = pl.fit(), W = pl.c.width, H = pl.c.height, win = 3 * FS, lanes = 3, lh = H / lanes;
      g.fillStyle = "#080b0e"; g.fillRect(0, 0, W, H);
      const start = Math.floor(off) % (N - win);
      const lane = (k, arr, col, scale, title) => {
        const y0 = k * lh + lh / 2;
        g.strokeStyle = C.grid; g.beginPath(); g.moveTo(0, (k + 1) * lh); g.lineTo(W, (k + 1) * lh); g.stroke();
        g.strokeStyle = `rgba(${col},.9)`; g.lineWidth = 1.1 * d; g.beginPath();
        for (let x = 0; x < W; x++) { const i = start + Math.floor(x / W * win), v = arr[i] * scale; const y = k === 1 ? (k + 1) * lh - 8 * d - v * (lh - 26 * d) : y0 - v * lh * .42; x ? g.lineTo(x, y) : g.moveTo(x, y); }
        g.stroke(); g.fillStyle = C.text; g.font = `${11 * d}px JetBrains Mono, monospace`; g.fillText(t(title), 8 * d, k * lh + 16 * d);
      };
      let fm = 1e-9; for (const v of F) fm = Math.max(fm, Math.abs(v));
      let mm = 1e-9; for (const v of M) mm = Math.max(mm, Math.abs(v));
      lane(0, F, C.acc, 1 / fm, "pcg.raw"); lane(1, E, C.acc, 1, "pcg.env"); lane(2, M, C.amb, Math.min(1 / mm, 1 / (fm * .05)), "pcg.band");
      g.font = `${11 * d}px JetBrains Mono, monospace`;
      peaks.forEach((p, i) => { if (p < start || p >= start + win) return; const x = (p - start) / win * W, y = 2 * lh - 8 * d - E[p] * (lh - 26 * d);
        g.fillStyle = res.lab[i] === "S1" ? `rgb(${C.amb})` : "#d8e0e6"; g.beginPath(); g.arc(x, y, 3.5 * d, 0, 7); g.fill(); g.fillText(res.lab[i], x + 5 * d, y - 4 * d); });
      off += 8;
    }
    const show = () => info.replaceChildren(
      t("pcg.ratio") + ": ", h("b", { text: Number.isFinite(res.ratio) ? res.ratio.toFixed(2) : "–" }), h("br"),
      t("pcg.bpm") + ": ", h("b", { text: Number.isFinite(res.bpm) ? res.bpm.toFixed(0) + " bpm" : "–" }), h("br"),
      t("pcg.dec") + ": ", h("b", { class: res.dec === "pcg.murmur" ? "warn" : "", text: t(res.dec) }));
    const ch = (f) => (v) => { f(v); update(); show(); };
    const ctrl = sideCol("pcg",
      slider("pcg.hr", 45, 160, 1, P.hr, (v) => v + " bpm", ch((v) => { P.hr = v; })),
      slider("pcg.mur", 0, 1, .02, P.mur, (v) => (v * 100).toFixed(0) + " %", ch((v) => { P.mur = v; })),
      slider("pcg.noise", 0, .4, .01, P.noise, (v) => v.toFixed(2), ch((v) => { P.noise = v; })), info);
    let last = 0;
    return { node: h("div", { class: "sim" }, h("div", { class: "screen" }, pl.c), ctrl), relabel: show,
      tick(now) { if (now - last < 33) return; last = now; draw(); } };
  }

  /* ================= 3. MSP430 noise monitor ================= */
  function noise() {
    const P = { room: 15 }, MID = 40, HIGH = 65;
    const lcd = h("div", { class: "lcd" }), led = h("span", { class: "led" }), log = h("pre", { class: "log" }), stateEl = h("b");
    const pl = plot(160);
    let events = [], hist = [], state = "quiet", stateT = 0, cool = 0, score = 0, lastLog = 0, lastSample = 0;
    const add = (kind) => { const now = performance.now(); events.push({ kind, t: now, dur: kind === "clap" ? 120 : kind === "talk" ? 2500 : 4000, a: kind === "clap" ? 95 : kind === "talk" ? 48 : 78 }); };
    function level(now) {
      let a = P.room * (0.8 + 0.4 * Math.random());
      events = events.filter((e) => now - e.t < e.dur);
      for (const e of events) a = Math.max(a, e.a * (e.kind === "talk" ? 0.6 + 0.4 * Math.abs(Math.sin((now - e.t) / 140)) : 0.9 + 0.1 * Math.random()));
      return a;
    }
    const say = (s) => { log.textContent += s + "\n"; if (log.textContent.length > 4000) log.textContent = log.textContent.slice(-3000); log.scrollTop = 1e9; };
    function step(now) {
      // one 256-sample block at 1 kHz = 256 ms
      if (now - lastSample < 256) return; lastSample = now;
      score = Math.min(99, Math.round(level(now)));
      hist.push(score); if (hist.length > 120) hist.shift();
      if (cool > now) { if (now - lastLog > 1000) { say(`COOL ${Math.ceil((cool - now) / 1000)}s SCORE:${score}`); lastLog = now; } state = "cool"; }
      else if (score >= HIGH) { if (state !== "high") { state = "high"; stateT = now; say(`!! HIGH NOISE SCORE:${score}`); } }
      else if (score >= MID && state !== "high") { if (state !== "mid") { state = "mid"; stateT = now; say(`MEDIUM NOISE SCORE:${score}`); } }
      else if (state === "quiet" || state === "cool") { state = "quiet"; }
      if ((state === "mid" && now - stateT > 3000) || (state === "high" && now - stateT > 5000)) { cool = now + 4000; state = "cool"; say("ALARM DONE -> COOL-DOWN"); }
      if (state === "quiet" && now - lastLog > 1000) { say(`SCORE:${score}`); lastLog = now; }
    }
    function render(now) {
      const buzz = state === "mid" ? Math.floor((now - stateT) / 500) % 2 === 0 : state === "high" ? Math.floor((now - stateT) / 250) % 2 === 0 : false;
      led.classList.toggle("on", buzz);
      const label = { quiet: "noise.quiet", mid: "noise.mid", high: "noise.high", cool: "noise.cool" }[state];
      const bar = "█".repeat(Math.round(score / 99 * 10)).padEnd(10, "·");
      lcd.textContent = `SCORE ${String(score).padStart(2, "0")} ${bar.slice(0, 5)}\n${t(label).padEnd(16).slice(0, 16)}`;
      stateEl.textContent = t(label); stateEl.className = state === "high" || state === "mid" ? "warn" : "";
      const [g, d] = pl.fit(), W = pl.c.width, H = pl.c.height;
      g.fillStyle = "#080b0e"; g.fillRect(0, 0, W, H);
      for (const [lv, col] of [[MID, C.amb], [HIGH, "255,90,74"]]) { const y = H - lv / 100 * H; g.strokeStyle = `rgba(${col},.6)`; g.setLineDash([4 * d, 4 * d]); g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
      g.setLineDash([]); g.strokeStyle = `rgb(${C.acc})`; g.lineWidth = 1.4 * d; g.beginPath();
      hist.forEach((v, i) => { const x = W - (hist.length - 1 - i) * W / 119, y = H - v / 100 * H; i ? g.lineTo(x, y) : g.moveTo(x, y); }); g.stroke();
    }
    const btn = (k) => { const b = h("button", { class: "k", type: "button", "data-i18n": "noise." + k, text: t("noise." + k) }); b.addEventListener("click", () => add(k)); return b; };
    const ctrl = sideCol("noise", slider("noise.room", 0, 60, 1, P.room, (v) => v + "", (v) => { P.room = v; }),
      h("div", { class: "row" }, btn("talk"), btn("clap"), btn("drill")),
      h("div", { class: "readout" }, led, h("span", { "data-i18n": "noise.buzzer", text: t("noise.buzzer") }), " · ", h("span", { "data-i18n": "noise.state", text: t("noise.state") }), ": ", stateEl));
    say("MSP430G2553 BOOT · ADC10 1 kHz · UART 9600");
    return { node: h("div", { class: "sim" }, h("div", { class: "screen" }, lcd, pl.c, log), ctrl), tick(now) { step(now); render(now); } };
  }

  /* ================= 4. ATtiny45 NEC IR ================= */
  function ir() {
    const KEYS = [["POWER", 0x08], ["VOL+", 0x02], ["VOL−", 0x03], ["CH+", 0x00], ["CH−", 0x01], ["MUTE", 0x09]], ADDR = 0x04;
    const pl = plot(200), zoom = plot(110), info = h("div", { class: "readout" }), mcu = h("b");
    let frame = null, sent = 0;
    function build(cmd) {
      const bytes = [ADDR, ~ADDR & 255, cmd, ~cmd & 255], seg = [[9000, 1], [4500, 0]];
      for (const b of bytes) for (let i = 0; i < 8; i++) { seg.push([562, 1]); seg.push([(b >> i) & 1 ? 1687 : 562, 0]); }
      seg.push([562, 1]); return { seg, bytes, cmd };
    }
    function draw(now) {
      const [g, d] = pl.fit(), W = pl.c.width, H = pl.c.height;
      g.fillStyle = "#080b0e"; g.fillRect(0, 0, W, H);
      const txing = frame && now - sent < 1200;
      mcu.textContent = t(txing ? "ir.tx" : "ir.sleep"); mcu.className = txing ? "warn" : "";
      g.fillStyle = C.text; g.font = `${11 * d}px JetBrains Mono, monospace`; g.fillText(t("ir.frame"), 8 * d, 16 * d);
      if (!frame) return;
      const total = frame.seg.reduce((a, s) => a + s[0], 0), prog = Math.min(1, (now - sent) / 700);
      let x = 8 * d, us = 0; const sc = (W - 16 * d) / total, hi = 50 * d, lo = 120 * d;
      g.strokeStyle = `rgb(${C.acc})`; g.lineWidth = 1.5 * d; g.beginPath(); g.moveTo(x, lo);
      for (const [dur, on] of frame.seg) {
        if (us / total > prog) break;
        const y = on ? hi : lo; g.lineTo(x, y); x += dur * sc; g.lineTo(x, y); us += dur;
      }
      g.stroke();
      // byte labels
      const names = ["ADDR", "~ADDR", "CMD", "~CMD"]; let t0 = 13500;
      frame.bytes.forEach((b, k) => { let len = 0; for (let i = 0; i < 8; i++) len += 562 + ((b >> i) & 1 ? 1687 : 562);
        const x0 = 8 * d + t0 * sc, x1 = 8 * d + (t0 + len) * sc;
        if (t0 / total <= prog) { g.fillStyle = k === 2 ? `rgb(${C.amb})` : C.text; g.fillText(`${names[k]} 0x${b.toString(16).padStart(2, "0")}`, x0, 150 * d);
          g.strokeStyle = C.grid; g.beginPath(); g.moveTo(x0, 158 * d); g.lineTo(x1 - 4 * d, 158 * d); g.stroke();
          for (let i = 0; i < 8; i++) { const bit = (b >> i) & 1; g.fillStyle = C.text; g.fillText(bit, x0 + (i + .3) * (x1 - x0) / 8, 176 * d); } }
        t0 += len; });
      g.fillStyle = C.text; g.fillText("9 ms", 8 * d, 40 * d); g.fillText("4.5 ms", 8 * d + 9000 * sc + 4 * d, 112 * d);
      // carrier zoom
      const [z, dz] = zoom.fit(), ZW = zoom.c.width, ZH = zoom.c.height;
      z.fillStyle = "#080b0e"; z.fillRect(0, 0, ZW, ZH); z.fillStyle = C.text; z.font = `${11 * dz}px JetBrains Mono, monospace`; z.fillText(t("ir.zoom"), 8 * dz, 16 * dz);
      z.strokeStyle = `rgb(${C.amb})`; z.lineWidth = 1.3 * dz; z.beginPath();
      const per = 1e6 / 38000, span = 562 + 200, zs = (ZW - 16 * dz) / span;
      let px = 8 * dz; z.moveTo(px, 90 * dz);
      for (let tt = 0; tt < span; tt += per / 2) { const on = tt < 562 && Math.floor(tt / (per / 2)) % 2 === 0; const y = on ? 34 * dz : 90 * dz; z.lineTo(px, y); px = 8 * dz + Math.min(span, tt + per / 2) * zs; z.lineTo(px, y); }
      z.stroke();
    }
    const row = h("div", { class: "row" }, KEYS.map(([n, c]) => { const b = h("button", { class: "k", type: "button", text: n });
      b.addEventListener("click", () => { frame = build(c); sent = performance.now();
        info.replaceChildren(`NEC · addr 0x${ADDR.toString(16).padStart(2, "0")} · cmd 0x${c.toString(16).padStart(2, "0")} · 67.5 ms`); }); return b; }));
    const ctrl = sideCol("ir", row, h("div", { class: "readout" }, h("span", { "data-i18n": "ir.state", text: t("ir.state") }), ": ", mcu), info);
    let last = 0;
    return { node: h("div", { class: "sim" }, h("div", { class: "screen" }, pl.c, zoom.c), ctrl), tick(now) { if (now - last < 33) return; last = now; draw(now); } };
  }

  /* ================= 5. watch (iframe) ================= */
  function watch() {
    const f = h("iframe", { class: "demo", src: "lab/watch.html?lang=" + currentLang, title: "RF watch", loading: "lazy", sandbox: "allow-scripts allow-same-origin" });
    document.addEventListener("langchange", () => f.contentWindow && f.contentWindow.postMessage({ lang: currentLang }, "*"));
    return { node: h("div", { class: "sim wide" }, h("div", { class: "ctrl" }, h("h3", { "data-i18n": "watch.h", text: t("watch.h") }), h("p", { "data-i18n": "watch.p", text: t("watch.p") })), f), tick() {} };
  }

  const SIMS = [["radar", radar, "FMCW-Radar-Signal-Processing-for-Target-Detection"], ["pcg", pcg, "FPGA-PCG-Murmur-Analyzer"],
    ["noise", noise, "MSP430-Smart-Noise-Monitor"], ["ir", ir, "ATtiny45-IR-Remote-Control"], ["watch", watch, null]];
  const made = {}; let active = null;
  function open(id) {
    if (!made[id]) {
      const [, fn, repo] = SIMS.find((s) => s[0] === id); made[id] = fn();
      if (repo) made[id].node.querySelector(".ctrl").append(h("p", { class: "links" }, h("a", { href: GH + repo, target: "_blank", rel: "noopener" }, h("span", { "data-i18n": "lab.footer.repo", text: t("lab.footer.repo") }), " ↗")));
      made[id].node.id = "sim-" + id; host.append(made[id].node);
    }
    for (const k in made) made[k].node.hidden = k !== id;
    tabs.querySelectorAll("button").forEach((b) => b.setAttribute("aria-selected", String(b.dataset.id === id)));
    active = id; history.replaceState(null, "", "#" + id);
  }
  tabs.replaceChildren(...SIMS.map(([id]) => { const b = h("button", { type: "button", role: "tab", "data-id": id, "data-i18n": "sim." + id, text: t("sim." + id) }); b.addEventListener("click", () => open(id)); return b; }));
  document.addEventListener("langchange", () => { for (const k in made) { made[k].node.querySelectorAll("[data-i18n]").forEach((e) => { e.textContent = t(e.dataset.i18n); }); made[k].relabel && made[k].relabel(); } });
  open(SIMS.some((s) => s[0] === location.hash.slice(1)) ? location.hash.slice(1) : "radar");
  const loop = (now) => { if (active && !document.hidden) made[active].tick(now); requestAnimationFrame(loop); };
  requestAnimationFrame(loop);
})();
