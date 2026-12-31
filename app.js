const SUPPORTED_LANGS = ['zh', 'en', 'ja', 'es', 'fr', 'de', 'ru'];
const DYNAMIC_LANGS = ['ja', 'es', 'fr', 'de', 'ru'];

const HTML_LANG = {
  zh: 'zh-TW',
  en: 'en',
  ja: 'ja',
  es: 'es',
  fr: 'fr',
  de: 'de',
  ru: 'ru'
};

const UI_STRINGS = {
  zh: {
    copied: '已複製到剪貼簿',
    manualCopy: '請手動複製：',
    freeTrial: '免費試用',
    menuLabel: '開啟選單',
    donateTitle: '支持我們繼續研發',
    tickerLabel: '安全通報'
  },
  en: {
    copied: 'Copied to clipboard',
    manualCopy: 'Please copy manually: ',
    freeTrial: 'Free Trial',
    menuLabel: 'Toggle menu',
    donateTitle: 'Support R&D',
    tickerLabel: 'ADVISORIES'
  },
  ja: {
    copied: 'クリップボードにコピーしました',
    manualCopy: '手動でコピーしてください：',
    freeTrial: '無料試用',
    menuLabel: 'メニューを開く',
    donateTitle: '研究開発を支援',
    tickerLabel: '脅威情報'
  },
  es: {
    copied: 'Copiado al portapapeles',
    manualCopy: 'Copia manualmente: ',
    freeTrial: 'Prueba gratis',
    menuLabel: 'Abrir menú',
    donateTitle: 'Apoyar I+D',
    tickerLabel: 'ALERTAS'
  },
  fr: {
    copied: 'Copié dans le presse-papiers',
    manualCopy: 'Veuillez copier manuellement : ',
    freeTrial: 'Essai gratuit',
    menuLabel: 'Ouvrir le menu',
    donateTitle: 'Soutenir la R&D',
    tickerLabel: 'ALERTES'
  },
  de: {
    copied: 'In die Zwischenablage kopiert',
    manualCopy: 'Bitte manuell kopieren: ',
    freeTrial: 'Gratis testen',
    menuLabel: 'Menü öffnen',
    donateTitle: 'F&E fördern',
    tickerLabel: 'WARNUNGEN'
  },
  ru: {
    copied: 'Скопировано в буфер обмена',
    manualCopy: 'Скопируйте вручную: ',
    freeTrial: 'Пробовать',
    menuLabel: 'Открыть меню',
    donateTitle: 'Поддержать НИОКР',
    tickerLabel: 'УГРОЗЫ'
  }
};

const NAV_LABELS = {
  'index.html':      { zh: '首頁',         en: 'Home',           ja: 'ホーム',        es: 'Inicio',        fr: 'Accueil',        de: 'Start',          ru: 'Главная' },
  'g3.html':         { zh: 'JBA256G3',     en: 'JBA256G3',       ja: 'JBA256G3',      es: 'JBA256G3',      fr: 'JBA256G3',       de: 'JBA256G3',       ru: 'JBA256G3' },
  'avalon.html':     { zh: 'Avalon ColdKey', en: 'Avalon ColdKey', ja: 'Avalon ColdKey', es: 'Avalon ColdKey', fr: 'Avalon ColdKey', de: 'Avalon ColdKey', ru: 'Avalon ColdKey' },
  'technology.html': { zh: '技術與實測',   en: 'Tech & Tests',   ja: '技術と実測',    es: 'Tecnología',    fr: 'Technologie',    de: 'Technik',        ru: 'Технология' },
  'demo.html':       { zh: '互動試玩',     en: 'Try Demo',       ja: 'デモ体験',      es: 'Demo',          fr: 'Démo',           de: 'Demo',           ru: 'Демо' },
  'download.html':   { zh: '下載驗真',     en: 'Download',       ja: 'ダウンロード',  es: 'Descargas',     fr: 'Télécharger',    de: 'Download',       ru: 'Скачать' },
  'api.html':        { zh: 'API',          en: 'API',            ja: 'API',           es: 'API',           fr: 'API',            de: 'API',            ru: 'API' },
  'advisories.html': { zh: '安全通報',     en: 'Advisories',     ja: '脅威情報',      es: 'Alertas',       fr: 'Alertes',        de: 'Warnungen',      ru: 'Угрозы' },
  'roadmap.html':    { zh: '開發進度',     en: 'Roadmap',        ja: '開発計画',      es: 'Hoja de ruta',  fr: 'À venir',        de: 'Roadmap',        ru: 'Планы' },
  'enterprise.html': { zh: '企業合作',     en: 'Enterprise',     ja: '法人導入',      es: 'Empresas',      fr: 'Entreprise',     de: 'Unternehmen',    ru: 'Бизнес' },
  'faq.html':        { zh: '常見問答',     en: 'FAQ',            ja: 'FAQ',           es: 'FAQ',           fr: 'FAQ',            de: 'FAQ',            ru: 'FAQ' },
  'contact.html':    { zh: '聯絡我們',     en: 'Contact',        ja: 'お問い合わせ',  es: 'Contacto',      fr: 'Contact',        de: 'Kontakt',        ru: 'Контакты' },
  'donate.html':     { zh: '研發贊助',     en: 'Support R&D',    ja: '開発支援',      es: 'Apoyar I+D',    fr: 'Soutenir',       de: 'Fördern',        ru: 'Поддержка' }
};

const FOOTER_LABELS = Object.assign({}, NAV_LABELS, {
  'guide.html': { zh: '使用教學', en: 'User Guide', ja: '操作ガイド', es: 'Guía de uso', fr: 'Guide', de: 'Anleitung', ru: 'Руководство' }
});

const TICKER_ITEMS = {
  zh: `
    <a href="advisories.html" class="ticker-item"><strong>[2026-12-30 NIST]</strong> 即日起淘汰 P-256／Ed25519 曲線（2027 年底禁用），RSA 亦提前至 2028 年底退場</a>
    <a href="advisories.html" class="ticker-item"><strong>[2026-12-15 CISA]</strong> 警告駭客正大量利用 AI 自動化代理框架（AOFs），幾分鐘內即可突破邊界並竊取檔案</a>
    <a href="advisories.html" class="ticker-item"><strong>[2026-11-09 CISA KEV]</strong> OpenSSH 驗證繞過漏洞（SSHole）遭在野利用，年底多款開源與邊界元件連爆高危漏洞</a>
    <a href="advisories.html" class="ticker-item"><strong>[2026-10-20 CISA]</strong> SafePay 勒索集團已波及全球逾 600 個組織，入侵後刻意清除陰影複製與 NAS 備份</a>
  `,
  en: `
    <a href="advisories.html" class="ticker-item"><strong>[2026-12-30 NIST]</strong> P-256 &amp; Ed25519 deprecated now (disallowed after 2027); RSA deprecation accelerated to end of 2028</a>
    <a href="advisories.html" class="ticker-item"><strong>[2026-12-15 CISA]</strong> Urgent alert on AI-driven Agentic Offensive Frameworks compressing intrusions &amp; file theft into minutes</a>
    <a href="advisories.html" class="ticker-item"><strong>[2026-11-09 CISA KEV]</strong> OpenSSH auth-bypass ("SSHole") actively exploited amid a late-2026 surge in edge &amp; open-source CVEs</a>
    <a href="advisories.html" class="ticker-item"><strong>[2026-10-20 CISA]</strong> SafePay ransomware hits 600+ organizations—actively halting shadow copies &amp; resetting NAS backups</a>
  `,
  ja: `
    <a href="advisories.html" class="ticker-item"><strong>[2026-12-30 NIST]</strong> P-256／Ed25519 を即時非推奨化（2027年末で使用禁止）、RSA も 2028年末へ前倒し</a>
    <a href="advisories.html" class="ticker-item"><strong>[2026-12-15 CISA]</strong> AI自律型攻撃フレームワーク（AOFs）による数分以内の境界突破とデータ窃取に緊急警告</a>
    <a href="advisories.html" class="ticker-item"><strong>[2026-11-09 CISA KEV]</strong> OpenSSH 認証バイパス（SSHole）の実悪用を確認、年末に OSS・境界機器の脆弱性が急増</a>
    <a href="advisories.html" class="ticker-item"><strong>[2026-10-20 CISA]</strong> SafePay ランサムウェアが世界 600 組織超に被害—シャドウコピー停止と NAS バックアップ初期化を確認</a>
  `,
  es: `
    <a href="advisories.html" class="ticker-item"><strong>[2026-12-30 NIST]</strong> P-256 y Ed25519 quedan obsoletas hoy (prohibidas tras 2027); RSA se adelanta a finales de 2028</a>
    <a href="advisories.html" class="ticker-item"><strong>[2026-12-15 CISA]</strong> Alerta urgente por marcos ofensivos agénticos con IA que reducen intrusiones y robo de datos a minutos</a>
    <a href="advisories.html" class="ticker-item"><strong>[2026-11-09 CISA KEV]</strong> Explotación activa de OpenSSH ("SSHole") en plena oleada de CVE críticos en software libre y perímetro</a>
    <a href="advisories.html" class="ticker-item"><strong>[2026-10-20 CISA]</strong> El ransomware SafePay afecta a más de 600 organizaciones borrando copias sombra y restableciendo backups NAS</a>
  `,
  fr: `
    <a href="advisories.html" class="ticker-item"><strong>[2026-12-30 NIST]</strong> P-256 et Ed25519 dépréciées dès maintenant (interdites après 2027) ; fin de RSA avancée à fin 2028</a>
    <a href="advisories.html" class="ticker-item"><strong>[2026-12-15 CISA]</strong> Alerte sur les frameworks offensifs agentiques IA comprimant intrusions et vols de fichiers en quelques minutes</a>
    <a href="advisories.html" class="ticker-item"><strong>[2026-11-09 CISA KEV]</strong> Faille d'authentification OpenSSH (« SSHole ») exploitée activement sur fond de vague CVE open source fin 2026</a>
    <a href="advisories.html" class="ticker-item"><strong>[2026-10-20 CISA]</strong> Le rançongiciel SafePay touche 600+ organisations en supprimant les clichés instantanés et sauvegardes NAS</a>
  `,
  de: `
    <a href="advisories.html" class="ticker-item"><strong>[2026-12-30 NIST]</strong> P-256 &amp; Ed25519 ab sofort veraltet (ab 2028 unzulässig); RSA-Ausstieg auf Ende 2028 vorgezogen</a>
    <a href="advisories.html" class="ticker-item"><strong>[2026-12-15 CISA]</strong> Dringende Warnung vor KI-Agentic-Offensive-Frameworks, die Einbrüche und Datendiebstahl auf Minuten verkürzen</a>
    <a href="advisories.html" class="ticker-item"><strong>[2026-11-09 CISA KEV]</strong> OpenSSH-Auth-Bypass („SSHole“) aktiv ausgenutzt – starke Welle kritischer OSS- und Edge-CVEs Ende 2026</a>
    <a href="advisories.html" class="ticker-item"><strong>[2026-10-20 CISA]</strong> SafePay-Ransomware trifft 600+ Organisationen – löscht Schattenkopien und setzt NAS-Backups zurück</a>
  `,
  ru: `
    <a href="advisories.html" class="ticker-item"><strong>[2026-12-30 NIST]</strong> P-256 и Ed25519 признаны устаревшими (запрет после 2027); отказ от RSA ускорен до конца 2028</a>
    <a href="advisories.html" class="ticker-item"><strong>[2026-12-15 CISA]</strong> Срочное предупреждение об ИИ-агентных атакующих фреймворках, сжимающих взлом и кражу файлов до минут</a>
    <a href="advisories.html" class="ticker-item"><strong>[2026-11-09 CISA KEV]</strong> Обход аутентификации OpenSSH («SSHole») активно эксплуатируется на фоне волны критических CVE</a>
    <a href="advisories.html" class="ticker-item"><strong>[2026-10-20 CISA]</strong> Вымогатель SafePay поразил более 600 организаций, отключая теневые копии и сбрасывая резервные NAS</a>
  `
};

function getUI(lang) {
  return UI_STRINGS[lang] || UI_STRINGS.en;
}

function showToast(msg) {
  let el = document.getElementById('toast');
  if (!el) {
    el = document.createElement('div');
    el.id = 'toast';
    el.className = 'toast';
    document.body.appendChild(el);
  }
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => el.classList.remove('show'), 3200);
}

function copyText(text, successMsg) {
  const ui = getUI(window.currentLang);
  const msg = successMsg || ui.copied;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => {
      showToast(msg);
    }).catch(() => fallbackCopy(text, msg));
  } else {
    fallbackCopy(text, msg);
  }
}

function fallbackCopy(text, successMsg) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand('copy');
    showToast(successMsg);
  } catch (e) {
    showToast(getUI(window.currentLang).manualCopy + text);
  }
  document.body.removeChild(ta);
}

function detectAutoLang() {
  // Hidden preview override via URL query (?lang=zh|en|ja|es|fr|de|ru|auto) for QA testing
  try {
    const params = new URLSearchParams(window.location.search);
    const urlLang = (params.get('lang') || '').toLowerCase();
    if (urlLang === 'auto') {
      sessionStorage.removeItem('cbtec_preview_lang');
    } else if (SUPPORTED_LANGS.includes(urlLang)) {
      sessionStorage.setItem('cbtec_preview_lang', urlLang);
      return urlLang;
    }
    const preview = sessionStorage.getItem('cbtec_preview_lang');
    if (preview && SUPPORTED_LANGS.includes(preview)) return preview;
  } catch (e) {}

  // Pure automatic OS / browser language detection across 7 languages (global fallback -> en)
  const langs = (navigator.languages && navigator.languages.length)
    ? navigator.languages
    : [navigator.language || navigator.userLanguage || 'en'];
  const primary = String(langs[0] || 'en').toLowerCase();
  const base = primary.split(/[-_]/)[0];
  return SUPPORTED_LANGS.includes(base) ? base : 'en';
}

window.LANG_PAGES = window.LANG_PAGES || {};
window.currentLang = detectAutoLang();

let __zhMainHtml = null;
let __zhTitle = null;
let __pageKey = null;

function loadLangPack(lang) {
  if (!DYNAMIC_LANGS.includes(lang)) return Promise.resolve(lang);
  if (window.LANG_PAGES && window.LANG_PAGES[lang]) return Promise.resolve(lang);
  if (typeof document === 'undefined' || !document.createElement) return Promise.resolve('en');

  return new Promise(resolve => {
    const s = document.createElement('script');
    s.src = `${lang}_pages.js`;
    s.async = true;
    s.onload = () => {
      resolve(window.LANG_PAGES && window.LANG_PAGES[lang] ? lang : 'en');
    };
    s.onerror = () => resolve('en');
    (document.head || document.documentElement).appendChild(s);
  });
}

// Start fetching the visitor's dynamic language pack immediately (if ja/es/fr/de/ru)
const __initialPackPromise = loadLangPack(window.currentLang);

function renderTicker(lang) {
  const ticker = document.getElementById('advisory-ticker');
  if (!ticker) return;
  const label = getUI(lang).tickerLabel;
  const itemsHtml = TICKER_ITEMS[lang] || TICKER_ITEMS.en;
  ticker.innerHTML = `
    <div class="ticker-label">${label}</div>
    <div class="ticker-viewport">
      <div class="ticker-track">${itemsHtml}${itemsHtml}</div>
    </div>
  `;
}

function detectPageKey() {
  const attr = document.body && document.body.getAttribute('data-page');
  if (attr) return attr;
  const file = (window.location.pathname.split('/').pop() || 'index.html').replace(/\.html$/i, '');
  return file || 'index';
}

function getPageBundle(lang, pageKey) {
  if (lang === 'en') return window.EN_PAGES && window.EN_PAGES[pageKey];
  if (window.LANG_PAGES && window.LANG_PAGES[lang] && window.LANG_PAGES[lang][pageKey]) {
    return window.LANG_PAGES[lang][pageKey];
  }
  return window.EN_PAGES && window.EN_PAGES[pageKey];
}

function applyLang(lang) {
  if (!SUPPORTED_LANGS.includes(lang)) lang = 'en';
  window.currentLang = lang;
  document.documentElement.lang = HTML_LANG[lang] || 'en';
  const ui = getUI(lang);

  const mainEl = document.querySelector('main');
  if (mainEl && __zhMainHtml !== null) {
    if (lang === 'zh') {
      mainEl.innerHTML = __zhMainHtml;
      if (__zhTitle) document.title = __zhTitle;
    } else {
      const bundle = getPageBundle(lang, __pageKey);
      if (bundle) {
        mainEl.innerHTML = bundle.main;
        if (bundle.title) document.title = bundle.title;
      }
    }
  }

  document.querySelectorAll('header.navbar .nav-links a, header.navbar .mobile-drawer-grid a').forEach(a => {
    const href = (a.getAttribute('href') || '').split('?')[0].split('#')[0];
    if (NAV_LABELS[href] && NAV_LABELS[href][lang]) {
      a.textContent = NAV_LABELS[href][lang];
    }
  });

  document.querySelectorAll('header.navbar .nav-actions a.btn').forEach(btn => {
    btn.textContent = ui.freeTrial;
  });

  document.querySelectorAll('footer .footer-links a').forEach(a => {
    const href = (a.getAttribute('href') || '').split('?')[0].split('#')[0];
    if (FOOTER_LABELS[href] && FOOTER_LABELS[href][lang]) {
      a.textContent = FOOTER_LABELS[href][lang];
    }
  });

  const menuBtn = document.querySelector('.menu-toggle');
  if (menuBtn) menuBtn.setAttribute('aria-label', ui.menuLabel);

  const donateWidget = document.querySelector('.floating-donate');
  if (donateWidget) {
    donateWidget.title = ui.donateTitle;
    const img = donateWidget.querySelector('img');
    if (img) img.alt = ui.donateTitle;
  }

  renderTicker(lang);

  if (typeof window.onLangChanged === 'function') {
    window.onLangChanged(lang);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  __pageKey = detectPageKey();
  const mainEl = document.querySelector('main');
  if (mainEl) __zhMainHtml = mainEl.innerHTML;
  __zhTitle = document.title;

  const header = document.querySelector('header.navbar');
  if (header) {
    // 1. Auto-build responsive mobile/tablet hamburger menu from desktop nav-links
    const navLinks = header.querySelector('.nav-links');
    const navActions = header.querySelector('.nav-actions');
    if (navLinks && navActions && !header.querySelector('.menu-toggle')) {
      const toggleBtn = document.createElement('button');
      toggleBtn.className = 'menu-toggle';
      toggleBtn.setAttribute('aria-label', getUI(window.currentLang).menuLabel);
      toggleBtn.textContent = '☰';

      const drawer = document.createElement('div');
      drawer.className = 'mobile-drawer';
      const grid = document.createElement('div');
      grid.className = 'mobile-drawer-grid';
      navLinks.querySelectorAll('a').forEach(a => {
        grid.appendChild(a.cloneNode(true));
      });
      drawer.appendChild(grid);
      header.appendChild(drawer);
      navActions.appendChild(toggleBtn);

      toggleBtn.addEventListener('click', () => {
        const isOpen = drawer.classList.toggle('open');
        toggleBtn.textContent = isOpen ? '✕' : '☰';
      });
    }

    // 2. Security Advisory Ticker right below navbar
    const ticker = document.createElement('div');
    ticker.id = 'advisory-ticker';
    ticker.className = 'advisory-ticker';
    header.insertAdjacentElement('afterend', ticker);
  }

  // 3. Persistent floating Cerberus donate button (icon-only, fixed mid-right)
  if (__pageKey !== 'donate') {
    const ui = getUI(window.currentLang);
    const widget = document.createElement('a');
    widget.href = 'donate.html';
    widget.className = 'floating-donate';
    widget.title = ui.donateTitle;
    widget.innerHTML = `<img src="logo.png" alt="${ui.donateTitle}">`;
    document.body.appendChild(widget);
  }

  if (DYNAMIC_LANGS.includes(window.currentLang)) {
    __initialPackPromise.then(resolvedLang => applyLang(resolvedLang));
  } else {
    applyLang(window.currentLang);
  }
});
