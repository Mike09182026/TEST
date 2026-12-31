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
  const defaultMsg = window.currentLang === 'en' ? 'Copied to clipboard' : '已複製到剪貼簿';
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => {
      showToast(successMsg || defaultMsg);
    }).catch(() => fallbackCopy(text, successMsg || defaultMsg));
  } else {
    fallbackCopy(text, successMsg || defaultMsg);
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
    showToast((window.currentLang === 'en' ? 'Please copy manually: ' : '請手動複製：') + text);
  }
  document.body.removeChild(ta);
}

function detectAutoLang() {
  // Hidden preview override via URL query (?lang=en, ?lang=zh, ?lang=auto) for QA testing
  try {
    const params = new URLSearchParams(window.location.search);
    const urlLang = (params.get('lang') || '').toLowerCase();
    if (urlLang === 'auto') {
      sessionStorage.removeItem('cbtec_preview_lang');
    } else if (urlLang === 'en' || urlLang === 'zh') {
      sessionStorage.setItem('cbtec_preview_lang', urlLang);
      return urlLang;
    }
    const preview = sessionStorage.getItem('cbtec_preview_lang');
    if (preview === 'en' || preview === 'zh') return preview;
  } catch (e) {}

  // Pure automatic OS / browser language detection (Chinese -> zh, all other locales -> en)
  const langs = (navigator.languages && navigator.languages.length)
    ? navigator.languages
    : [navigator.language || navigator.userLanguage || 'en'];
  const primary = String(langs[0] || 'en').toLowerCase();
  return primary.startsWith('zh') ? 'zh' : 'en';
}

window.currentLang = detectAutoLang();
let __zhMainHtml = null;
let __zhTitle = null;
let __pageKey = null;

const FOOTER_LABELS = {
  'index.html': { zh: '首頁', en: 'Home' },
  'g3.html': { zh: 'JBA256G3', en: 'JBA256G3' },
  'avalon.html': { zh: 'Avalon ColdKey', en: 'Avalon ColdKey' },
  'technology.html': { zh: '技術與實測', en: 'Tech & Tests' },
  'demo.html': { zh: '互動試玩', en: 'Try Demo' },
  'download.html': { zh: '下載驗真', en: 'Download' },
  'guide.html': { zh: '使用教學', en: 'User Guide' },
  'api.html': { zh: 'API', en: 'API' },
  'advisories.html': { zh: '安全通報', en: 'Advisories' },
  'roadmap.html': { zh: '開發進度', en: 'Roadmap' },
  'enterprise.html': { zh: '企業合作', en: 'Enterprise' },
  'faq.html': { zh: '常見問答', en: 'FAQ' },
  'contact.html': { zh: '聯絡我們', en: 'Contact' },
  'donate.html': { zh: '研發贊助', en: 'Support R&D' }
};

function renderTicker(lang) {
  const ticker = document.getElementById('advisory-ticker');
  if (!ticker) return;
  const label = lang === 'en' ? 'ADVISORIES' : '安全通報';
  const itemsHtml = lang === 'en'
    ? `
      <a href="advisories.html" class="ticker-item"><strong>[CISA Alert]</strong> Attackers are actively harvesting unencrypted or weak-password backups for Harvest Now, Decrypt Later (HNDL)</a>
      <a href="advisories.html" class="ticker-item"><strong>[NIST Update]</strong> Organizations are urged to accelerate migration away from legacy ciphers for long-term sensitive data</a>
      <a href="advisories.html" class="ticker-item"><strong>[Brute Force]</strong> Modern GPU clusters crack single weak human-memorized passwords at alarming speed</a>
      <a href="advisories.html" class="ticker-item"><strong>[Supply Chain]</strong> Relying on one shared open-source crypto library exposes products to recurring high-severity CVEs</a>
    `
    : `
      <a href="advisories.html" class="ticker-item"><strong>[CISA 通報]</strong> 駭客正大量盯上沒加密或密碼太弱的本機備份，先偷走等日後破解（HNDL）</a>
      <a href="advisories.html" class="ticker-item"><strong>[NIST 提醒]</strong> 美國標準局已催促公私部門加速汰換舊加密法，長期保存的機密別再拖</a>
      <a href="advisories.html" class="ticker-item"><strong>[暴力破解]</strong> 現在的 GPU 算力越來越誇張，只靠一組簡單密碼很快就會被猜出來</a>
      <a href="advisories.html" class="ticker-item"><strong>[套件漏洞]</strong> 開源加密套件三不五時就爆出高風險漏洞，全部押在同一個套件其實很危險</a>
    `;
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

function applyLang(lang) {
  window.currentLang = lang;
  document.documentElement.lang = lang === 'en' ? 'en' : 'zh-TW';

  const mainEl = document.querySelector('main');
  if (mainEl && __zhMainHtml !== null) {
    if (lang === 'en' && window.EN_PAGES && window.EN_PAGES[__pageKey]) {
      mainEl.innerHTML = window.EN_PAGES[__pageKey].main;
      if (window.EN_PAGES[__pageKey].title) {
        document.title = window.EN_PAGES[__pageKey].title;
      }
    } else {
      mainEl.innerHTML = __zhMainHtml;
      if (__zhTitle) document.title = __zhTitle;
    }
  }

  document.querySelectorAll('[data-zh]').forEach(el => {
    const val = el.getAttribute(lang === 'en' ? 'data-en' : 'data-zh');
    if (val) el.innerHTML = val;
  });

  document.querySelectorAll('footer .footer-links a').forEach(a => {
    const href = (a.getAttribute('href') || '').split('?')[0].split('#')[0];
    if (FOOTER_LABELS[href]) {
      a.textContent = FOOTER_LABELS[href][lang] || a.textContent;
    }
  });

  const menuBtn = document.querySelector('.menu-toggle');
  if (menuBtn) menuBtn.setAttribute('aria-label', lang === 'en' ? 'Toggle menu' : '開啟選單');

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
      toggleBtn.setAttribute('aria-label', '開啟選單');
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
    const widget = document.createElement('a');
    widget.href = 'donate.html';
    widget.className = 'floating-donate';
    widget.title = window.currentLang === 'en' ? 'Support R&D' : '支持我們繼續研發';
    widget.innerHTML = `<img src="logo.png" alt="Support R&D">`;
    document.body.appendChild(widget);
  }

  applyLang(window.currentLang);
});
