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
      <a href="advisories.html" class="ticker-item"><strong>[2026-12-30 NIST]</strong> P-256 &amp; Ed25519 deprecated now (disallowed after 2027); RSA deprecation accelerated to end of 2028</a>
      <a href="advisories.html" class="ticker-item"><strong>[2026-12-15 CISA]</strong> Urgent alert on AI-driven Agentic Offensive Frameworks compressing intrusions &amp; file theft into minutes</a>
      <a href="advisories.html" class="ticker-item"><strong>[2026-11-09 CISA KEV]</strong> OpenSSH auth-bypass ("SSHole") actively exploited amid a late-2026 surge in edge &amp; open-source CVEs</a>
      <a href="advisories.html" class="ticker-item"><strong>[2026-10-20 CISA]</strong> SafePay ransomware hits 600+ organizations—actively halting shadow copies &amp; resetting NAS backups</a>
    `
    : `
      <a href="advisories.html" class="ticker-item"><strong>[2026-12-30 NIST]</strong> 即日起淘汰 P-256／Ed25519 曲線（2027 年底禁用），RSA 亦提前至 2028 年底退場</a>
      <a href="advisories.html" class="ticker-item"><strong>[2026-12-15 CISA]</strong> 警告駭客正大量利用 AI 自動化代理框架（AOFs），幾分鐘內即可突破邊界並竊取檔案</a>
      <a href="advisories.html" class="ticker-item"><strong>[2026-11-09 CISA KEV]</strong> OpenSSH 驗證繞過漏洞（SSHole）遭在野利用，年底多款開源與邊界元件連爆高危漏洞</a>
      <a href="advisories.html" class="ticker-item"><strong>[2026-10-20 CISA]</strong> SafePay 勒索集團已波及全球逾 600 個組織，入侵後刻意清除陰影複製與 NAS 備份</a>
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
