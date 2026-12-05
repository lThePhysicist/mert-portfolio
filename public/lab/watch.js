// Browser model of the watch firmware: same screens, same button event model (UP/DOWN/OK, long OK = BACK).
"use strict";
const L = {
  en: { keys: "Keys: ↑ ↓ Enter = OK · hold OK / Esc = back", env: "Environment (virtual world)",
    envSub: "Generate the signals the watch will see. All of them are my own devices.", rf433: "433 MHz",
    rfRemote: "Press my garage remote (433.92)", rfSensor: "Weather sensor packet (433.42)", irHead: "IR remote (my own TV)",
    wifiHead: "My own Wi-Fi network", deauth: "Simulate a deauth burst", rogue: "Rogue \"HomeNet\" AP appears", power: "Power",
    usb: "Plug / unplug USB-C", tvHead: "Virtual TV", serial: "Serial port (USB CDC)", tvOff: "OFF", tvOn: "ON · vol ",
    menu: "MENU", okMenu: "OK: menu", rssi: "Sub-GHz RSSI", scan: "Band scan", irLearn: "IR learn", irRemote: "IR remote",
    wifi: "Wi-Fi scanner", ble: "BLE proximity", deauthApp: "Deauth detector", totp: "TOTP", settings: "Settings",
    band: "433 band 432.0-435.0", peak: "peak ", learnHint: "IR learn — press a key", waiting: "waiting...", save: "OK: save",
    learnFirst: "(learn an IR code first)", wifiScan: "Wi-Fi scan", bleTitle: "BLE (RSSI ~ distance)",
    deauthTitle: "Deauth/rogue (HomeNet)", perS: "deauth/5s: ", rogueAp: "rogue AP: ", rogueYes: "YES (other BSSID)", rogueNo: "none",
    alert: "!! ALERT !!", totpTitle: "TOTP — test account", secret: "secret: JBSWY3DP… (demo)", bright: "Brightness: ", bat: "Battery: ",
    flash: "Free flash: 6.1 MB", ver: "Version: v0.2-sim", open: "open",
    logRf: (f, n) => `[env] 433 MHz burst ${f} MHz — ${n}`, nRemote: "my garage remote", nSensor: "my weather sensor",
    logDeauth: "[env] 25 deauth frames on my own network", logRogue: (on) => "[env] rogue HomeNet AP " + (on ? "up" : "down"),
    logUsb: (on) => "[env] USB-C " + (on ? "plugged in (charging)" : "unplugged"), logSaved: (n) => `[watch] IR saved: ${n} → /ir.json (LittleFS)`,
    logApp: (n) => "[watch] app: " + n, boot: "ESP32-S3 XIAO boot… OLED 0x3C OK · CC1101 OK · LittleFS OK",
    ble: ["My headphones", "My band", "My phone", "(unnamed)", "Scale"], locale: "en-GB" },
  tr: { keys: "Tuşlar: ↑ ↓ Enter = OK · OK basılı tut / Esc = geri", env: "Ortam (sanal dünya)",
    envSub: "Saatin göreceği sinyalleri buradan üret. Hepsi kendi cihazlarım.", rf433: "433 MHz",
    rfRemote: "Garaj kumandama bas (433.92)", rfSensor: "Hava sensörü paketi (433.42)", irHead: "IR kumanda (kendi TV'm)",
    wifiHead: "Kendi Wi-Fi ağım", deauth: "Deauth olayı simüle et", rogue: "Sahte \"HomeNet\" AP belirsin", power: "Güç",
    usb: "USB-C tak / çıkar", tvHead: "Sanal TV", serial: "Seri port (USB CDC)", tvOff: "KAPALI", tvOn: "AÇIK · ses ",
    menu: "MENÜ", okMenu: "OK: menü", rssi: "Sub-GHz RSSI", scan: "Frekans tarama", irLearn: "IR öğren", irRemote: "IR kumanda",
    wifi: "Wi-Fi tarayıcı", ble: "BLE yakınlık", deauthApp: "Deauth dedektör", totp: "TOTP", settings: "Ayarlar",
    band: "433 bandı 432.0-435.0", peak: "tepe ", learnHint: "IR öğren — tuşa bas", waiting: "bekleniyor...", save: "OK: kaydet",
    learnFirst: "(önce IR öğren)", wifiScan: "Wi-Fi tarama", bleTitle: "BLE (RSSI ~ yakınlık)",
    deauthTitle: "Deauth/rogue (HomeNet)", perS: "deauth/5s: ", rogueAp: "sahte AP: ", rogueYes: "VAR (farklı BSSID)", rogueNo: "yok",
    alert: "!! UYARI !!", totpTitle: "TOTP — test hesabı", secret: "gizli: JBSWY3DP… (demo)", bright: "Parlaklık: ", bat: "Pil: ",
    flash: "Boş flash: 6.1 MB", ver: "Sürüm: v0.2-sim", open: "açık",
    logRf: (f, n) => `[env] 433 MHz sinyal ${f} MHz — ${n}`, nRemote: "garaj kumandam", nSensor: "hava sensörüm",
    logDeauth: "[env] kendi ağımda 25 deauth çerçevesi", logRogue: (on) => "[env] sahte HomeNet AP " + (on ? "açıldı" : "kapandı"),
    logUsb: (on) => "[env] USB-C " + (on ? "takıldı (şarj)" : "çıkarıldı"), logSaved: (n) => `[saat] IR kaydedildi: ${n} → /ir.json (LittleFS)`,
    logApp: (n) => "[saat] uygulama: " + n, boot: "ESP32-S3 XIAO açılıyor… OLED 0x3C OK · CC1101 OK · LittleFS OK",
    ble: ["Kulaklığım", "Bilekliğim", "Telefonum", "(isimsiz)", "Tartı"], locale: "tr-TR" }
};
let lang = new URLSearchParams(location.search).get("lang") === "tr" ? "tr" : "en";
const T = (k) => L[lang][k];
function applyLang() {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-t]").forEach((e) => { e.textContent = T(e.dataset.t); });
  tvShow();
}
addEventListener("message", (e) => { if (e.source === parent && e.data && (e.data.lang === "en" || e.data.lang === "tr")) { lang = e.data.lang; applyLang(); } });

// ---- OLED drawing layer
const cv = document.getElementById("oled"), g = cv.getContext("2d", { willReadFrequently: true });
const O = {
  clear() { g.fillStyle = "#000"; g.fillRect(0, 0, 128, 64); g.fillStyle = "#fff"; g.strokeStyle = "#fff"; },
  text(x, y, s, sz = 8, b = "") { g.font = `${b} ${sz}px monospace`; g.textBaseline = "alphabetic"; g.fillText(s, x, y); },
  box(x, y, w, h) { g.fillRect(x, y, w, h); }, frame(x, y, w, h) { g.strokeRect(x + .5, y + .5, w - 1, h - 1); },
  flush() { const d = g.getImageData(0, 0, 128, 64), p = d.data; for (let i = 0; i < p.length; i += 4) { const on = p[i] > 110; p[i] = on ? 150 : 0; p[i + 1] = on ? 220 : 0; p[i + 2] = on ? 255 : 0; p[i + 3] = 255; } g.putImageData(d, 0, 0); }
};
const logEl = document.getElementById("log");
const log = (s) => { logEl.textContent += s + "\n"; logEl.scrollTop = 1e9; };

// ---- state
const S = { bat: 3.92, usb: false, rfEvents: [], irRx: null, irSaved: [], deauth: [], rogue: false, tv: { on: false, vol: 12 }, bright: 2 };
const now = () => performance.now();

// ---- environment
const env = {
  rf(f, key) { S.rfEvents.push({ f, t: now() }); log(T("logRf")(f, T(key))); },
  ir(addr, cmd, name) { S.irRx = { proto: "NEC", addr, cmd, name, t: now() }; log(`[env] IR NEC addr=0x${addr.toString(16)} cmd=0x${cmd.toString(16)} (${name})`); },
  deauth() { for (let i = 0; i < 25; i++) S.deauth.push(now() + i * 40); log(T("logDeauth")); },
  rogue() { S.rogue = !S.rogue; log(T("logRogue")(S.rogue)); },
  usb() { S.usb = !S.usb; log(T("logUsb")(S.usb)); }
};
const ACTS = { rf1: () => env.rf(433.92, "nRemote"), rf2: () => env.rf(433.42, "nSensor"), irPow: () => env.ir(0x04, 0x08, "POWER"),
  irUp: () => env.ir(0x04, 0x02, "VOL+"), irDn: () => env.ir(0x04, 0x03, "VOL-"), deauth: env.deauth, rogue: env.rogue, usb: env.usb };
document.querySelectorAll("[data-act]").forEach((b) => b.addEventListener("click", () => ACTS[b.dataset.act]()));

function tvShow() { const tv = document.getElementById("tv"); tv.className = S.tv.on ? "on" : ""; tv.textContent = S.tv.on ? T("tvOn") + S.tv.vol : T("tvOff"); }
function tvRecv(code) {
  if (code.addr !== 0x04) return;
  if (code.cmd === 0x08) S.tv.on = !S.tv.on; if (S.tv.on && code.cmd === 0x02) S.tv.vol++; if (S.tv.on && code.cmd === 0x03) S.tv.vol--;
  tvShow();
}
function fireIR(code) { const l = document.getElementById("irLed"); l.classList.add("fire"); setTimeout(() => l.classList.remove("fire"), 180); log(`[watch] IR TX NEC 0x${code.addr.toString(16)}/0x${code.cmd.toString(16)}`); tvRecv(code); }

// ---- buttons
const evq = []; let okDown = 0, okLong = false;
const ev = (e) => evq.push(e);
const [bUp, bOk, bDn] = ["bUp", "bOk", "bDn"].map((id) => document.getElementById(id));
function bind(el, down, up) { el.addEventListener("pointerdown", down); el.addEventListener("pointerup", up); el.addEventListener("pointerleave", up); }
bind(bUp, () => { bUp.classList.add("on"); ev("UP"); }, () => bUp.classList.remove("on"));
bind(bDn, () => { bDn.classList.add("on"); ev("DOWN"); }, () => bDn.classList.remove("on"));
bind(bOk, () => { bOk.classList.add("on"); okDown = now(); okLong = false; }, () => { bOk.classList.remove("on"); if (okDown && !okLong) ev("OK"); okDown = 0; });
addEventListener("keydown", (e) => { if (e.repeat) return; const k = { ArrowUp: "UP", ArrowDown: "DOWN", Enter: "OK", Escape: "BACK" }[e.key]; if (k) { ev(k); e.preventDefault(); } });
const pollLong = () => { if (okDown && !okLong && now() - okDown > 600) { okLong = true; ev("BACK"); } };

// ---- apps
const rnd = (a, b) => a + Math.random() * (b - a);
const APs = [{ s: "HomeNet", ch: 6, r: -41 }, { s: "HomeNet_IoT", ch: 1, r: -55 }, { s: "Neighbour_5G", ch: 11, r: -78 }, { s: "ISP-X21", ch: 6, r: -83 }, { s: "Guest", ch: 1, r: -70 }];
const BLE_R = [-48, -60, -52, -85, -74];

function listApp(titleKey, itemsFn, onOk) {
  return { sel: 0, draw() {
    const it = itemsFn(); this.sel = Math.min(this.sel, it.length - 1);
    O.clear(); O.text(0, 7, T(titleKey), 8, "bold"); g.fillRect(0, 9, 128, 1); const first = Math.max(0, this.sel - 3);
    for (let i = 0; i < 4 && first + i < it.length; i++) { const y = 19 + i * 11; if (first + i === this.sel) { O.box(0, y - 8, 128, 10); g.fillStyle = "#000"; } O.text(2, y, it[first + i]); g.fillStyle = "#fff"; }
  }, ev(e) { const n = itemsFn().length; if (e === "UP") this.sel = (this.sel + n - 1) % n; if (e === "DOWN") this.sel = (this.sel + 1) % n; if (e === "OK" && onOk) onOk(this.sel, this); } };
}

const apps = {
  rssi: { hist: [], draw() { const t = now(); let r = rnd(-104, -98); for (const e of S.rfEvents) if (t - e.t < 350 && Math.abs(e.f - 433.92) < .3) r = rnd(-45, -38);
    this.hist.push(r); if (this.hist.length > 128) this.hist.shift();
    O.clear(); O.text(0, 7, "433.92 MHz RSSI", 8, "bold"); O.text(80, 64, r.toFixed(0) + " dBm");
    this.hist.forEach((v, i) => { const h = Math.max(1, Math.round((v + 110) / 75 * 44)); O.box(i, 55 - h, 1, h); }); } },
  scan: { draw() { const t = now(); O.clear(); O.text(0, 7, T("band"), 8);
    for (let x = 0; x < 128; x++) { const f = 432 + x * 3 / 128; let v = rnd(0, 4); for (const e of S.rfEvents) if (t - e.t < 600) v += Math.max(0, 40 - Math.abs(f - e.f) * 160); O.box(x, 60 - v, 1, v); }
    const last = S.rfEvents.at(-1); if (last && t - last.t < 1500) O.text(0, 18, T("peak") + last.f.toFixed(2)); } },
  irLearn: { draw() { O.clear(); O.text(0, 7, T("learnHint"), 8); const c = S.irRx;
    if (c) { O.text(0, 24, `${c.proto}  addr 0x${c.addr.toString(16).padStart(2, "0")}`); O.text(0, 36, `cmd 0x${c.cmd.toString(16).padStart(2, "0")}  (${c.name})`); O.text(0, 58, T("save")); } else O.text(0, 34, T("waiting")); },
    ev(e) { if (e === "OK" && S.irRx) { S.irSaved.push({ ...S.irRx }); log(T("logSaved")(S.irRx.name)); S.irRx = null; } } },
  irRemote: listApp("irRemote", () => S.irSaved.length ? S.irSaved.map((c) => "▶ " + c.name) : [T("learnFirst")], (i) => { if (S.irSaved[i]) fireIR(S.irSaved[i]); }),
  wifi: listApp("wifiScan", () => [...APs, ...(S.rogue ? [{ s: "HomeNet", ch: 3, r: -38 }] : [])].map((a) => `${(a.r + rnd(-2, 2)).toFixed(0)} c${a.ch} ${a.s}`)),
  ble: listApp("bleTitle", () => BLE_R.map((b, i) => { const r = b + rnd(-3, 3); return `${r.toFixed(0)} ${"█".repeat(Math.max(0, Math.round((r + 95) / 8)))} ${T("ble")[i]}`; })),
  deauthApp: { draw() { const t = now(); const recent = S.deauth.filter((x) => x <= t && t - x < 5000).length; S.deauth = S.deauth.filter((x) => t - x < 5000);
    O.clear(); O.text(0, 7, T("deauthTitle"), 8, "bold"); O.text(0, 24, T("perS") + recent); O.text(0, 36, T("rogueAp") + (S.rogue ? T("rogueYes") : T("rogueNo")));
    if (recent > 10 || S.rogue) { if (Math.floor(t / 300) % 2) { O.box(0, 44, 128, 20); g.fillStyle = "#000"; } O.text(4, 58, T("alert"), 10, "bold"); g.fillStyle = "#fff"; } } },
  totp: { code: "------", last: -1, draw() { const s = Math.floor(Date.now() / 1000), step = Math.floor(s / 30); if (step !== this.last) { this.last = step; totp(step).then((c) => { this.code = c; }); }
    O.clear(); O.text(0, 7, T("totpTitle"), 8); O.text(10, 38, this.code.slice(0, 3) + " " + this.code.slice(3), 20, "bold"); O.box(0, 50, Math.round((30 - s % 30) / 30 * 128), 4); O.text(0, 63, T("secret")); } },
  settings: listApp("settings", () => [T("bright") + S.bright, T("bat") + S.bat.toFixed(2) + " V", T("flash"), T("ver")], (i) => { if (i === 0) S.bright = S.bright % 3 + 1; })
};
apps.irLearn.title = "irLearn";

async function totp(step) { // RFC 6238, HMAC-SHA1, public test secret "JBSWY3DPEHPK3PXP"
  const b32 = "JBSWY3DPEHPK3PXP", A = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567"; let bits = ""; for (const c of b32) bits += A.indexOf(c).toString(2).padStart(5, "0");
  const key = new Uint8Array(bits.match(/.{8}/g).map((b) => parseInt(b, 2))); const msg = new ArrayBuffer(8); new DataView(msg).setUint32(4, step);
  const k = await crypto.subtle.importKey("raw", key, { name: "HMAC", hash: "SHA-1" }, false, ["sign"]); const h = new Uint8Array(await crypto.subtle.sign("HMAC", k, msg));
  const o = h[19] & 15, n = ((h[o] & 127) << 24 | h[o + 1] << 16 | h[o + 2] << 8 | h[o + 3]) % 1e6; return String(n).padStart(6, "0");
}

// ---- screens
const names = Object.keys(apps);
const NAME_KEY = { rssi: "rssi", scan: "scan", irLearn: "irLearn", irRemote: "irRemote", wifi: "wifi", ble: "ble", deauthApp: "deauthApp", totp: "totp", settings: "settings" };
const appLabel = (n) => n === "ble" ? (lang === "tr" ? "BLE yakınlık" : "BLE proximity") : T(NAME_KEY[n]);
const menu = listApp("menu", () => names.map(appLabel), (i) => { cur = apps[names[i]]; log(T("logApp")(appLabel(names[i]))); });
const watchFace = { draw() { const d = new Date(); O.clear(); O.text(18, 40, d.toTimeString().slice(0, 5), 26, "bold");
  O.text(0, 8, d.toLocaleDateString(T("locale"), { weekday: "short", day: "2-digit", month: "short" }));
  const pct = Math.max(0, Math.min(100, Math.round((S.bat - 3.4) / 0.8 * 100))); O.frame(104, 1, 20, 8); O.box(124, 3, 2, 4); O.box(106, 3, Math.round(pct / 100 * 16), 4);
  if (S.usb) O.text(94, 8, "⚡"); O.text(0, 62, T("okMenu")); O.text(76, 62, pct + "%"); }, ev(e) { if (e === "OK") cur = menu; } };
let cur = watchFace;

function frame() {
  pollLong();
  while (evq.length) { const e = evq.shift(); if (e === "BACK") cur = cur === menu || cur === watchFace ? watchFace : menu; else cur.ev && cur.ev(e); }
  S.bat = Math.max(3.3, Math.min(4.2, S.bat + (S.usb ? 0.002 : -0.00003 * (cur === watchFace ? 1 : 6))));
  cur.draw(); O.flush(); cv.style.filter = `brightness(${0.5 + S.bright * 0.25})`;
  requestAnimationFrame(frame);
}
applyLang(); log(T("boot")); frame();
