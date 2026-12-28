/* ============================================================
   30岁之约 · 博客交互脚本
   主题切换 / 移动端菜单 / 滚动显现 / 文章筛选 / 阅读进度 / 目录高亮 / 复制
   ============================================================ */
(() => {
  'use strict';

  const root = document.documentElement;
  const themeToggle = document.getElementById('theme-toggle');
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  const themeColors = { light: '#f4efe4', dark: '#12100d' };

  /* ---------- Toast ---------- */
  const toast = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2000);
  }

  /* ---------- 主题切换（默认纸色，可切夜读） ---------- */
  function refreshSwatches() {
    document.querySelectorAll('.swatch[data-var]').forEach((swatch) => {
      const value = getComputedStyle(root).getPropertyValue(swatch.dataset.var).trim();
      const hexEl = swatch.querySelector('[data-hex]');
      if (hexEl) hexEl.textContent = value;
    });
  }

  function applyTheme(theme) {
    root.dataset.theme = theme;
    if (metaTheme) metaTheme.setAttribute('content', themeColors[theme] || themeColors.light);
    if (themeToggle) {
      themeToggle.setAttribute('aria-label', theme === 'dark' ? '切换到纸色模式' : '切换到夜读模式');
    }
    refreshSwatches();
  }

  let savedTheme = null;
  try {
    savedTheme = localStorage.getItem('theme');
  } catch (_) {}

  applyTheme(savedTheme === 'dark' || savedTheme === 'light' ? savedTheme : 'light');

  themeToggle?.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    try {
      localStorage.setItem('theme', next);
    } catch (_) {}
  });

  /* ---------- 顶栏滚动状态 ---------- */
  const header = document.querySelector('.site-header');
  const onHeaderScroll = () => header?.classList.toggle('is-scrolled', window.scrollY > 8);
  onHeaderScroll();

  /* ---------- 移动端菜单 ---------- */
  const menuBtn = document.getElementById('menu-btn');
  const mobileNav = document.getElementById('mobile-nav');

  function setMenu(open) {
    if (!menuBtn || !mobileNav) return;
    mobileNav.hidden = !open;
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? '关闭菜单' : '打开菜单');
  }

  menuBtn?.addEventListener('click', () => {
    if (mobileNav) setMenu(mobileNav.hidden);
  });

  mobileNav?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenu(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setMenu(false);
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 760) setMenu(false);
  });

  /* ---------- 滚动显现 ---------- */
  const revealEls = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && revealEls.length) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* ---------- 文章列表筛选 ---------- */
  const filterBtns = document.querySelectorAll('.filter-btn[data-filter]');
  const archiveRows = document.querySelectorAll('.archive-list .post-row');
  const archiveCount = document.querySelector('.archive-count');

  if (filterBtns.length && archiveRows.length) {
    const updateCount = (visible) => {
      if (archiveCount) archiveCount.textContent = `共 ${visible} 篇文章`;
    };

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.dataset.filter;
        filterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        let visible = 0;
        archiveRows.forEach((row) => {
          const show = filter === 'all' || row.dataset.cat === filter;
          row.hidden = !show;
          if (show) visible += 1;
        });
        updateCount(visible);
      });
    });

    updateCount(archiveRows.length);

    // 支持 articles.html?cat=vuln 自动筛选
    const initialCat = new URLSearchParams(window.location.search).get('cat');
    if (initialCat) {
      const target = document.querySelector(`.filter-btn[data-filter="${initialCat}"]`);
      if (target) target.click();
    }
  }

  /* ---------- 阅读进度 + 目录高亮 ---------- */
  const progressBar = document.querySelector('.progress-bar');
  const tocLinks = Array.from(document.querySelectorAll('.toc a[href^="#"]'));
  const headings = Array.from(document.querySelectorAll('.prose h2[id], .prose h3[id]'));
  let tocTicking = false;

  function updateToc() {
    if (!tocLinks.length || !headings.length) return;
    const threshold = window.innerHeight * 0.28;
    let activeId = '';
    for (const heading of headings) {
      if (heading.getBoundingClientRect().top <= threshold) {
        activeId = heading.id;
      } else {
        break;
      }
    }
    if (!activeId) activeId = headings[0].id;
    tocLinks.forEach((link) => {
      link.classList.toggle('is-active', link.getAttribute('href') === `#${activeId}`);
    });
  }

  function updateProgress() {
    if (progressBar) {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      progressBar.style.width = `${ratio * 100}%`;
    }
    onHeaderScroll();
    if (!tocTicking) {
      tocTicking = true;
      window.requestAnimationFrame(() => {
        updateToc();
        tocTicking = false;
      });
    }
  }

  if (progressBar || header) {
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);
  }

  /* ---------- 复制 ---------- */
  async function copyText(text) {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (_) {}
    try {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      const ok = document.execCommand('copy');
      textarea.remove();
      return ok;
    } catch (_) {
      return false;
    }
  }

  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const ok = await copyText(btn.dataset.copy);
      showToast(ok ? '已复制到剪贴板' : '复制失败，请手动选择复制');
    });
  });

  document.querySelectorAll('.swatch[data-var]').forEach((swatch) => {
    swatch.addEventListener('click', async () => {
      const value = getComputedStyle(root).getPropertyValue(swatch.dataset.var).trim();
      const ok = await copyText(value);
      showToast(ok ? `已复制 ${swatch.dataset.var} · ${value}` : '复制失败，请手动选择复制');
    });
  });

  /* ---------- 页脚年份 ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
