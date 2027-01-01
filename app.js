const SUPPORTED_LANGS = ['zh', 'en', 'ja', 'es', 'fr', 'de', 'ru'];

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
    tickerLabel: '安全通報',
    langLabel: '選擇語言'
  },
  en: {
    copied: 'Copied to clipboard',
    manualCopy: 'Please copy manually: ',
    freeTrial: 'Free Trial',
    menuLabel: 'Toggle menu',
    donateTitle: 'Support R&D',
    tickerLabel: 'ADVISORIES',
    langLabel: 'Select language'
  },
  ja: {
    copied: 'クリップボードにコピーしました',
    manualCopy: '手動でコピーしてください：',
    freeTrial: '無料試用',
    menuLabel: 'メニューを開く',
    donateTitle: '研究開発を支援',
    tickerLabel: '脅威情報',
    langLabel: '言語を選択'
  },
  es: {
    copied: 'Copiado al portapapeles',
    manualCopy: 'Copia manualmente: ',
    freeTrial: 'Prueba gratis',
    menuLabel: 'Abrir menú',
    donateTitle: 'Apoyar I+D',
    tickerLabel: 'ALERTAS',
    langLabel: 'Seleccionar idioma'
  },
  fr: {
    copied: 'Copié dans le presse-papiers',
    manualCopy: 'Veuillez copier manuellement : ',
    freeTrial: 'Essai gratuit',
    menuLabel: 'Ouvrir le menu',
    donateTitle: 'Soutenir la R&D',
    tickerLabel: 'ALERTES',
    langLabel: 'Choisir la langue'
  },
  de: {
    copied: 'In die Zwischenablage kopiert',
    manualCopy: 'Bitte manuell kopieren: ',
    freeTrial: 'Gratis testen',
    menuLabel: 'Menü öffnen',
    donateTitle: 'F&E fördern',
    tickerLabel: 'WARNUNGEN',
    langLabel: 'Sprache wählen'
  },
  ru: {
    copied: 'Скопировано в буфер обмена',
    manualCopy: 'Скопируйте вручную: ',
    freeTrial: 'Пробовать',
    menuLabel: 'Открыть меню',
    donateTitle: 'Поддержать НИОКР',
    tickerLabel: 'УГРОЗЫ',
    langLabel: 'Выбрать язык'
  }
};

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

function detectBrowserLang() {
  const langs = (navigator.languages && navigator.languages.length)
    ? navigator.languages
    : [navigator.language || navigator.userLanguage || 'en'];
  const primary = String(langs[0] || 'en').toLowerCase();
  const base = primary.split(/[-_]/)[0];
  return SUPPORTED_LANGS.includes(base) ? base : 'en';
}

function isCrawlerBot() {
  const ua = (typeof navigator !== 'undefined' && navigator.userAgent) ? navigator.userAgent : '';
  return /bot|crawl|spider|slurp|lighthouse|headless|facebookexternalhit|twitterbot|line|discordbot|linkedinbot|slackbot|whatsapp|telegrambot/i.test(ua);
}

function detectStaticLang() {
  const attr = document.body && document.body.getAttribute('data-static-lang');
  if (attr && SUPPORTED_LANGS.includes(attr)) return attr;
  const parts = (window.location.pathname || '').split('/').filter(Boolean);
  for (let i = parts.length - 1; i >= 0; i--) {
    if (SUPPORTED_LANGS.includes(parts[i]) && parts[i] !== 'zh') return parts[i];
  }
  return 'zh';
}

function detectPageKey() {
  const attr = document.body && document.body.getAttribute('data-page');
  if (attr) return attr;
  const seg = (window.location.pathname.split('/').pop() || 'index').replace(/\.html$/i, '');
  return seg || 'index';
}

function buildLocaleUrl(targetLang, currentStaticLang, pageKey) {
  const prefix = currentStaticLang === 'zh' ? './' : '../';
  const loc = window.location;
  const isFile = loc.protocol === 'file:';
  const useClean = !isFile && !/\.html$/i.test(loc.pathname || '');
  const hash = loc.hash || '';

  // Preserve non-lang query params (e.g. ?topic=security on contact page)
  let queryStr = '';
  try {
    const qp = new URLSearchParams(loc.search || '');
    qp.delete('lang');
    const s = qp.toString();
    if (s) queryStr = '?' + s;
  } catch (e) {}

  let targetPath;
  if (pageKey === 'index') {
    if (isFile) {
      targetPath = targetLang === 'zh' ? `${prefix}index.html` : `${prefix}${targetLang}/index.html`;
    } else {
      targetPath = targetLang === 'zh' ? prefix : `${prefix}${targetLang}/`;
    }
  } else {
    const suffix = useClean ? '' : '.html';
    targetPath = targetLang === 'zh'
      ? `${prefix}${pageKey}${suffix}`
      : `${prefix}${targetLang}/${pageKey}${suffix}`;
  }
  return targetPath + queryStr + hash;
}

function resolveAutoRedirect(staticLang, pageKey) {
  if (isCrawlerBot()) return null;

  try {
    const params = new URLSearchParams(window.location.search || '');
    const urlLang = (params.get('lang') || '').toLowerCase();
    if (urlLang === 'auto') {
      localStorage.removeItem('cbtec_manual_lang');
      const autoLang = detectBrowserLang();
      if (autoLang !== staticLang) {
        return buildLocaleUrl(autoLang, staticLang, pageKey);
      }
      return null;
    }
    if (SUPPORTED_LANGS.includes(urlLang)) {
      localStorage.setItem('cbtec_manual_lang', urlLang);
      if (urlLang !== staticLang) {
        return buildLocaleUrl(urlLang, staticLang, pageKey);
      }
      return null;
    }

    // Only auto-redirect visitors who land directly on root ZH without a saved preference
    if (staticLang === 'zh') {
      const manual = localStorage.getItem('cbtec_manual_lang');
      if (!manual) {
        const autoLang = detectBrowserLang();
        if (autoLang !== 'zh') {
          return buildLocaleUrl(autoLang, 'zh', pageKey);
        }
      }
    }
  } catch (e) {}

  return null;
}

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

window.currentLang = detectStaticLang();

document.addEventListener('DOMContentLoaded', () => {
  const staticLang = detectStaticLang();
  const pageKey = detectPageKey();
  window.currentLang = staticLang;
  document.documentElement.lang = HTML_LANG[staticLang] || 'en';

  const redirectUrl = resolveAutoRedirect(staticLang, pageKey);
  if (redirectUrl) {
    window.location.replace(redirectUrl);
    return;
  }

  const ui = getUI(staticLang);
  const assetPrefix = staticLang === 'zh' ? '' : '../';

  // Wire top-right 7-language switcher dropdown
  const langSelect = document.getElementById('lang-select');
  if (langSelect) {
    langSelect.value = staticLang;
    langSelect.setAttribute('aria-label', ui.langLabel);
    langSelect.addEventListener('change', () => {
      const target = langSelect.value;
      if (!SUPPORTED_LANGS.includes(target) || target === staticLang) return;
      try { localStorage.setItem('cbtec_manual_lang', target); } catch (e) {}
      window.location.href = buildLocaleUrl(target, staticLang, pageKey);
    });
  }

  const header = document.querySelector('header.navbar');
  if (header) {
    // 1. Auto-build responsive mobile/tablet hamburger menu from desktop nav-links
    const navLinks = header.querySelector('.nav-links');
    const navActions = header.querySelector('.nav-actions');
    if (navLinks && navActions && !header.querySelector('.menu-toggle')) {
      const toggleBtn = document.createElement('button');
      toggleBtn.className = 'menu-toggle';
      toggleBtn.setAttribute('aria-label', ui.menuLabel);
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
    renderTicker(staticLang);
  }

  // 3. Persistent floating Cerberus donate button (icon-only, fixed mid-right)
  if (pageKey !== 'donate') {
    const widget = document.createElement('a');
    widget.href = 'donate.html';
    widget.className = 'floating-donate';
    widget.title = ui.donateTitle;
    widget.innerHTML = `<img src="${assetPrefix}logo.png" alt="${ui.donateTitle}">`;
    document.body.appendChild(widget);
  }

  if (typeof window.onLangChanged === 'function') {
    window.onLangChanged(staticLang);
  }
});
