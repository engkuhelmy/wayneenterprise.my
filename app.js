// Wayne Enterprises — Corporate Web App & PWA Controller
// Owner / Executive Chairman: Engku Helmy (wayneenterprise.my)

const CONTACT_EMAIL = 'executive@wayneenterprise.my'; // Update with your preferred corporate email
const FORMSPREE_ENDPOINT = ''; // Optional: paste 'https://formspree.io/f/your-id' to enable direct form POST

const TRANSLATIONS = {
  ms: {
    'nav.divisions': 'Divisyen',
    'nav.cyber': 'Cyber Defense',
    'nav.archives': 'Arkib Projek',
    'nav.media': 'Bilik Media',
    'nav.signal': 'Hantar Isyarat',
    'nav.install': 'Pasang App',
    'hero.badge': 'Menara Wayne • Pengerusi Eksekutif: Engku Helmy',
    'hero.titleStart': 'Merangka Masa Depan',
    'hero.titleHighlight': 'Teknologi, Pertahanan & Ketahanan Bandar.',
    'hero.subtitle': 'Diterajui oleh Engku Helmy. Wayne Enterprises menggabungkan kejuruteraan taktikal, kecerdasan buatan (AI), rangkaian IoT pintar, dan perisai siber korporat bertaraf global.',
    'hero.ctaPrimary': 'Akses Arkib Projek',
    'hero.ctaSecondary': 'Hubungi Makmal',
    'metrics.divisions': 'Divisyen Strategik',
    'metrics.shield': 'Perisai Siber Korporat',
    'metrics.uptime': 'Integriti SOC 24/7',
    'metrics.ops': 'wayneenterprise.my',
    'divisions.eyebrow': 'Ekosistem Konglomerat',
    'divisions.title': 'Divisyen Strategik Wayne',
    'divisions.lead': 'Lima teras operasi bersepadu yang memacu penyelidikan termaju, keselamatan digital, dan ketahanan infrastruktur bandar.',
    'divisions.d1.title': 'WayneTech & Applied Sciences',
    'divisions.d1.desc': 'Penyelidikan bahan komposit berprestasi tinggi, prototaip taktikal, dan kejuruteraan mobiliti masa depan.',
    'divisions.d2.title': 'Batcomputer & Teras AI Wayne',
    'divisions.d2.desc': 'Analitik forensik masa nyata, pemodelan ancaman, automasi operasi, dan sistem sokongan keputusan korporat.',
    'divisions.d3.title': 'Rangkaian Sensor & Telemetri Gotham',
    'divisions.d3.desc': 'Infrastruktur bandar pintar, pengangkutan bersepadu, dan sistem amaran awal berpandukan telemetri masa nyata.',
    'divisions.d4.title': 'Wayne Cyber Defense & Kriptografi',
    'divisions.d4.desc': 'Perisai siber korporat 4 lapisan yang merangkumi pengukuhan pelayan, tadbir urus kriptografi, perlindungan AI, dan keselamatan rangkaian IoT.',
    'divisions.d5.title': 'Wayne Foundation',
    'divisions.d5.desc': 'Inisiatif kelestarian, pemulihan komuniti bandar, biasiswa kejuruteraan, dan dana penyelidikan sains terbuka.',
    'cyber.eyebrow': 'Wayne Cyber Defense',
    'cyber.title': 'Perisai Siber Korporat 4 Lapisan',
    'cyber.lead': 'Melindungi aset digital kritikal, infrastruktur pelayan, dan integriti rangkaian daripada ancaman siber moden melalui seni bina keselamatan berlapis.',
    'cyber.l1.title': 'Pengukuhan Infrastruktur & Pelayan',
    'cyber.l1.desc': 'Pertahanan aktif terhadap pencerobohan rangkaian, mitigasi DDoS berskala besar, dan pengasingan zero-trust.',
    'cyber.l2.title': 'Kriptografi & Tadbir Urus Data',
    'cyber.l2.desc': 'Penyulitan hujung-ke-hujung (AES-256 / Post-Quantum Ready) dan pengesahan integriti data korporat.',
    'cyber.l3.title': 'Perlindungan AI & Ejen Autonomi',
    'cyber.l3.desc': 'Kawalan akses API ketat, pengesanan suntikan prompt, dan pemantauan anomali masa nyata pada teras Batcomputer.',
    'cyber.l4.title': 'Keselamatan Rangkaian IoT',
    'cyber.l4.desc': 'Pengasingan segmen rangkaian sensor bandar pintar bagi memastikan sifar ketirisan telemetri.',
    'cyber.status': 'STATUS SISTEM: OPTIMAL // ENKRIPSI AKTIF',
    'cyber.socDesc': 'Pusat Operasi Keselamatan (SOC) Wayne Enterprises memantau integriti rangkaian 24/7 dengan tindak balas insiden automatik.',
    'cyber.m1': 'Kriptografi',
    'cyber.m2': 'Akses Rangkaian',
    'cyber.m3': 'Pemantauan',
    'archives.eyebrow': 'Fail Sulit Applied Sciences',
    'archives.title': 'Arkib Projek Ikonik',
    'archives.fAll': 'Semua',
    'archives.fApplied': 'Applied Sciences',
    'archives.fIot': 'IoT & Sonar',
    'archives.fEnergy': 'Tenaga & Aeroangkasa',
    'archives.viewDossier': 'Lihat Dossier →',
    'projects.tumbler.title': 'Project Tumbler',
    'projects.tumbler.desc': 'Kenderaan taktikal berperisai dengan sistem lompatan enjin jet dan keupayaan mod senyap (stealth) untuk operasi kritikal.',
    'projects.tumbler.status': 'PROTOTIP AKTIF',
    'projects.sonar.title': 'Project Sonar',
    'projects.sonar.desc': 'Rangkaian pemetaan akustik frekuensi tinggi yang menjana visualisasi 3D masa nyata untuk pemantauan taktikal.',
    'projects.sonar.status': 'DIAWASI KETAT',
    'projects.fusion.title': 'Clean Fusion Reactor',
    'projects.fusion.desc': 'Reaktor tenaga bersih tanpa pelepasan karbon yang direka untuk membekalkan kuasa mampan berskala bandar.',
    'projects.fusion.status': 'PENYELIDIKAN TENAGA',
    'projects.memcloth.title': 'Memory Cloth & Kevlar Bi-Weave',
    'projects.memcloth.desc': 'Fabrik pintar berpandukan arus elektrik yang membentuk struktur tegar aerodinamik serta perisai ringan kalis impak.',
    'projects.memcloth.status': 'SEDIA PENGELUARAN',
    'projects.thebat.title': 'The Bat (Aerospace VTOL)',
    'projects.thebat.desc': 'Pesawat mikro-taktikal berlepas menegak (VTOL) yang direka khusus untuk kelincahan tinggi di ruang udara bandar padat.',
    'projects.thebat.status': 'UJIAN PENERBANGAN',
    'media.eyebrow': 'Galeri Fasiliti & Korporat',
    'media.title': 'Bilik Media Wayne',
    'media.lead': 'Akses visual rasmi ibu pejabat Menara Wayne, makmal penyelidikan Applied Sciences, dan pusat operasi siber korporat.',
    'media.m1.title': 'Menara Wayne (HQ)',
    'media.m1.desc': 'Pusat pentadbiran eksekutif dan ibu pejabat strategik global.',
    'media.m2.title': 'Makmal R&D WayneTech',
    'media.m2.desc': 'Pembangunan bahan komposit, turbin aeroangkasa, dan prototaip taktikal.',
    'media.m3.title': 'Pusat Operasi Siber (SOC)',
    'media.m3.desc': 'Pemantauan ancaman siber dan integriti kriptografi masa nyata.',
    'signal.eyebrow': 'Komunikasi Sulit',
    'signal.title': 'Hantar Isyarat (The Signal)',
    'signal.lead': 'Hubungi pejabat Pengerusi Eksekutif, Engku Helmy, untuk rundingan teknologi, keselamatan siber, atau kerjasama strategik.',
    'signal.nameLabel': 'Nama / Organisasi',
    'signal.namePlaceholder': 'Contoh: Lucius Fox / Gotham Tech',
    'signal.emailLabel': 'E-mel Korporat',
    'signal.emailPlaceholder': 'nama@organisasi.com',
    'signal.divisionLabel': 'Divisyen Sasaran',
    'signal.msgLabel': 'Mesej / Taklimat Misi',
    'signal.msgPlaceholder': 'Nyatakan keperluan teknologi, pertahanan siber, atau cadangan kerjasama anda...',
    'signal.submit': 'Aktifkan Isyarat',
    'footer.copy': '© 2026 Wayne Enterprises. Diterajui oleh Engku Helmy. Hak Cipta Terpelihara.',
    'footer.top': 'Ke Atas ↑',
    'mobile.home': 'Utama',
    'mobile.divisions': 'Divisyen',
    'mobile.cyber': 'Siber',
    'mobile.archives': 'Arkib',
    'mobile.signal': 'Isyarat',
    'modal.signalTag': 'TRANSMISI DISULITKAN',
    'modal.signalTitle': 'Isyarat Diterima',
    'modal.signalDesc': 'Taklimat anda telah direkodkan untuk Pejabat Pengerusi Eksekutif, Engku Helmy.',
    'modal.mailtoBtn': 'Hantar Terus Melalui E-mel (mailto)',
    'modal.closeBtn': 'Tutup'
  },
  en: {
    'nav.divisions': 'Divisions',
    'nav.cyber': 'Cyber Defense',
    'nav.archives': 'Project Archives',
    'nav.media': 'Media Room',
    'nav.signal': 'Send Signal',
    'nav.install': 'Install App',
    'hero.badge': 'Wayne Tower • Executive Chairman: Engku Helmy',
    'hero.titleStart': 'Architecting the Future of',
    'hero.titleHighlight': 'Technology, Defense & Urban Resilience.',
    'hero.subtitle': 'Led by Engku Helmy. Wayne Enterprises unites tactical engineering, artificial intelligence (AI), smart city IoT, and global corporate cyber defense.',
    'hero.ctaPrimary': 'Access Project Archives',
    'hero.ctaSecondary': 'Contact Applied Sciences',
    'metrics.divisions': 'Strategic Divisions',
    'metrics.shield': 'Corporate Cyber Shield',
    'metrics.uptime': '24/7 SOC Integrity',
    'metrics.ops': 'wayneenterprise.my',
    'divisions.eyebrow': 'Conglomerate Ecosystem',
    'divisions.title': 'Wayne Strategic Divisions',
    'divisions.lead': 'Five integrated operating pillars advancing applied research, digital security, and resilient urban infrastructure.',
    'divisions.d1.title': 'WayneTech & Applied Sciences',
    'divisions.d1.desc': 'Advanced composite materials research, tactical prototyping, and next-generation mobility engineering.',
    'divisions.d2.title': 'Batcomputer & Wayne AI Core',
    'divisions.d2.desc': 'Real-time forensic analytics, threat modeling, operational automation, and executive decision systems.',
    'divisions.d3.title': 'Gotham Sensor & Telemetry Grid',
    'divisions.d3.desc': 'Smart city IoT architecture unifying environmental sensors, intelligent transit, and early-warning telemetry.',
    'divisions.d4.title': 'Wayne Cyber Defense & Cryptography',
    'divisions.d4.desc': '4-layer corporate cyber shield covering server hardening, cryptographic governance, AI protection, and IoT network security.',
    'divisions.d5.title': 'Wayne Foundation',
    'divisions.d5.desc': 'Sustainability initiatives, urban community renewal, engineering fellowships, and open science research grants.',
    'cyber.eyebrow': 'Wayne Cyber Defense',
    'cyber.title': '4-Layer Corporate Cyber Shield',
    'cyber.lead': 'Safeguarding critical digital assets, server infrastructure, and network integrity against modern cyber threats through defense-in-depth.',
    'cyber.l1.title': 'Infrastructure & Server Hardening',
    'cyber.l1.desc': 'Active intrusion defense, large-scale DDoS mitigation, and strict zero-trust segmentation.',
    'cyber.l2.title': 'Cryptography & Data Governance',
    'cyber.l2.desc': 'End-to-end encryption (AES-256 / Post-Quantum Ready) and verifiable corporate data integrity.',
    'cyber.l3.title': 'AI & Autonomous Agent Protection',
    'cyber.l3.desc': 'Strict API access governance, prompt-injection defense, and real-time anomaly monitoring on the Batcomputer core.',
    'cyber.l4.title': 'IoT Network Security',
    'cyber.l4.desc': 'Isolated smart-sensor network enclaves ensuring zero telemetry leakage across urban nodes.',
    'cyber.status': 'SYSTEM STATUS: OPTIMAL // ENCRYPTION ACTIVE',
    'cyber.socDesc': 'Wayne Enterprises Security Operations Center (SOC) monitors network integrity 24/7 with automated incident response.',
    'cyber.m1': 'Cryptography',
    'cyber.m2': 'Network Access',
    'cyber.m3': 'Monitoring',
    'archives.eyebrow': 'Applied Sciences Classified Files',
    'archives.title': 'Iconic Project Archives',
    'archives.fAll': 'All',
    'archives.fApplied': 'Applied Sciences',
    'archives.fIot': 'IoT & Sonar',
    'archives.fEnergy': 'Energy & Aerospace',
    'archives.viewDossier': 'View Dossier →',
    'projects.tumbler.title': 'Project Tumbler',
    'projects.tumbler.desc': 'Armored tactical bridging vehicle equipped with jet-assisted jump thrusters and low-signature stealth drive.',
    'projects.tumbler.status': 'ACTIVE PROTOTYPE',
    'projects.sonar.title': 'Project Sonar',
    'projects.sonar.desc': 'High-frequency acoustic mapping network generating real-time 3D spatial visualization for tactical oversight.',
    'projects.sonar.status': 'RESTRICTED ACCESS',
    'projects.fusion.title': 'Clean Fusion Reactor',
    'projects.fusion.desc': 'Zero-carbon clean fusion power core engineered to deliver sustainable city-scale electrical output.',
    'projects.fusion.status': 'ENERGY RESEARCH',
    'projects.memcloth.title': 'Memory Cloth & Kevlar Bi-Weave',
    'projects.memcloth.desc': 'Current-reactive smart fabric that locks into rigid aerodynamic geometry paired with lightweight impact-resistant armor.',
    'projects.memcloth.status': 'PRODUCTION READY',
    'projects.thebat.title': 'The Bat (Aerospace VTOL)',
    'projects.thebat.desc': 'Micro-tactical vertical takeoff and landing craft engineered for agile navigation through dense urban canyons.',
    'projects.thebat.status': 'FLIGHT TESTING',
    'media.eyebrow': 'Facilities & Corporate Gallery',
    'media.title': 'Wayne Media Room',
    'media.lead': 'Official visuals from Wayne Tower headquarters, Applied Sciences R&D laboratories, and our corporate cyber operations center.',
    'media.m1.title': 'Wayne Tower (HQ)',
    'media.m1.desc': 'Executive administration center and global strategic headquarters.',
    'media.m2.title': 'WayneTech R&D Lab',
    'media.m2.desc': 'Composite materials engineering, aerospace turbines, and tactical prototyping.',
    'media.m3.title': 'Cyber Operations Center (SOC)',
    'media.m3.desc': 'Real-time cyber threat monitoring and cryptographic integrity command.',
    'signal.eyebrow': 'Encrypted Communications',
    'signal.title': 'Send Signal (The Signal)',
    'signal.lead': 'Contact the office of Executive Chairman Engku Helmy for technology advisory, cyber defense, or strategic partnerships.',
    'signal.nameLabel': 'Name / Organization',
    'signal.namePlaceholder': 'e.g. Lucius Fox / Gotham Tech',
    'signal.emailLabel': 'Corporate Email',
    'signal.emailPlaceholder': 'name@organization.com',
    'signal.divisionLabel': 'Target Division',
    'signal.msgLabel': 'Message / Mission Brief',
    'signal.msgPlaceholder': 'Describe your technology, cyber defense, or strategic partnership requirements...',
    'signal.submit': 'Activate Signal',
    'footer.copy': '© 2026 Wayne Enterprises. Led by Engku Helmy. All Rights Reserved.',
    'footer.top': 'Back to Top ↑',
    'mobile.home': 'Home',
    'mobile.divisions': 'Divisions',
    'mobile.cyber': 'Cyber',
    'mobile.archives': 'Archives',
    'mobile.signal': 'Signal',
    'modal.signalTag': 'ENCRYPTED TRANSMISSION',
    'modal.signalTitle': 'Signal Received',
    'modal.signalDesc': 'Your brief has been logged for the Office of Executive Chairman Engku Helmy.',
    'modal.mailtoBtn': 'Send Directly via Email (mailto)',
    'modal.closeBtn': 'Close'
  }
};

const DOSSIERS = {
  tumbler: {
    code: 'KOD: TUMBLER-01 // APPLIED SCIENCES',
    ms: {
      title: 'Project Tumbler',
      summary: 'Direka asalnya sebagai kenderaan jambatan taktikal berperisai dengan sistem pendorong jet belakang untuk rentasan halangan bandar serta mod elektrik senyap.',
      specs: [
        ['DIVISYEN', 'WayneTech & Applied Sciences'],
        ['PERISAI', 'Komposit Seramik-Titanium Modular'],
        ['PROPULSI', 'V8 Hibrid + Pendorong Jet Taktikal'],
        ['STATUS', 'Prototip Aktif — Kelulusan Tahap 4']
      ]
    },
    en: {
      title: 'Project Tumbler',
      summary: 'Originally engineered as an armored tactical bridging vehicle featuring rear jet-assisted jump propulsion and a silent electric stealth mode.',
      specs: [
        ['DIVISION', 'WayneTech & Applied Sciences'],
        ['ARMOR', 'Modular Ceramic-Titanium Composite'],
        ['PROPULSION', 'Hybrid V8 + Tactical Jet Thruster'],
        ['STATUS', 'Active Prototype — Clearance Level 4']
      ]
    }
  },
  sonar: {
    code: 'KOD: SONAR-NET // IOT & TELEMETRY',
    ms: {
      title: 'Project Sonar',
      summary: 'Algoritma pemetaan akustik frekuensi tinggi yang menukar pantulan gelombang bunyi kepada peta struktur 3D masa nyata dengan tadbir urus privasi ketat.',
      specs: [
        ['DIVISYEN', 'Applied Sciences & Gotham IoT'],
        ['RESOLUSI', 'Pemetaan 3D Sub-Sentimeter Masa Nyata'],
        ['KAWALAN', 'Kunci Kriptografi Dwi-Pengesahan'],
        ['STATUS', 'Diawasi Ketat — Akses Eksekutif']
      ]
    },
    en: {
      title: 'Project Sonar',
      summary: 'High-frequency acoustic mapping architecture converting signal reflections into real-time 3D structural telemetry under strict governance controls.',
      specs: [
        ['DIVISION', 'Applied Sciences & Gotham IoT'],
        ['RESOLUTION', 'Real-Time Sub-Centimeter 3D Mesh'],
        ['GOVERNANCE', 'Dual-Key Cryptographic Authorization'],
        ['STATUS', 'Strictly Monitored — Executive Access']
      ]
    }
  },
  fusion: {
    code: 'KOD: FUSION-CORE // WAYNE ENERGY',
    ms: {
      title: 'Clean Fusion Reactor',
      summary: 'Teras fusi magnetik berkecekapan tinggi yang menghasilkan tenaga bersih tanpa pelepasan karbon untuk menyokong grid kuasa bandar berskala besar.',
      specs: [
        ['DIVISYEN', 'Wayne Energy & Sustainability'],
        ['PELEPASAN', 'Sifar Karbon / Sifar Sisa Radioaktif Jangka Panjang'],
        ['KAPASITI', 'Bekalan Kuasa Grid Metropolis'],
        ['STATUS', 'Penyelidikan Tenaga — Fasa Pengesahan']
      ]
    },
    en: {
      title: 'Clean Fusion Reactor',
      summary: 'High-efficiency magnetic confinement fusion core engineered to supply zero-carbon, city-scale sustainable electricity.',
      specs: [
        ['DIVISION', 'Wayne Energy & Sustainability'],
        ['EMISSIONS', 'Zero Carbon / Zero Long-Lived Waste'],
        ['OUTPUT', 'Metropolis Grid-Scale Generation'],
        ['STATUS', 'Energy Research — Validation Phase']
      ]
    }
  },
  memcloth: {
    code: 'KOD: MEM-CLOTH // WAYNETECH',
    ms: {
      title: 'Memory Cloth & Kevlar Bi-Weave',
      summary: 'Fabrik pintar berasaskan polimer memori yang mengeras serta-merta apabila dialirkan arus elektrik, digabungkan dengan tenunan Kevlar bi-weave kalis impak.',
      specs: [
        ['DIVISYEN', 'WayneTech Materials Lab'],
        ['TINDAK BALAS', '< 40ms Pengaktifan Arus Rendah'],
        ['KETAHANAN', 'Kalis Impak & Fleksibel Ringan'],
        ['STATUS', 'Sedia Pengeluaran — Standard Industri']
      ]
    },
    en: {
      title: 'Memory Cloth & Kevlar Bi-Weave',
      summary: 'Electro-reactive polymer fabric that locks into rigid aerodynamic form on low-voltage activation, paired with lightweight impact-resistant Kevlar bi-weave.',
      specs: [
        ['DIVISION', 'WayneTech Materials Lab'],
        ['RESPONSE', '< 40ms Low-Current Rigidification'],
        ['PROTECTION', 'Lightweight Impact-Resistant Matrix'],
        ['STATUS', 'Production Ready — Industrial Grade']
      ]
    }
  },
  thebat: {
    code: 'KOD: VTOL-BAT // WAYNE AEROSPACE',
    ms: {
      title: 'The Bat (Aerospace VTOL)',
      summary: 'Pesawat mikro-taktikal VTOL dengan rotor terbenam dwi-vektor dan sistem autopilot AI untuk navigasi tepat di ruang udara bandar padat.',
      specs: [
        ['DIVISYEN', 'Wayne Aerospace'],
        ['KONFIGURASI', 'VTOL Dwi-Rotor Terbenam + Autopilot AI'],
        ['OPERASI', 'Navigasi Ruang Udara Bandar Padat'],
        ['STATUS', 'Ujian Penerbangan — Prototip Generasi 2']
      ]
    },
    en: {
      title: 'The Bat (Aerospace VTOL)',
      summary: 'Micro-tactical VTOL aircraft featuring dual shrouded vector rotors and AI-assisted flight stabilization for dense urban airspace.',
      specs: [
        ['DIVISION', 'Wayne Aerospace'],
        ['ARCHITECTURE', 'Dual Shrouded VTOL + AI Autopilot'],
        ['MISSION', 'Dense Urban Canyon Navigation'],
        ['STATUS', 'Flight Testing — Gen-2 Prototype']
      ]
    }
  }
};

let currentLang = localStorage.getItem('wayne-lang') || 'ms';

function applyLanguage(lang) {
  currentLang = lang === 'en' ? 'en' : 'ms';
  localStorage.setItem('wayne-lang', currentLang);
  document.documentElement.lang = currentLang;

  const dict = TRANSLATIONS[currentLang];
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) el.textContent = dict[key];
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (dict[key]) el.setAttribute('placeholder', dict[key]);
  });

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.lang === currentLang);
  });
}

// Language Switcher
document.querySelectorAll('.lang-btn').forEach((btn) => {
  btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
});

// Archive Filtering
const filterBtns = document.querySelectorAll('.filter-btn');
const archiveCards = document.querySelectorAll('.archive-card');

filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const filter = btn.dataset.filter;
    filterBtns.forEach((b) => b.classList.toggle('active', b === btn));
    archiveCards.forEach((card) => {
      const match = filter === 'all' || card.dataset.category === filter;
      card.classList.toggle('hidden', !match);
    });
  });
});

// Dossier Modal
const dossierModal = document.getElementById('dossier-modal');
const dossierCode = document.getElementById('dossier-code');
const dossierTitle = document.getElementById('dossier-title');
const dossierSummary = document.getElementById('dossier-summary');
const dossierSpecs = document.getElementById('dossier-specs');

document.querySelectorAll('.open-dossier').forEach((btn) => {
  btn.addEventListener('click', () => {
    const item = DOSSIERS[btn.dataset.project];
    if (!item) return;
    const data = item[currentLang];
    dossierCode.textContent = item.code;
    dossierTitle.textContent = data.title;
    dossierSummary.textContent = data.summary;
    dossierSpecs.innerHTML = data.specs
      .map(
        ([k, v]) =>
          `<div class="flex justify-between gap-4 py-1.5 border-b border-white/5"><span class="text-gold/80">${k}</span><span class="text-gray-200 text-right">${v}</span></div>`
      )
      .join('');
    dossierModal.classList.remove('hidden');
  });
});

document.getElementById('close-dossier')?.addEventListener('click', () => {
  dossierModal.classList.add('hidden');
});
dossierModal?.addEventListener('click', (e) => {
  if (e.target === dossierModal) dossierModal.classList.add('hidden');
});

// Media Lightbox
const lightboxModal = document.getElementById('lightbox-modal');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');

document.querySelectorAll('.media-lightbox-trigger').forEach((fig) => {
  fig.addEventListener('click', () => {
    lightboxImg.src = fig.dataset.src;
    lightboxImg.alt = fig.dataset.captionEn || '';
    lightboxCaption.textContent =
      currentLang === 'en' ? fig.dataset.captionEn : fig.dataset.captionMs;
    lightboxModal.classList.remove('hidden');
  });
});

document.getElementById('close-lightbox')?.addEventListener('click', () => {
  lightboxModal.classList.add('hidden');
});
lightboxModal?.addEventListener('click', (e) => {
  if (e.target === lightboxModal) lightboxModal.classList.add('hidden');
});

// Signal Contact Form (Interactive Modal + mailto fallback + optional Formspree)
const signalForm = document.getElementById('signal-form');
const signalModal = document.getElementById('signal-modal');
const signalRefEl = document.getElementById('signal-ref');
const signalMailtoLink = document.getElementById('signal-mailto-link');

signalForm?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const formData = new FormData(signalForm);
  const name = formData.get('name');
  const email = formData.get('email');
  const division = formData.get('division');
  const message = formData.get('message');

  const refId = `WYN-2026-${Math.floor(1000 + Math.random() * 9000)}`;
  signalRefEl.textContent = refId;

  const subject = encodeURIComponent(`[${refId}] Wayne Enterprises Signal — ${division}`);
  const body = encodeURIComponent(
    `Ref: ${refId}\nFrom: ${name} (${email})\nDivision: ${division}\n\n${message}`
  );
  signalMailtoLink.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;

  if (FORMSPREE_ENDPOINT) {
    try {
      await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: formData
      });
    } catch {
      // Fallback to modal + mailto if offline or blocked
    }
  }

  signalModal.classList.remove('hidden');
  signalForm.reset();
});

const closeSignal = () => signalModal.classList.add('hidden');
document.getElementById('close-signal-modal')?.addEventListener('click', closeSignal);
document.getElementById('dismiss-signal-modal')?.addEventListener('click', closeSignal);
signalModal?.addEventListener('click', (e) => {
  if (e.target === signalModal) closeSignal();
});

// Close any modal on Escape
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    dossierModal?.classList.add('hidden');
    signalModal?.classList.add('hidden');
    lightboxModal?.classList.add('hidden');
  }
});

// Optional Hero Video activation if assets/hero-loop.mp4 exists
const heroVideo = document.getElementById('hero-video');
if (heroVideo) {
  heroVideo.addEventListener('canplay', () => {
    heroVideo.classList.remove('hidden');
  });
}

// Atmospheric Gotham Rain Canvas
(function initRain() {
  const canvas = document.getElementById('rain-canvas');
  if (!canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const ctx = canvas.getContext('2d');
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  const dropCount = Math.min(90, Math.floor(width / 16));
  const drops = Array.from({ length: dropCount }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    len: 12 + Math.random() * 18,
    speed: 4 + Math.random() * 5,
    alpha: 0.08 + Math.random() * 0.16
  }));

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  function draw() {
    ctx.clearRect(0, 0, width, height);
    ctx.lineWidth = 1;
    for (const d of drops) {
      ctx.strokeStyle = `rgba(200, 169, 106, ${d.alpha})`;
      ctx.beginPath();
      ctx.moveTo(d.x, d.y);
      ctx.lineTo(d.x - 1.5, d.y + d.len);
      ctx.stroke();
      d.y += d.speed;
      d.x -= 0.4;
      if (d.y > height) {
        d.y = -d.len;
        d.x = Math.random() * width;
      }
    }
    requestAnimationFrame(draw);
  }
  draw();
})();

// Live SOC Clock (MYT / UTC+8)
function updateSocClock() {
  const el = document.getElementById('soc-clock');
  if (!el) return;
  const now = new Date();
  const formatted = now.toLocaleTimeString('en-GB', {
    hour12: false,
    timeZone: 'Asia/Kuala_Lumpur'
  });
  el.textContent = `${formatted} MYT`;
}
updateSocClock();
setInterval(updateSocClock, 1000);

// Scroll Reveal & Active Nav Highlighting
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = `#${entry.target.id}`;
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === id);
        });
      }
    });
  },
  { rootMargin: '-40% 0px -55% 0px' }
);
sections.forEach((s) => sectionObserver.observe(s));

// PWA Install Prompt & Service Worker Registration
let deferredPrompt = null;
const installBtn = document.getElementById('pwa-install-btn');

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  installBtn?.classList.remove('hidden');
  installBtn?.classList.add('inline-flex');
});

installBtn?.addEventListener('click', async () => {
  if (!deferredPrompt) return;
  deferredPrompt.prompt();
  await deferredPrompt.userChoice;
  deferredPrompt = null;
  installBtn.classList.add('hidden');
});

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

// Initialize language on load
applyLanguage(currentLang);
