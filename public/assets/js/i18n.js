/* Translations live here and only here.
   - Static text in HTML:   <span data-i18n="key"></span>      (textContent)
                            <a data-i18n-attr="title:key">     (attributes)
   - Text from data.js:     objects shaped like { en: "...", tr: "..." }
   Language = ?lang=xx  >  saved choice  >  English (the site's main language). */
"use strict";

const I18N = {
  en: {
    "nav.about": "About", "nav.work": "Work", "nav.experience": "Experience", "nav.portfolio": "Portfolio", "nav.contact": "Contact",
    "hero.kicker": "Electronics & Communication Engineering · Kocaeli University",
    "hero.lead": "I build the whole signal chain: analog front-end and PCB, FPGA or firmware, and the DSP that turns raw samples into decisions.",
    "hero.cta.work": "See the work", "hero.cta.cv": "Download CV", "hero.cta.portfolio": "Portfolio (PDF)",
    "hero.status": "Open to embedded, FPGA and radar/DSP roles",
    "about.title": "About",
    "about.p1": "I am a final-year Electronics & Communication Engineering student at Kocaeli University. My work sits where hardware meets signal processing: I design analog front-ends and PCBs, write SystemVerilog datapaths and bare-metal or RTOS firmware, and develop the algorithms in MATLAB and Python first so the hardware can be verified against them bit for bit.",
    "about.p2": "I spent an Erasmus+ semester at Vilnius Gediminas Technical University and a research internship at the Biomedical Engineering Institute of Kaunas University of Technology, where I wrote Zephyr firmware for the nRF5340 and reverse-engineered the BLE protocols of commercial PPG sensor kits. My radar work on 77 GHz FMCW target detection became a TÜBİTAK 2209-A research proposal.",
    "about.facts.edu": "Education", "about.facts.edu.v": "B.Sc. Electronics & Communication Eng., Kocaeli University",
    "about.facts.abroad": "Abroad", "about.facts.abroad.v": "Erasmus+ Vilnius (VGTU) · Research intern Kaunas (KTU)",
    "about.facts.focus": "Focus", "about.facts.focus.v": "FPGA DSP · Embedded C / Zephyr · FMCW radar · BLE",
    "about.facts.lang": "Languages", "about.facts.lang.v": "Turkish (native) · English (B2)",
    "work.title": "Selected work", "work.sub": "Each project links to its code. The portfolio page has the full story, figures and measurements.",
    "work.more": "Read the case study", "work.code": "Code", "work.other": "Smaller embedded projects",
    "exp.title": "Experience",
    "skills.title": "Toolbox",
    "contact.title": "Contact", "contact.lead": "The fastest way to reach me is e-mail. I reply within a day.",
    "footer.built": "Hand-written HTML, CSS and JavaScript. No trackers, no cookies.",
    "pf.title": "Portfolio", "pf.lead": "Case studies of my main projects: what the problem was, what I built, how I verified it and what the numbers are.",
    "pf.pdf": "Download the PDF version", "pf.back": "← Back to home", "pf.toc": "On this page",
    "pf.built": "What I built", "pf.results": "Results", "pf.stack": "Stack", "pf.repo": "Repository",
    "pf.model": "Interactive 3D", "pf.demo": "Live demo", "pf.boards": "More boards", "pf.boards.sub": "Other PCBs I designed. Drag to rotate, scroll to zoom.",
    "pf.synced": "More from GitHub", "pf.synced.sub": "Pulled automatically from my public repositories.", "pf.updated": "Updated", "pf.lang": "Language",
    "viewer.hint": "Drag · rotate   Scroll · zoom", "viewer.load": "Loading model", "viewer.fail": "3D view unavailable",
    "e404.title": "Signal lost", "e404.text": "This page doesn't exist. The rest of the site is still on air.", "e404.home": "← Home",
    "nav.lab": "Lab", "exp.sub": "Research, internships and exchange.", "contact.page": "Get in touch",
    "lab.title": "Lab", "lab.lead": "Small simulations of my projects that run right here in the browser. Same algorithms as the real firmware and RTL, on synthetic signals.",
    "lab.note": "All signals are synthetic; nothing leaves your browser.",
    "lab.footer.repo": "Source of the real project",
    "lang.switch": "Türkçe"
  },
  tr: {
    "nav.about": "Hakkımda", "nav.work": "Projeler", "nav.experience": "Deneyim", "nav.portfolio": "Portfolyo", "nav.contact": "İletişim",
    "hero.kicker": "Elektronik ve Haberleşme Mühendisliği · Kocaeli Üniversitesi",
    "hero.lead": "Sinyal zincirinin tamamını kuruyorum: analog ön-uç ve PCB, FPGA ya da gömülü yazılım ve ham örnekleri karara dönüştüren sinyal işleme.",
    "hero.cta.work": "Projeleri gör", "hero.cta.cv": "CV indir", "hero.cta.portfolio": "Portfolyo (PDF)",
    "hero.status": "Gömülü sistemler, FPGA ve radar/DSP pozisyonlarına açığım",
    "about.title": "Hakkımda",
    "about.p1": "Kocaeli Üniversitesi Elektronik ve Haberleşme Mühendisliği son sınıf öğrencisiyim. Donanım ile sinyal işlemenin kesiştiği yerde çalışıyorum: analog ön-uç ve PCB tasarlıyor, SystemVerilog veri yolları ile gömülü/RTOS yazılımı yazıyor, algoritmaları önce MATLAB ve Python'da geliştirip donanımı bunlara karşı bit bit doğruluyorum.",
    "about.p2": "Erasmus+ ile bir dönem Vilnius Gediminas Teknik Üniversitesi'nde okudum; Kaunas Teknoloji Üniversitesi Biyomedikal Mühendisliği Enstitüsü'nde araştırma stajı yaptım. Orada nRF5340 için Zephyr yazılımı geliştirdim ve ticari PPG sensör kitlerinin BLE protokollerini tersine mühendislikle çözdüm. 77 GHz FMCW radar ile hedef tespiti çalışmam TÜBİTAK 2209-A araştırma önerisine dönüştü.",
    "about.facts.edu": "Eğitim", "about.facts.edu.v": "Lisans, Elektronik ve Haberleşme Müh., Kocaeli Üniversitesi",
    "about.facts.abroad": "Yurt dışı", "about.facts.abroad.v": "Erasmus+ Vilnius (VGTU) · Araştırma stajı Kaunas (KTU)",
    "about.facts.focus": "Odak", "about.facts.focus.v": "FPGA DSP · Gömülü C / Zephyr · FMCW radar · BLE",
    "about.facts.lang": "Diller", "about.facts.lang.v": "Türkçe (anadil) · İngilizce (B2)",
    "work.title": "Seçilmiş projeler", "work.sub": "Her proje koduna bağlanıyor. Ayrıntılar, şekiller ve ölçümler portfolyo sayfasında.",
    "work.more": "Ayrıntılı incele", "work.code": "Kod", "work.other": "Daha küçük gömülü projeler",
    "exp.title": "Deneyim",
    "skills.title": "Araçlar",
    "contact.title": "İletişim", "contact.lead": "Bana en hızlı e-posta ile ulaşabilirsiniz, bir gün içinde dönüş yaparım.",
    "footer.built": "Elle yazılmış HTML, CSS ve JavaScript. İzleyici ve çerez yok.",
    "pf.title": "Portfolyo", "pf.lead": "Ana projelerimin ayrıntılı anlatımı: problem neydi, ne kurdum, nasıl doğruladım ve sonuçlar ne.",
    "pf.pdf": "PDF sürümünü indir", "pf.back": "← Ana sayfaya dön", "pf.toc": "Bu sayfada",
    "pf.built": "Neler yaptım", "pf.results": "Sonuçlar", "pf.stack": "Teknolojiler", "pf.repo": "Depo",
    "pf.model": "Etkileşimli 3D", "pf.demo": "Canlı demo", "pf.boards": "Diğer kartlar", "pf.boards.sub": "Tasarladığım diğer PCB'ler. Döndürmek için sürükleyin, yakınlaştırmak için kaydırın.",
    "pf.synced": "GitHub'dan diğerleri", "pf.synced.sub": "Açık depolarımdan otomatik olarak çekiliyor.", "pf.updated": "Güncelleme", "pf.lang": "Dil",
    "viewer.hint": "Sürükle · döndür   Kaydır · yakınlaştır", "viewer.load": "Model yükleniyor", "viewer.fail": "3D görünüm açılamadı",
    "e404.title": "Sinyal kayboldu", "e404.text": "Bu sayfa yok. Sitenin geri kalanı yayında.", "e404.home": "← Ana sayfa",
    "nav.lab": "Lab", "exp.sub": "Araştırma, stajlar ve değişim programı.", "contact.page": "İletişime geç",
    "lab.title": "Lab", "lab.lead": "Projelerimin tarayıcıda çalışan küçük simülasyonları. Gerçek yazılım ve RTL ile aynı algoritmalar, sentetik sinyallerle.",
    "lab.note": "Tüm sinyaller sentetik; hiçbir veri tarayıcından çıkmaz.",
    "lab.footer.repo": "Gerçek projenin kaynağı",
    "lang.switch": "English"
  }
};

const LANGS = Object.keys(I18N);

function detectLang() {
  const q = new URLSearchParams(location.search).get("lang");
  if (LANGS.includes(q)) return q;
  try { const s = localStorage.getItem("lang"); if (LANGS.includes(s)) return s; } catch (_) {}
  return "en";
}

let currentLang = detectLang();

/* t("key") for dictionary text, t({en,tr}) for data objects */
function t(x) {
  if (x && typeof x === "object") return x[currentLang] ?? x.en ?? "";
  return (I18N[currentLang] && I18N[currentLang][x]) ?? I18N.en[x] ?? x;
}

function applyI18n(root = document) {
  document.documentElement.lang = currentLang;
  root.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
  root.querySelectorAll("[data-i18n-attr]").forEach(el => {
    el.dataset.i18nAttr.split(";").forEach(pair => {
      const [attr, key] = pair.split(":").map(s => s.trim());
      if (attr && key) el.setAttribute(attr, t(key));
    });
  });
  document.dispatchEvent(new CustomEvent("langchange", { detail: currentLang }));
}

function setLang(lang) {
  if (!LANGS.includes(lang)) return;
  currentLang = lang;
  try { localStorage.setItem("lang", lang); } catch (_) {}
  applyI18n();
}

function toggleLang() { setLang(currentLang === "en" ? "tr" : "en"); }
