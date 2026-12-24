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
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => {
      showToast(successMsg || '已複製到剪貼簿');
    }).catch(() => fallbackCopy(text, successMsg));
  } else {
    fallbackCopy(text, successMsg);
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
    showToast(successMsg || '已複製到剪貼簿');
  } catch (e) {
    showToast('請手動複製：' + text);
  }
  document.body.removeChild(ta);
}

let currentLang = localStorage.getItem('cbtec_lang') || 'zh';

function applyLang(lang) {
  currentLang = lang;
  localStorage.setItem('cbtec_lang', lang);
  document.querySelectorAll('[data-zh]').forEach(el => {
    const val = el.getAttribute(lang === 'en' ? 'data-en' : 'data-zh');
    if (val) el.innerHTML = val;
  });
  const btn = document.getElementById('lang-toggle');
  if (btn) btn.textContent = lang === 'en' ? '繁體中文' : 'EN';
}

function toggleLang() {
  applyLang(currentLang === 'zh' ? 'en' : 'zh');
}

document.addEventListener('DOMContentLoaded', () => {
  applyLang(currentLang);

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
      applyLang(currentLang);
    }

    // 2. Security Advisory Ticker right below navbar
    const ticker = document.createElement('div');
    ticker.className = 'advisory-ticker';
    const itemsHtml = `
      <a href="advisories.html" class="ticker-item"><strong>[CISA 通報]</strong> 駭客正大量盯上沒加密或密碼太弱的本機備份，先偷走等日後破解（HNDL）</a>
      <a href="advisories.html" class="ticker-item"><strong>[NIST 提醒]</strong> 美國標準局已催促公私部門加速汰換舊加密法，長期保存的機密別再拖</a>
      <a href="advisories.html" class="ticker-item"><strong>[暴力破解]</strong> 現在的 GPU 算力越來越誇張，只靠一組簡單密碼很快就會被猜出來</a>
      <a href="advisories.html" class="ticker-item"><strong>[套件漏洞]</strong> 開源加密套件三不五時就爆出高風險漏洞，全部押在同一個套件其實很危險</a>
    `;
    ticker.innerHTML = `
      <div class="ticker-label">安全通報</div>
      <div class="ticker-viewport">
        <div class="ticker-track">${itemsHtml}${itemsHtml}</div>
      </div>
    `;
    header.insertAdjacentElement('afterend', ticker);
  }

  // 3. Persistent floating Cerberus donate button (icon-only, fixed mid-right)
  if (!window.location.pathname.endsWith('donate.html')) {
    const widget = document.createElement('a');
    widget.href = 'donate.html';
    widget.className = 'floating-donate';
    widget.title = '支持我們繼續研發 / Support R&D';
    widget.innerHTML = `<img src="logo.png" alt="Support R&D">`;
    document.body.appendChild(widget);
  }
});
