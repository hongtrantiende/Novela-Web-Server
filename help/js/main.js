require.config({
  baseUrl: 'js',
  paths: { marked: 'marked.min', markedHighlight: 'marked-highlight.umd', highlight: 'highlight.min' },
  shim: { marked: { exports: 'marked' }, markedHighlight: { exports: 'markedHighlight' }, highlight: { exports: 'hljs' } }
});

require(['marked', 'markedHighlight', 'highlight'], (marked, mdhl, hljs) => {
  marked.use(mdhl.markedHighlight({
    langPrefix: 'hljs language-',
    highlight(code, lang) {
      return hljs.highlight(code, { language: hljs.getLanguage(lang) ? lang : 'txt' }).value;
    }
  }));

  const ui = window.LegadoWebUi;
  const viewer = document.getElementById('mdviewer');
  const nav = document.getElementById('help-topics');
  const search = document.getElementById('help-search');
  const errorBox = document.getElementById('help-error');
  const retryBtn = document.getElementById('help-retry');
  const meta = document.getElementById('help-article-meta');
  const toc = document.getElementById('help-toc');
  const pager = document.getElementById('help-pager');
  const sidebar = document.getElementById('help-sidebar');
  const backdrop = document.getElementById('help-backdrop');
  const menuBtn = document.getElementById('help-menu-btn');
  const closeBtn = document.getElementById('help-sidebar-close');
  const navEmpty = document.getElementById('help-nav-empty');
  const topicCurrent = document.getElementById('help-topic-current');

  const STR = {
    vi: {
      lead: 'Hướng dẫn nhanh và tài liệu tham khảo cho ứng dụng Novela và Web Service.',
      topics: 'Chủ đề',
      empty: 'Không có chủ đề phù hợp.',
      close: 'Đóng mục lục',
      error: 'Không tải được tài liệu. Hãy kiểm tra kết nối rồi thử lại.',
      retry: 'Thử lại',
      toc: 'Trong trang này',
      prev: 'Chủ đề trước',
      next: 'Chủ đề sau',
      loadFail: 'Không tải được tài liệu.',
      groups: { start: 'Bắt đầu', sources: 'Quản lý nguồn', reading: 'Đọc và cài đặt', rules: 'Quy tắc & công cụ', data: 'Sách & dữ liệu', about: 'Thông tin' }
    },
    en: {
      lead: 'Quick guides and reference for the Novela app and Web Service.',
      topics: 'Topics',
      empty: 'No matching topics.',
      close: 'Close topics',
      error: 'Could not load this document. Check your connection and try again.',
      retry: 'Retry',
      toc: 'On this page',
      prev: 'Previous topic',
      next: 'Next topic',
      loadFail: 'Could not load this document.',
      groups: { start: 'Getting started', sources: 'Sources', reading: 'Reading & settings', rules: 'Rules & tools', data: 'Books & data', about: 'About' }
    },
    zh: {
      lead: 'Novela \u5e94\u7528\u4e0e Web \u670d\u52a1\u7684\u5feb\u901f\u6307\u5357\u548c\u53c2\u8003\u6587\u6863\u3002',
      topics: '\u4e3b\u9898',
      empty: '\u6ca1\u6709\u5339\u914d\u7684\u4e3b\u9898\u3002',
      close: '\u5173\u95ed\u76ee\u5f55',
      error: '\u65e0\u6cd5\u52a0\u8f7d\u6b64\u6587\u6863\u3002\u8bf7\u68c0\u67e5\u8fde\u63a5\u540e\u91cd\u8bd5\u3002',
      retry: '\u91cd\u8bd5',
      toc: '\u672c\u9875\u5185\u5bb9',
      prev: '\u4e0a\u4e00\u4e3b\u9898',
      next: '\u4e0b\u4e00\u4e3b\u9898',
      loadFail: '\u65e0\u6cd5\u52a0\u8f7d\u6587\u6863\u3002',
      groups: { start: '\u5165\u95e8', sources: '\u4e66\u6e90\u7ba1\u7406', reading: '\u9605\u8bfb\u4e0e\u8bbe\u7f6e', rules: '\u89c4\u5219\u4e0e\u5de5\u5177', data: '\u4e66\u7c4d\u4e0e\u6570\u636e', about: '\u5173\u4e8e' }
    }
  };
  const GROUP_ORDER = ['start', 'sources', 'reading', 'rules', 'data', 'about'];
  const s = key => (STR[ui.language] && STR[ui.language][key]) || STR.vi[key] || key;
  const groupLabel = key => (STR[ui.language] && STR[ui.language].groups[key]) || (STR.vi.groups[key]) || key;

  let topics = [];
  let request = 0;

  const currentId = () => {
    try {
      const raw = decodeURIComponent(location.hash.slice(1).trim());
      return raw || 'appHelp';
    } catch {
      return 'appHelp';
    }
  };

  function applyChrome() {
    document.querySelectorAll('[data-help]').forEach(node => { node.textContent = s(node.dataset.help); });
    document.querySelectorAll('[data-help-label]').forEach(node => { node.setAttribute('aria-label', s(node.dataset.helpLabel)); });
    menuBtn.setAttribute('aria-label', s('topics'));
    sidebar.setAttribute('aria-label', s('topics'));
    search.setAttribute('aria-label', ui.t('Tìm trợ giúp'));
    nav.setAttribute('aria-label', s('topics'));
    backdrop.setAttribute('aria-label', s('close'));
    if (closeBtn) closeBtn.setAttribute('aria-label', s('close'));
  }

  function renderNav() {
    nav.replaceChildren();
    const keyword = search.value.trim().toLocaleLowerCase();
    let shown = 0;
    for (const group of GROUP_ORDER) {
      const list = topics.filter(topic => topic.group === group && (topic.title[ui.language] || '').toLocaleLowerCase().includes(keyword));
      if (!list.length) continue;
      const section = document.createElement('div');
      section.className = 'help-nav-group';
      const heading = document.createElement('p');
      heading.className = 'help-nav-group-title';
      heading.textContent = groupLabel(group);
      section.append(heading);
      for (const topic of list) {
        const a = document.createElement('a');
        a.href = '#' + topic.id;
        a.textContent = topic.title[ui.language] || topic.id;
        if (topic.id === currentId()) a.setAttribute('aria-current', 'page');
        a.addEventListener('click', closeSidebar);
        section.append(a);
        shown++;
      }
      nav.append(section);
    }
    const anyTopics = topics.some(topic => (topic.title[ui.language] || '').toLocaleLowerCase().includes(keyword));
    navEmpty.hidden = anyTopics;
    nav.hidden = !shown;
  }

  function renderMeta(topic) {
    meta.replaceChildren();
    if (!topic) return;
    const pill = document.createElement('span');
    pill.className = 'help-meta-group';
    pill.textContent = groupLabel(topic.group);
    meta.append(pill);
    topicCurrent.textContent = topic.title[ui.language] || topic.id;
  }

  function renderTOC() {
    toc.replaceChildren();
    const headings = [...viewer.querySelectorAll('h2')].filter(h => h.textContent.trim());
    if (headings.length < 2) {
      toc.hidden = true;
      return;
    }
    const used = new Map();
    const title = document.createElement('a');
    title.href = '#';
    title.textContent = s('toc');
    title.addEventListener('click', event => {
      event.preventDefault();
      viewer.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    toc.append(title);
    for (const h of headings) {
      const base = (h.textContent.trim().toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-+|-+$/g, '') || 'section');
      const count = (used.get(base) || 0) + 1;
      used.set(base, count);
      const id = count === 1 ? base : `${base}-${count}`;
      h.id = id;
      const a = document.createElement('a');
      a.href = '#' + id;
      a.textContent = h.textContent.trim();
      a.addEventListener('click', event => {
        event.preventDefault();
        h.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      toc.append(a);
    }
    toc.hidden = false;
  }

  function renderPager(topic) {
    pager.replaceChildren();
    if (!topic) return;
    const index = topics.findIndex(item => item.id === topic.id);
    if (index < 0) return;
    const prev = topics[index - 1];
    const next = topics[index + 1];
    const make = (item, direction) => {
      if (!item) return;
      const a = document.createElement('a');
      a.href = '#' + item.id;
      if (direction === 'next') {
        a.className = 'next';
        a.style.gridColumn = next && prev ? '' : '2';
      }
      const label = document.createElement('span');
      label.textContent = s(direction);
      const strong = document.createElement('strong');
      strong.textContent = item.title[ui.language] || item.id;
      a.append(label, strong);
      pager.append(a);
    };
    make(prev, 'prev');
    make(next, 'next');
  }

  function sanitize(root) {
    root.querySelectorAll('script,iframe,object,embed,style,link,meta,form').forEach(node => node.remove());
    root.querySelectorAll('*').forEach(node => {
      for (const attr of [...node.attributes]) {
        if (attr.name.toLowerCase().startsWith('on')) node.removeAttribute(attr.name);
        if ((attr.name === 'href' || attr.name === 'src') && /^\s*javascript:/i.test(attr.value)) node.removeAttribute(attr.name);
      }
    });
    root.querySelectorAll('a[href]').forEach(a => {
      const href = a.getAttribute('href') || '';
      if (/^https?:/i.test(href)) {
        a.setAttribute('target', '_blank');
        a.setAttribute('rel', 'noopener noreferrer');
      }
    });
  }

  function showError(flag) {
    errorBox.hidden = !flag;
    viewer.hidden = flag;
  }

  async function load() {
    const revision = ++request;
    const id = currentId();
    const topic = topics.find(item => item.id === id);
    renderNav();
    showError(false);
    if (!topic) {
      viewer.textContent = ui.t('Không tải được tài liệu.');
      meta.replaceChildren();
      toc.hidden = true;
      pager.replaceChildren();
      return;
    }
    renderMeta(topic);
    document.title = (topic.title[ui.language] || topic.id) + ' · Novela';
    viewer.textContent = ui.t('Đang tải…');
    toc.hidden = true;
    pager.replaceChildren();
    const url = new URL(`md/${ui.language}/${topic.id}.md`, location.href);
    try {
      const response = await fetch(url, { cache: 'no-cache' });
      if (!response.ok) throw new Error('document');
      const text = await response.text();
      if (revision !== request) return;
      viewer.innerHTML = marked.parse(text);
      sanitize(viewer);
      viewer.classList.remove('help-article-enter');
      void viewer.offsetWidth;
      viewer.classList.add('help-article-enter');
      renderTOC();
      renderPager(topic);
      window.scrollTo({ top: 0, behavior: 'auto' });
    } catch {
      if (revision !== request) return;
      viewer.textContent = '';
      showError(true);
      pager.replaceChildren();
    }
  }

  function openSidebar() {
    sidebar.classList.add('open');
    backdrop.hidden = false;
    menuBtn.setAttribute('aria-expanded', 'true');
    closeBtn.focus({ preventScroll: true });
  }

  function closeSidebar() {
    if (!sidebar.classList.contains('open')) return;
    sidebar.style.transition = '';
    sidebar.style.transform = '';
    sidebar.classList.remove('open');
    backdrop.hidden = true;
    menuBtn.setAttribute('aria-expanded', 'false');
  }

  // Swipe the mobile topics drawer left to close, mirroring the APK drawer gesture.
  let drawerDrag = null;
  sidebar.addEventListener('pointerdown', event => {
    if (window.innerWidth > 920 || event.pointerType === 'mouse') return;
    if (event.target.closest('input, button')) return;
    drawerDrag = { id: event.pointerId, x: event.clientX, y: event.clientY, dx: 0, active: false, t: Date.now() };
  });
  sidebar.addEventListener('pointermove', event => {
    if (!drawerDrag || event.pointerId !== drawerDrag.id) return;
    const dx = event.clientX - drawerDrag.x;
    const dy = event.clientY - drawerDrag.y;
    if (!drawerDrag.active) {
      if (Math.abs(dy) > Math.abs(dx) || Math.abs(dx) < 6) return;
      drawerDrag.active = true;
      sidebar.setPointerCapture(event.pointerId);
      sidebar.style.transition = 'none';
    }
    if (dx > 0) return;
    drawerDrag.dx = Math.max(dx, -sidebar.offsetWidth);
    sidebar.style.transform = `translateX(${drawerDrag.dx}px)`;
  });
  const endDrawerDrag = event => {
    if (!drawerDrag || event.pointerId !== drawerDrag.id) return;
    const drag = drawerDrag;
    drawerDrag = null;
    if (!drag.active) return;
    const fast = Date.now() - drag.t < 250 && drag.dx < -24;
    if (drag.dx < -70 || fast) {
      closeSidebar();
    } else {
      sidebar.style.transition = 'transform .26s cubic-bezier(.4,0,.2,1)';
      sidebar.style.transform = 'translateX(0)';
      setTimeout(() => {
        if (sidebar.classList.contains('open')) {
          sidebar.style.transition = '';
          sidebar.style.transform = '';
        }
      }, 280);
    }
  };
  sidebar.addEventListener('pointerup', endDrawerDrag);
  sidebar.addEventListener('pointercancel', endDrawerDrag);

  menuBtn.addEventListener('click', openSidebar);
  closeBtn.addEventListener('click', closeSidebar);
  backdrop.addEventListener('click', closeSidebar);
  document.addEventListener('keydown', event => { if (event.key === 'Escape') closeSidebar(); });
  search.addEventListener('input', renderNav);
  retryBtn.addEventListener('click', () => { void load(); });
  addEventListener('hashchange', () => { closeSidebar(); void load(); });
  addEventListener('legado-language-change', () => {
    applyChrome();
    renderNav();
    void load();
  });

  applyChrome();
  fetch('topics.json')
    .then(response => {
      if (!response.ok) throw new Error('topics');
      return response.json();
    })
    .then(data => {
      topics = Array.isArray(data) ? data : [];
      renderNav();
      return load();
    })
    .catch(() => {
      viewer.textContent = '';
      showError(true);
    });
});
