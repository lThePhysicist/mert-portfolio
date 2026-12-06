/* Single source of truth for projects and experience (both pages render from this).
   Bilingual fields are { en, tr }. To add a project, add one object to PROJECTS. */
"use strict";

const GH = "https://github.com/lThePhysicist/";

const PROJECTS = [
  {
    id: "pcg",
    title: { en: "FPGA Heart-Murmur Analyzer", tr: "FPGA Kalp Üfürümü Analizörü" },
    tagline: {
      en: "Real-time phonocardiogram classification on a Basys 3 with a custom analog front-end PCB. No PC, no microcontroller.",
      tr: "Özel analog ön-uç kartıyla Basys 3 üzerinde gerçek zamanlı fonokardiyogram sınıflandırma. Bilgisayar yok, mikrodenetleyici yok."
    },
    stack: ["SystemVerilog", "Vivado", "KiCad 10", "MATLAB", "PhysioNet"],
    repo: "FPGA-PCG-Murmur-Analyzer",
    cover: "img/pcg_board.jpg",
    model: { src: "models/pcg.glb", caption: { en: "PCG MIC v2.0 — the analog front-end board, KiCad 3D export. Drag to rotate, scroll to zoom.", tr: "PCG MIC v2.0 — analog ön-uç kartı, KiCad 3D çıktısı. Döndürmek için sürükleyin, yakınlaştırmak için kaydırın." } },
    kpis: [
      ["71.1 %", { en: "balanced accuracy, patient-wise CV", tr: "dengeli doğruluk, hasta bazlı ÇD" }],
      ["0", { en: "mismatches vs. MATLAB in ~64k samples", tr: "~64 bin örnekte MATLAB ile fark" }],
      ["100 MHz", { en: "timing met, WNS +0.406 ns", tr: "zamanlama sağlandı, WNS +0,406 ns" }],
      ["8.9 %", { en: "of LUTs on an XC7A35T", tr: "XC7A35T LUT kullanımı" }]
    ],
    body: {
      en: [
        "A stethoscope with an electret capsule feeds a two-layer board I designed in KiCad: bias and DC block, an MCP6002 gain stage (×23), a second-order Sallen-Key anti-alias filter at 603 Hz and an MCP3201 12-bit ADC sampled at 2 kHz over SPI. The board plugs straight into the Basys 3's PMOD port and was manufactured by JLCPCB.",
        "On the FPGA, one DSP slice is time-multiplexed across two 129-tap Q15 FIR filters (heart sounds 20–100 Hz, murmur band 100–400 Hz). An adaptive-threshold peak tracker with a refractory period finds S1/S2, windows systole and diastole, and accumulates gain-independent ratio features. A decision tree with Q16 thresholds — no divider needed — makes the call, shown on LEDs with the heart rate on the 7-segment display; a UART logger can stream raw data.",
        "Everything is verified against a MATLAB golden model that mirrors the hardware bit for bit: 474/474 classifier decisions and about 64 000 envelope samples are identical in XSim. I report patient-wise nested cross-validation (10 × 5 folds); a record-wise split had shown an optimistic 68 % because of patient leakage. Testing on a second dataset (CirCor 2022) exposed a segmentation weakness at high heart rates; fixing it raised murmur sensitivity from 49 % to 68.6 %."
      ],
      tr: [
        "Elektret kapsüllü bir steteskop, KiCad'de tasarladığım iki katmanlı karta bağlanıyor: kutuplama ve DC blok, MCP6002 kazanç katı (×23), 603 Hz'lik ikinci dereceden Sallen-Key örtüşme önleyici filtre ve SPI üzerinden 2 kHz örneklenen MCP3201 12-bit ADC. Kart doğrudan Basys 3'ün PMOD portuna takılıyor ve JLCPCB'de üretildi.",
        "FPGA'da tek bir DSP dilimi, iki adet 129 katsayılı Q15 FIR filtre (kalp sesleri 20–100 Hz, üfürüm bandı 100–400 Hz) arasında zaman paylaşımlı kullanılıyor. Refrakter süreli, uyarlanır eşikli bir tepe izleyici S1/S2'yi buluyor, sistol ve diyastolü pencereliyor ve kazançtan bağımsız oran özniteliklerini biriktiriyor. Bölücü gerektirmeyen, Q16 eşikli bir karar ağacı sonucu veriyor; sonuç LED'lerde, kalp hızı 7 segmentte gösteriliyor, UART kaydedici ham veriyi aktarabiliyor.",
        "Her şey, donanımı bit bit taklit eden bir MATLAB altın modeline karşı doğrulandı: XSim'de 474/474 karar ve yaklaşık 64 000 zarf örneği birebir aynı. Hasta bazlı iç içe çapraz doğrulama (10 × 5 kat) sonuçlarını raporluyorum; kayıt bazlı bölme hasta sızıntısı yüzünden iyimser bir %68 göstermişti. İkinci bir veri setinde (CirCor 2022) yapılan test, yüksek kalp hızlarında bir segmentasyon zayıflığını ortaya çıkardı; düzeltilince üfürüm duyarlılığı %49'dan %68,6'ya çıktı."
      ]
    },
    figures: [
      ["img/hw_sch_pcg.jpg", { en: "Full schematic of the front-end board (KiCad).", tr: "Ön-uç kartının tam şeması (KiCad)." }],
      ["img/hw_pcg_3d.jpg", { en: "Top view of the routed two-layer board.", tr: "Yönlendirilmiş iki katmanlı kartın üstten görünümü." }],
      ["img/pcg_sch.png", { en: "Analog chain: bias → ×23 gain → Sallen-Key LPF (603 Hz, Q = 0.73) → RC → MCP3201 → PMOD.", tr: "Analog zincir: kutuplama → ×23 kazanç → Sallen-Key AGF (603 Hz, Q = 0,73) → RC → MCP3201 → PMOD." }],
      ["img/pcg_sim.png", { en: "Vivado XSim vs. MATLAB on a murmur recording. The difference trace at the bottom is identically zero.", tr: "Bir üfürüm kaydında Vivado XSim ve MATLAB karşılaştırması. Alttaki fark eğrisi tamamen sıfır." }],
      ["img/pcg_seg.png", { en: "S1/S2 envelope with detected peaks (systole red, diastole blue) and the murmur-band envelope.", tr: "Tespit edilen tepelerle S1/S2 zarfı (sistol kırmızı, diyastol mavi) ve üfürüm bandı zarfı." }]
    ],
    featured: true
  },
  {
    id: "radar",
    title: { en: "77 GHz FMCW Radar Processing", tr: "77 GHz FMCW Radar Sinyal İşleme" },
    tagline: {
      en: "From raw DCA1000 ADC captures to clean Range-Doppler maps: MTI, spur removal and a data-adaptive 2-D CA-CFAR over 12 virtual channels.",
      tr: "Ham DCA1000 ADC kayıtlarından temiz Menzil-Doppler haritalarına: MTI, spur bastırma ve 12 sanal kanalda veriye uyarlanır 2B CA-CFAR."
    },
    stack: ["MATLAB", "TI mmWave", "DCA1000EVM", "CFAR", "TDM-MIMO"],
    repo: "FMCW-Radar-Signal-Processing-for-Target-Detection",
    cover: "img/radar.gif",
    kpis: [
      ["9.8 cm", { en: "range resolution", tr: "menzil çözünürlüğü" }],
      ["±7.38 m/s", { en: "unambiguous velocity", tr: "belirsizliksiz hız" }],
      ["37.7 dB", { en: "median target SNR", tr: "medyan hedef SNR" }],
      ["0.5 %", { en: "of the map kept by CFAR", tr: "CFAR'ın tuttuğu harita oranı" }]
    ],
    body: {
      en: [
        "The data was collected in the field at Gebze Technical University. I took part in setting up the radar and capture chain, running the measurement scenarios and labeling each recording, and I contributed ideas for alternative processing methods.",
        "The pipeline reads the interleaved int16 I/Q stream of a TI mmWave radar captured with a DCA1000EVM, rebuilds the cube as samples × RX × TX × chirps × frames without loops, removes DC, applies a range window and a zero-padded range FFT, subtracts the slow-time mean (MTI) and runs a Doppler FFT with an 80 dB Chebyshev window so that a strong reflector's sidelobes do not hide a weak one.",
        "Power is averaged over all 12 virtual channels (3 TX in TDM × 4 RX). Instead of a fixed threshold, the noise floor is estimated per range row from the Doppler median and combined with a per-pixel temporal median that suppresses internal spurs. A 2-D cell-averaging CFAR (guard 2×2, training 8×6, Pfa = 10⁻³) then builds a detection mask; pixels outside it are attenuated rather than deleted, which keeps the micro-Doppler of a walking person's limbs.",
        "The most active segment of a recording is selected automatically from a motion-SNR trace. The same code handles the 60 GHz IWR6843 profile. This work is the basis of my TÜBİTAK 2209-A undergraduate research proposal."
      ],
      tr: [
        "Veriler Gebze Teknik Üniversitesi'nde sahada toplandı. Radar ve kayıt düzeneğinin kurulumunda, ölçüm senaryolarının yürütülmesinde ve her kaydın etiketlenmesinde yer aldım; farklı işleme yöntemleri için de fikir verdim.",
        "İşlem hattı, DCA1000EVM ile kaydedilmiş TI mmWave radarın iç içe int16 I/Q akışını okuyor, küpü döngüsüz olarak örnek × RX × TX × chirp × frame biçiminde kuruyor, DC'yi çıkarıyor, menzil penceresi ve sıfır doldurmalı menzil FFT uyguluyor, yavaş zaman ortalamasını çıkarıyor (MTI) ve güçlü bir yansıtıcının yan loblarının zayıf hedefi örtmemesi için 80 dB'lik Chebyshev pencereli Doppler FFT çalıştırıyor.",
        "Güç, 12 sanal kanalın tamamında (TDM'de 3 TX × 4 RX) ortalanıyor. Sabit eşik yerine, gürültü tabanı her menzil satırı için Doppler medyanından kestiriliyor ve radarın iç spur'larını bastıran piksel bazlı zaman medyanıyla birleştiriliyor. Ardından 2B hücre ortalamalı CFAR (koruma 2×2, eğitim 8×6, Pfa = 10⁻³) bir tespit maskesi oluşturuyor; maske dışındaki pikseller silinmek yerine bastırılıyor, böylece yürüyen bir insanın uzuvlarının mikro-Doppler izi korunuyor.",
        "Kaydın en hareketli bölümü, hareket-SNR eğrisinden otomatik seçiliyor. Aynı kod 60 GHz IWR6843 profilini de destekliyor. Bu çalışma, TÜBİTAK 2209-A lisans araştırma önerimin temelini oluşturuyor."
      ]
    },
    figures: [
      ["img/radar_cmp.png", { en: "Same frames, walking person. Top: Hamming + MTI. Bottom: adaptive noise floor + spur removal + CA-CFAR.", tr: "Aynı frame'ler, yürüyen insan. Üst: Hamming + MTI. Alt: uyarlanır gürültü tabanı + spur bastırma + CA-CFAR." }]
    ],
    featured: true
  },
  {
    id: "wearable",
    title: { en: "nRF5340 Wearable Sensor Platform", tr: "nRF5340 Giyilebilir Sensör Platformu" },
    tagline: {
      en: "Force, analog PPG and pulse-oximeter data streamed together over BLE with zero packet loss. Zephyr firmware plus a desktop monitor.",
      tr: "Kuvvet, analog PPG ve nabız oksimetresi verisi BLE üzerinden sıfır paket kaybıyla birlikte aktarılıyor. Zephyr yazılımı ve masaüstü izleyici."
    },
    stack: ["Zephyr RTOS", "nRF Connect SDK", "BLE", "I2C", "SAADC", "Python"],
    repo: "nRF5340-Wearable-Sensor-Platform",
    cover: "img/wearable_gui.jpg",
    kpis: [
      ["3", { en: "sensors at once", tr: "eş zamanlı sensör" }],
      ["100 Hz", { en: "PPG and MAX30102", tr: "PPG ve MAX30102" }],
      ["0.00 %", { en: "packet loss", tr: "paket kaybı" }],
      ["zbus", { en: "publish/subscribe firmware", tr: "yayınla/abone ol mimarisi" }]
    ],
    body: {
      en: [
        "Built during my Erasmus+ research internship at the Biomedical Engineering Institute of Kaunas University of Technology. An FSR402 force sensor and an HW-827 analog PPG are sampled by the nRF5340's SAADC; a MAX30102 pulse oximeter is read over I2C with a register-level driver.",
        "Acquisition modules publish to a message bus and the BLE and logging consumers subscribe — the architecture of the OpenEarable platform, whose wire format and configuration protocol I reused after analysing it. Sample rates are set per sensor from the PC.",
        "A throughput study showed that the limit is bytes per second, not packets per second; four changes (data-length extension, 2M PHY, larger MTU, batching) removed all loss. I also documented a negative result: a shorter connection interval made things worse. In the same internship I reverse-engineered the undocumented BLE protocol of a commercial PPG kit with Wireshark and USB captures."
      ],
      tr: [
        "Kaunas Teknoloji Üniversitesi Biyomedikal Mühendisliği Enstitüsü'ndeki Erasmus+ araştırma stajımda geliştirildi. FSR402 kuvvet sensörü ve HW-827 analog PPG, nRF5340'ın SAADC'si ile örnekleniyor; MAX30102 nabız oksimetresi register seviyesinde yazdığım bir sürücüyle I2C üzerinden okunuyor.",
        "Veri toplama modülleri bir mesaj yoluna yayın yapıyor, BLE ve kayıt tüketicileri abone oluyor. Bu, analiz ettikten sonra veri formatını ve yapılandırma protokolünü yeniden kullandığım OpenEarable platformunun mimarisi. Örnekleme hızları sensör bazında bilgisayardan ayarlanıyor.",
        "Yaptığım verim çalışması, sınırın saniyedeki paket sayısı değil saniyedeki bayt olduğunu gösterdi; dört değişiklik (veri uzunluğu uzatma, 2M PHY, büyük MTU, paketleme) tüm kaybı giderdi. Olumsuz bir sonucu da belgeledim: daha kısa bağlantı aralığı durumu kötüleştirdi. Aynı stajda ticari bir PPG kitinin belgelenmemiş BLE protokolünü Wireshark ve USB yakalamalarıyla tersine mühendislikle çözdüm."
      ]
    },
    figures: [
      ["img/wear_fsr.jpg", { en: "FSR402 force steps.", tr: "FSR402 kuvvet basamakları." }],
      ["img/wear_ppg.jpg", { en: "HW-827 analog PPG.", tr: "HW-827 analog PPG." }],
      ["img/wear_max.jpg", { en: "MAX30102 red / IR PPG.", tr: "MAX30102 kırmızı / IR PPG." }]
    ],
    featured: true
  },
  {
    id: "polaris",
    title: { en: "Polaris Voice Assistant & hand3d", tr: "Polaris Sesli Asistan ve hand3d" },
    tagline: {
      en: "An offline-first desktop assistant (~14 500 lines of Python) and a gesture-controlled holographic 3D viewer it can drive.",
      tr: "Çevrimdışı öncelikli bir masaüstü asistanı (~14 500 satır Python) ve onun yönetebildiği, el hareketiyle kontrol edilen holografik 3D görüntüleyici."
    },
    stack: ["Python", "faster-whisper", "Ollama", "ONNX Runtime", "PySide6", "MediaPipe", "OpenGL"],
    repo: "Polaris-Jarvis-Assistant",
    repo2: "hand3d-Holographic-Viewer",
    cover: "img/h3d_point.jpg",
    kpis: [
      ["~0 ms", { en: "rule cascade for common commands", tr: "sık komutlar için kural zinciri" }],
      ["46", { en: "skills", tr: "beceri" }],
      ["4–6 s", { en: "CPU scene analysis", tr: "CPU ile sahne analizi" }],
      ["0", { en: "cloud calls needed", tr: "gerekli bulut çağrısı" }]
    ],
    body: {
      en: [
        "Polaris listens for a wake word, transcribes with Whisper on the GPU and resolves most sentences instantly with a cascade of rule layers. Only unknown requests reach a local LLM (Qwen3-4B via Ollama), which returns a JSON plan over 46 skills; plans that claim an action without performing one are rejected. When it cannot do something it offers to learn, storing safe data-only recipes.",
        "Its vision pipeline runs on the CPU: tiled YOLOX-S and YuNet for crowded scenes, a pose model, expression and clothing colour per person, and a vision-language model whose claims are cross-checked against the measured pose. Faces are described, never identified. A full-screen Qt interface can be driven by voice or by hand gestures, and a GNOME Shell extension makes it work on Wayland.",
        "hand3d is the gesture viewer: pinch to rotate, two hands to move and scale, open palm to explode an assembly, point to select a part and measure it with real-world scale, clip-plane section views — all over the live camera image."
      ],
      tr: [
        "Polaris bir uyandırma kelimesini dinliyor, Whisper ile GPU'da yazıya döküyor ve cümlelerin çoğunu kural katmanlarından oluşan bir zincirle anında çözüyor. Yalnızca bilinmeyen istekler yerel bir LLM'ye (Ollama ile Qwen3-4B) gidiyor; LLM 46 beceri üzerinde bir JSON plan döndürüyor, bir eylemi yaptığını iddia edip yapmayan planlar reddediliyor. Bir işi yapamadığında öğrenmeyi teklif ediyor ve güvenli, yalnızca veri içeren tarifler saklıyor.",
        "Görüntü işleme hattı CPU'da çalışıyor: kalabalık sahneler için döşemeli YOLOX-S ve YuNet, poz modeli, kişi başına ifade ve kıyafet rengi, ve iddiaları ölçülen pozla çapraz kontrol edilen bir görsel-dil modeli. Yüzler betimleniyor, asla kimliklendirilmiyor. Tam ekran Qt arayüzü sesle ya da el hareketleriyle yönetilebiliyor; bir GNOME Shell eklentisi Wayland'de çalışmasını sağlıyor.",
        "hand3d el hareketiyle çalışan görüntüleyici: çimdikle döndür, iki elle taşı ve ölçekle, avuç açarak montajı patlat, parmakla bir parçayı seç ve gerçek ölçekte ölç, kesit düzlemi görünümleri — hepsi canlı kamera görüntüsünün üzerinde."
      ]
    },
    figures: [
      ["img/h3d_explode.jpg", { en: "Exploded assembly with part names and sizes.", tr: "Parça adları ve boyutlarıyla patlatılmış montaj." }],
      ["img/h3d_point.jpg", { en: "Pointing at a part to select it.", tr: "Parmakla parça seçimi." }],
      ["img/h3d_measure.jpg", { en: "Measurement mode on a scanned mesh.", tr: "Taranmış bir ağ üzerinde ölçüm modu." }]
    ],
    featured: true
  },
  {
    id: "watch",
    status: { en: "In progress", tr: "Devam ediyor" },
    title: { en: "ESP32-S3 RF Learning Watch", tr: "ESP32-S3 RF Öğrenme Saati" },
    tagline: {
      en: "A wrist-worn ESP32-S3 device with Sub-GHz (CC1101), IR, Wi-Fi and BLE in a 41 × 41 × 16 mm printed case — for studying RF on my own devices and network.",
      tr: "41 × 41 × 16 mm baskı kasada Sub-GHz (CC1101), IR, Wi-Fi ve BLE içeren, bileğe takılan bir ESP32-S3 cihazı — RF'yi kendi cihazlarım ve ağım üzerinde çalışmak için."
    },
    stack: ["ESP32-S3", "PlatformIO", "CC1101", "OpenSCAD", "Python"],
    cover: "img/watch_assembly.jpg",
    model: { src: "models/watch_body.stl", caption: { en: "Printable watch body (STL generated from the layout script). Drag to rotate.", tr: "Basılabilir saat gövdesi (yerleşim betiğinden üretilen STL). Döndürmek için sürükleyin." } },
    demo: { src: "lab/watch.html", caption: { en: "The watch firmware's interface, running in the browser. Try the buttons.", tr: "Saat yazılımının arayüzü, tarayıcıda çalışıyor. Butonları deneyin." } },
    kpis: [
      ["41 mm", { en: "case, 20 mm strap", tr: "kasa, 20 mm kayış" }],
      ["4", { en: "radios: Sub-GHz, IR, Wi-Fi, BLE", tr: "radyo: Sub-GHz, IR, Wi-Fi, BLE" }],
      ["1", { en: "layout script drives every drawing and the case", tr: "yerleşim betiği tüm çizimleri ve kasayı üretiyor" }],
      ["6", { en: "hardware bring-up tests", tr: "donanım devreye alma testi" }]
    ],
    body: {
      en: [
        "The watch is built without a custom PCB: off-the-shelf modules (XIAO ESP32-S3, CC1101, SSD1306 OLED, IR receiver and LED driver) are wired on a 14 × 14 perfboard and stacked over a 200 mAh LiPo. Every dimension, position and net lives in one Python file; a render script turns it into the block diagram, pin map, cross-section, placement drawings, an OpenSCAD case and the 3D views on this page.",
        "Firmware is PlatformIO/Arduino with a watch face, three-button menu and modular apps. Each peripheral has its own bring-up test (bus scan, OLED and buttons, IR receive, CC1101 RSSI, LittleFS, battery). The apps are analysis-only and limited to my own devices: spectrum and RSSI views, IR decoding and Wi-Fi deauthentication-attack detection."
      ],
      tr: [
        "Saat özel PCB olmadan yapılıyor: hazır modüller (XIAO ESP32-S3, CC1101, SSD1306 OLED, IR alıcı ve LED sürücü) 14 × 14 delikli karta tellenip 200 mAh LiPo'nun üzerine yerleşiyor. Tüm ölçüler, konumlar ve bağlantılar tek bir Python dosyasında; bir çizim betiği bunu blok şemaya, pin haritasına, kesite, yerleşim çizimlerine, OpenSCAD kasaya ve bu sayfadaki 3D görünümlere dönüştürüyor.",
        "Yazılım PlatformIO/Arduino; saat ekranı, üç butonlu menü ve modüler uygulamalar var. Her çevre birimin kendi devreye alma testi bulunuyor (veri yolu taraması, OLED ve butonlar, IR alma, CC1101 RSSI, LittleFS, pil). Uygulamalar yalnızca analiz amaçlı ve kendi cihazlarımla sınırlı: spektrum ve RSSI görünümleri, IR çözme ve Wi-Fi deauthentication saldırısı tespiti."
      ]
    },
    figures: [
      ["img/watch_exploded.jpg", { en: "Exploded view: case, display, perfboard stack, battery, back cover.", tr: "Patlatılmış görünüm: kasa, ekran, delikli kart katmanı, pil, arka kapak." }],
      ["img/watch_block.jpg", { en: "Block diagram generated from the layout script.", tr: "Yerleşim betiğinden üretilen blok şema." }],
      ["img/watch_case.jpg", { en: "Case render.", tr: "Kasa görseli." }]
    ],
    featured: true
  }
];

/* Boards shown with an interactive 3D viewer on the portfolio page */
const BOARDS = [
  { title: "Smart Noise Monitor — MSP430 board", repo: "MSP430-Smart-Noise-Monitor", model: "models/noise.glb",
    figs: [["img/hw_noise_iso.jpg", { en: "3D render", tr: "3D görünüm" }], ["img/hw_sch_noise.jpg", { en: "Schematic (Altium)", tr: "Şema (Altium)" }]] },
  { title: "ATtiny45 IR remote", repo: "ATtiny45-IR-Remote-Control", model: "models/attiny.glb",
    figs: [["img/hw_attiny_iso.jpg", { en: "3D render", tr: "3D görünüm" }]] }
];

const SMALL_PROJECTS = [
  { title: "ATtiny45 IR Remote", repo: "ATtiny45-IR-Remote-Control", stack: "AVR · Altium",
    text: { en: "NEC protocol, 38 kHz carrier from a hardware timer, power-down sleep with pin-change wake-up. 450 bytes of flash.",
            tr: "NEC protokolü, donanım zamanlayıcısıyla 38 kHz taşıyıcı, pin kesmesiyle uyanan derin uyku. 450 bayt flash." } },
  { title: "Bluetooth RSSI Distance Meter", repo: "Bluetooth-RSSI-Based-Distance-Measurement-System", stack: "MSP430 · HC-05",
    text: { en: "Interrupt-driven UART, target-MAC filtering and a log-distance path-loss model on a 16×2 LCD.",
            tr: "Kesme tabanlı UART, hedef MAC filtreleme ve 16×2 LCD'de log-mesafe yol kaybı modeli." } },
  { title: "Smart Noise Monitor", repo: "MSP430-Smart-Noise-Monitor", stack: "MSP430 · Altium",
    text: { en: "1 kHz timer-driven sampling, mean-square level, two-level alarm state machine and Bluetooth logging.",
            tr: "1 kHz zamanlayıcı tabanlı örnekleme, ortalama kare seviye, iki seviyeli alarm durum makinesi ve Bluetooth kaydı." } },
  { title: "DTMF Vehicle Tracker", repo: "DTMF-Controlled-Vehicle-Tracker", stack: "Arduino Mega · SIM808",
    text: { en: "Call it and use keypad tones: GPS link, cell identity and IMSI/IMEI by SMS; filtered telemetry to ThingSpeak.",
            tr: "Arayıp tuş tonlarıyla kullanın: SMS ile GPS bağlantısı, hücre kimliği ve IMSI/IMEI; filtrelenmiş telemetri ThingSpeak'e." } },
  { title: "PPG vs. Contact Force", repo: "PPG-LDC1612-Contact-Force-Monitor", stack: "nRF5340 · LDC1612 · BLE",
    text: { en: "Two inductive force channels and a reverse-engineered BLE PPG kit on one time axis, to study how pressure changes signal quality.",
            tr: "İki endüktif kuvvet kanalı ve tersine mühendislikle çözülmüş BLE PPG kiti tek zaman ekseninde; basıncın sinyal kalitesine etkisi." } },
];

const EXPERIENCE = [
  { when: { en: "Jul – Sep 2026", tr: "Tem – Eyl 2026" },
    role: { en: "Erasmus+ Research Intern, Biomedical Signal Processing", tr: "Erasmus+ Araştırma Stajyeri, Biyomedikal Sinyal İşleme" },
    org: "Kaunas University of Technology — Biomedical Engineering Institute · Kaunas, LT",
    points: { en: ["Reverse-engineered the proprietary BLE protocols of commercial PPG sensor kits (Wireshark, Bluetooth sniffer) for direct data acquisition without vendor software.",
                   "Zephyr RTOS firmware on the nRF5340: register-level I2C drivers (MAX30102, LDC1612), zbus architecture, optimised BLE throughput.",
                   "PyQt5 desktop tools for real-time multi-channel acquisition and PPG signal-quality analysis."],
              tr: ["Ticari PPG sensör kitlerinin özel BLE protokollerini (Wireshark, Bluetooth sniffer) üretici yazılımı olmadan veri alabilmek için tersine mühendislikle çözdüm.",
                   "nRF5340 üzerinde Zephyr RTOS yazılımı: register seviyesinde I2C sürücüleri (MAX30102, LDC1612), zbus mimarisi, optimize BLE veri akışı.",
                   "Gerçek zamanlı çok kanallı veri toplama ve PPG sinyal kalitesi analizi için PyQt5 masaüstü araçları."] } },
  { when: { en: "Aug – Sep 2025", tr: "Ağu – Eyl 2025" },
    role: { en: "Software Development Intern", tr: "Yazılım Geliştirme Stajyeri" },
    org: "Sinerji Bilişim Danışmanlık · Istanbul, TR",
    points: { en: ["Built a VCL module for medical data tracking in Delphi / RAD Studio 11.",
                   "Full-cycle CRUD against Oracle PL/SQL with parameterised queries."],
              tr: ["Delphi / RAD Studio 11 ile tıbbi veri takibi için VCL modülü geliştirdim.",
                   "Oracle PL/SQL üzerinde parametrik sorgularla tam döngülü CRUD işlemleri."] } },
  { when: { en: "Jan – Jul 2024", tr: "Oca – Tem 2024" },
    role: { en: "Erasmus+ Exchange Student, Electronics Engineering", tr: "Erasmus+ Değişim Öğrencisi, Elektronik Mühendisliği" },
    org: "Vilnius Gediminas Technical University · Vilnius, LT",
    points: { en: [], tr: [] } }
];

const SKILLS = [
  [{ en: "Languages", tr: "Diller" }, "Embedded C · C/C++ · SystemVerilog · MATLAB · Python · Assembly · SQL"],
  [{ en: "Platforms", tr: "Platformlar" }, "nRF5340 · STM32 · ARM Cortex-M · MSP430 · AVR · Artix-7 · TI mmWave"],
  [{ en: "Protocols & RTOS", tr: "Protokoller & RTOS" }, "Zephyr · nRF Connect SDK · BLE · I2C · SPI · UART · AXI4-Stream"],
  [{ en: "EDA & tools", tr: "EDA & araçlar" }, "Vivado · KiCad · Altium · STM32CubeIDE · J-Link · Wireshark · Git"]
];
