/* APK-style Book Source manager for Novela Web (standalone overlay) */
(function () {
  'use strict';
  if (window.__novelaSourceApkLoaded) return;
  window.__novelaSourceApkLoaded = true;

  const BOOK_ROUTE_RE = /^#\/bookSource(?:[/?]|$)/i;
  const RSS_ROUTE_RE = /^#\/rssSource(?:[/?]|$)/i;
  const routeMode = () => {
    const hash = location.hash || '';
    if (RSS_ROUTE_RE.test(hash)) return 'rss';
    if (BOOK_ROUTE_RE.test(hash)) return 'book';
    return null;
  };
  const RELAY_PATH_RE = /^\/d\/([A-Za-z0-9_-]{22,64}\.[A-Za-z0-9_-]{22})(?:\/|$)/;
  const RELAY_TOKEN_RE = /^[A-Za-z0-9_-]{16,64}\.[A-Za-z0-9_-]{32,64}$/;
  const TOKEN_STORAGE_KEY = 'legado_relay_token';
  const HEALTH_STORAGE_PREFIX = 'legado_source_health_v1:';

  const BOOK_TYPES = ['Văn bản', 'Âm thanh', 'Hình ảnh', 'Tập tin', 'Video'];
  const TABS = [
    { id: 'base', label: 'Cơ bản' },
    { id: 'search', label: 'Tìm kiếm' },
    { id: 'explore', label: 'Khám phá' },
    { id: 'info', label: 'Thông tin' },
    { id: 'toc', label: 'Chương' },
    { id: 'content', label: 'Nội dung' },
  ];

  const FIELD_SPECS = {
    base: [
      { path: 'bookSourceUrl', label: 'URL nguồn(sourceUrl)' },
      { path: 'bookSourceName', label: 'Tên nguồn(sourceName)' },
      { path: 'bookSourceGroup', label: 'Nhóm nguồn(sourceGroup)' },
      { path: 'bookSourceComment', label: 'Ghi chú nguồn(sourceComment)' },
      { path: 'loginUrl', label: 'URL đăng nhập(loginUrl)' },
      { path: 'loginUi', label: 'Giao diện đăng nhập(loginUi)' },
      { path: 'loginCheckJs', label: 'Js kiểm tra đăng nhập(loginCheckJs)' },
      { path: 'coverDecodeJs', label: 'Giải mã bìa Js(coverDecodeJs)' },
      { path: 'bookUrlPattern', label: 'Mẫu URL sách(bookUrlPattern)' },
      { path: 'header', label: 'HTTP Header' },
      { path: 'variableComment', label: 'Mô tả biến(variableComment)' },
      { path: 'concurrentRate', label: 'Tỷ lệ đồng thời(concurrentRate)' },
      { path: 'jsLib', label: 'jsLib' },
    ],
    search: [
      { path: 'searchUrl', label: 'URL tìm kiếm(url)' },
      { path: 'ruleSearch.checkKeyWord', label: 'Kiểm tra từ khóa(checkKeyWord)' },
      { path: 'ruleSearch.bookList', label: 'Danh sách sách(bookList)' },
      { path: 'ruleSearch.name', label: 'Tên sách(name)' },
      { path: 'ruleSearch.author', label: 'Tác giả(author)' },
      { path: 'ruleSearch.kind', label: 'Phân loại(kind)' },
      { path: 'ruleSearch.wordCount', label: 'Số từ(wordCount)' },
      { path: 'ruleSearch.lastChapter', label: 'Chương cuối(lastChapter)' },
      { path: 'ruleSearch.intro', label: 'Giới thiệu(intro)' },
      { path: 'ruleSearch.coverUrl', label: 'URL bìa(coverUrl)' },
      { path: 'ruleSearch.bookUrl', label: 'URL trang chi tiết(bookUrl)' },
    ],
    explore: [
      { path: 'exploreUrl', label: 'URL khám phá(url)' },
      { path: 'ruleExplore.bookList', label: 'Danh sách sách(bookList)' },
      { path: 'ruleExplore.name', label: 'Tên sách(name)' },
      { path: 'ruleExplore.author', label: 'Tác giả(author)' },
      { path: 'ruleExplore.kind', label: 'Phân loại(kind)' },
      { path: 'ruleExplore.wordCount', label: 'Số từ(wordCount)' },
      { path: 'ruleExplore.lastChapter', label: 'Chương cuối(lastChapter)' },
      { path: 'ruleExplore.intro', label: 'Giới thiệu(intro)' },
      { path: 'ruleExplore.coverUrl', label: 'URL bìa(coverUrl)' },
      { path: 'ruleExplore.bookUrl', label: 'URL trang chi tiết(bookUrl)' },
      { path: 'ruleExplore.pageParam', label: 'Tham số trang(pageParam)' },
      { path: 'homepageModules', label: 'Module trang chủ (JSON)' },
    ],
    info: [
      { path: 'ruleBookInfo.init', label: 'Khởi tạo thông tin sách(bookInfoInit)' },
      { path: 'ruleBookInfo.name', label: 'Tên sách(name)' },
      { path: 'ruleBookInfo.author', label: 'Tác giả(author)' },
      { path: 'ruleBookInfo.kind', label: 'Phân loại(kind)' },
      { path: 'ruleBookInfo.wordCount', label: 'Số từ(wordCount)' },
      { path: 'ruleBookInfo.lastChapter', label: 'Chương cuối(lastChapter)' },
      { path: 'ruleBookInfo.intro', label: 'Giới thiệu(intro)' },
      { path: 'ruleBookInfo.coverUrl', label: 'URL bìa(coverUrl)' },
      { path: 'ruleBookInfo.tocUrl', label: 'URL mục lục(tocUrl)' },
      { path: 'ruleBookInfo.canReName', label: 'Có thể đổi tên(canReName)' },
      { path: 'ruleBookInfo.downloadUrls', label: 'Quy tắc URL tải(downloadUrlRule(downloadUrls))' },
      { path: 'ruleBookInfo.relatedBooks', label: 'Sách liên quan(relatedBooks)' },
    ],
    toc: [
      { path: 'ruleToc.preUpdateJs', label: 'Js trước cập nhật(preUpdateJs)' },
      { path: 'ruleToc.chapterList', label: 'Danh sách chương(chapterList)' },
      { path: 'ruleToc.chapterName', label: 'Tên chương(chapterName)' },
      { path: 'ruleToc.chapterUrl', label: 'URL chương(chapterUrl)' },
      { path: 'ruleToc.formatJs', label: 'Quy tắc định dạng (formatJs)' },
      { path: 'ruleToc.isVolume', label: 'Là tập(isVolume)' },
      { path: 'ruleToc.updateTime', label: 'Thông tin chương(ChapterInfo)' },
      { path: 'ruleToc.isVip', label: 'Là vip(isVip)' },
      { path: 'ruleToc.isPay', label: 'Là trả phí(isPay)' },
      { path: 'ruleToc.nextTocUrl', label: 'URL mục lục tiếp theo(nextTocUrl)' },
    ],
    content: [
      { path: 'ruleContent.content', label: 'Nội dung(content)' },
      { path: 'ruleContent.subContent', label: 'Nội dung phụ(subContent)' },
      { path: 'ruleContent.title', label: 'Tên chương(chapterName)' },
      { path: 'ruleContent.nextContentUrl', label: 'URL nội dung tiếp theo(nextContentUrl)' },
      { path: 'ruleContent.webJs', label: 'Js web view(webJs)' },
      { path: 'ruleContent.sourceRegex', label: 'Regex nguồn(sourceRegex)' },
      { path: 'ruleContent.replaceRegex', label: 'Regex thay thế(replaceRegex)' },
      { path: 'ruleContent.imageStyle', label: 'Kiểu hình ảnh(imageStyle)' },
      { path: 'ruleContent.imageDecode', label: 'Giải mã ảnh(imageDecode)' },
      { path: 'ruleContent.payAction', label: 'Hành động trả phí(payAction)' },
      { path: 'ruleContent.callBackJs', label: 'Gọi lại Js(callBackJs)' },
      { path: 'ruleContent.themeAware', label: 'Theo giao diện đọc(themeAware)', bool: true },
    ],
  };

  const FIELD_MAP = {};
  for (const tab of Object.keys(FIELD_SPECS)) {
    for (const f of FIELD_SPECS[tab]) FIELD_MAP[f.path] = f;
  }

  const RSS_TYPES = ['Trang web', 'Hình ảnh', 'Video'];
  const LAYOUT_TYPES = ['Danh sách', 'Một cột', 'Hai cột', 'Thác nước', 'Ba cột'];
  const RSS_TABS = [
    { id: 'base', label: 'Cơ bản' },
    { id: 'start', label: 'Khởi động' },
    { id: 'list', label: 'Danh sách' },
    { id: 'webview', label: 'Web view' },
  ];
  const RSS_FIELD_SPECS = {
    base: [
      { path: 'sourceName', label: 'Tên nguồn(sourceName)' },
      { path: 'sourceUrl', label: 'URL nguồn(sourceUrl)' },
      { path: 'sourceIcon', label: 'Biểu tượng nguồn(sourceIcon)' },
      { path: 'sourceGroup', label: 'Nhóm nguồn(sourceGroup)' },
      { path: 'sourceComment', label: 'Ghi chú nguồn(sourceComment)' },
      { path: 'searchUrl', label: 'URL tìm kiếm(url)' },
      { path: 'sortUrl', label: 'URL sắp xếp(sortUrl)' },
      { path: 'loginUrl', label: 'URL đăng nhập(loginUrl)' },
      { path: 'loginUi', label: 'Giao diện đăng nhập(loginUi)' },
      { path: 'loginCheckJs', label: 'Js kiểm tra đăng nhập(loginCheckJs)' },
      { path: 'coverDecodeJs', label: 'Giải mã bìa Js(coverDecodeJs)' },
      { path: 'header', label: 'HTTP Header' },
      { path: 'variableComment', label: 'Mô tả biến(variableComment)' },
      { path: 'concurrentRate', label: 'Tỷ lệ đồng thời(concurrentRate)' },
      { path: 'jsLib', label: 'jsLib' },
    ],
    start: [
      { path: 'startHtml', label: 'Văn bản HTML trang khởi động' },
      { path: 'startStyle', label: 'Văn bản kiểu trang khởi động' },
      { path: 'startJs', label: 'JS trang khởi động (startJs)' },
      { path: 'preloadJs', label: 'JS chèn trước (preloadJs)' },
    ],
    list: [
      { path: 'ruleArticles', label: 'Quy tắc bài viết(ruleArticles)' },
      { path: 'ruleNextPage', label: 'Quy tắc bài tiếp theo(ruleNextArticles)' },
      { path: 'ruleTitle', label: 'Quy tắc tiêu đề(ruleTitle)' },
      { path: 'rulePubDate', label: 'Quy tắc ngày đăng(rulePubDate)' },
      { path: 'ruleDescription', label: 'Quy tắc mô tả(ruleDescription)' },
      { path: 'ruleImage', label: 'Quy tắc hình ảnh(ruleImage)' },
      { path: 'ruleLink', label: 'Quy tắc liên kết(ruleLink)' },
    ],
    webview: [
      { path: 'ruleContent', label: 'Quy tắc nội dung(ruleContent)' },
      { path: 'style', label: 'Kiểu(style)' },
      { path: 'injectJs', label: 'Chèn js(injectJs)' },
      { path: 'contentWhitelist', label: 'Danh sách trắng (contentWhitelist)' },
      { path: 'contentBlacklist', label: 'Danh sách đen (contentBlacklist)' },
      { path: 'shouldOverrideUrlLoading', label: 'JS chặn chuyển URL' },
    ],
  };
  const RSS_FIELD_MAP = {};
  for (const tab of Object.keys(RSS_FIELD_SPECS)) {
    for (const f of RSS_FIELD_SPECS[tab]) RSS_FIELD_MAP[f.path] = f;
  }
  const isRss = () => state.mode === 'rss';
  const urlKey = () => (isRss() ? 'sourceUrl' : 'bookSourceUrl');
  const nameKey = () => (isRss() ? 'sourceName' : 'bookSourceName');
  const groupKey = () => (isRss() ? 'sourceGroup' : 'bookSourceGroup');
  const commentKey = () => (isRss() ? 'sourceComment' : 'bookSourceComment');
  const sourceUrlOf = (s) => str((s || {})[urlKey()]);
  const sourceNameOf = (s) => str((s || {})[nameKey()]);
  const sourceGroupOf = (s) => str((s || {})[groupKey()]);
  const sourceCommentOf = (s) => str((s || {})[commentKey()]);
  const currentTabs = () => (isRss() ? RSS_TABS : TABS);
  const currentFieldSpecs = (tab) => (isRss() ? RSS_FIELD_SPECS : FIELD_SPECS)[tab] || [];
  const currentFieldMap = () => (isRss() ? RSS_FIELD_MAP : FIELD_MAP);
  const sourcesEndpoint = () => (isRss() ? 'getRssSources' : 'getBookSources');
  const saveSourceEndpoint = () => (isRss() ? 'saveRssSource' : 'saveBookSource');
  const saveSourcesEndpoint = () => (isRss() ? 'saveRssSources' : 'saveBookSources');
  const deleteSourcesEndpoint = () => (isRss() ? 'deleteRssSources' : 'deleteBookSources');
  const sourceLabel = () => (isRss() ? 'nguồn RSS' : 'nguồn sách');

  const HEALTH_REASONS = {
    timeout: 'Nguồn phản hồi quá lâu.',
    sourceError: 'Không lấy được dữ liệu ở bước này.',
    noSearch: 'Nguồn này không có rule tìm kiếm.',
    noBooks: 'Không tìm được truyện với từ khóa thử.',
    noChapters: 'Nguồn không trả về mục lục.',
    noReadableChapter: 'Không có chương đọc được để thử.',
    noContentRule: 'Nguồn không có rule nội dung.',
    noContent: 'Chương thử không có văn bản.',
    unsupported: 'Chỉ hỗ trợ truyện chữ.',
    disabled: 'Nguồn đã tắt.',
    invalidInput: 'Từ khóa hoặc nguồn không hợp lệ.',
    unavailable: 'Không tải được dữ liệu kiểm tra nguồn.',
    busy: 'Máy chủ đang kiểm tra một nguồn khác.',
  };
  const HEALTH_STEP_LABELS = { search: 'Tìm kiếm', detail: 'Chi tiết', catalog: 'Mục lục', content: 'Nội dung' };
  const HEALTH_STEP_STATUS = { ok: 'Đạt', failed: 'Lỗi', skipped: 'Bỏ qua' };
  const HEALTH_MISSING_LABELS = { title: 'Tên sách', author: 'Tác giả', intro: 'Giới thiệu', cover: 'Ảnh bìa' };
  const HEALTH_STATUS_FILTERS = [
    ['all', 'Tất cả'],
    ['untested', 'Chưa kiểm tra'],
    ['ok', 'Đạt'],
    ['slow', 'Chậm'],
    ['failed', 'Lỗi'],
    ['disabled', 'Đã tắt'],
  ];

  const DEBUG_TARGETS = [
    ['search', 'Tìm kiếm', 'Từ khóa tìm kiếm'],
    ['explore', 'Khám phá', 'URL khám phá'],
    ['info', 'Chi tiết', 'URL trang chi tiết'],
    ['toc', 'Mục lục', 'URL trang mục lục'],
    ['content', 'Nội dung', 'URL trang nội dung'],
  ];
  const RSS_DEBUG_TARGETS = [
    ['search', 'Tìm kiếm', 'Từ khóa tìm kiếm'],
    ['sort', 'Danh mục', 'URL danh mục'],
    ['content', 'Nội dung', 'URL trang nội dung hoặc liên kết @js'],
  ];
  const DEBUG_TARGET_MAP = {};
  const RSS_DEBUG_TARGET_MAP = {};
  for (const t of DEBUG_TARGETS) DEBUG_TARGET_MAP[t[0]] = t;
  for (const t of RSS_DEBUG_TARGETS) RSS_DEBUG_TARGET_MAP[t[0]] = t;
  const currentDebugTargets = () => (isRss() ? RSS_DEBUG_TARGETS : DEBUG_TARGETS);
  const debugTarget = (id) => {
    const map = isRss() ? RSS_DEBUG_TARGET_MAP : DEBUG_TARGET_MAP;
    return map[id] || map.search;
  };

  const ICONS = {
    back: 'M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z',
    search: 'M15.5 14h-.79l-.28-.27a6.5 6.5 0 1 0-.7.7l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0A4.5 4.5 0 1 1 14 9.5 4.5 4.5 0 0 1 9.5 14z',
    filter: 'M4.25 5.61C6.27 8.2 10 13 10 13v6c0 .55.45 1 1 1h2c.55 0 1-.45 1-1v-6s3.72-4.8 5.74-7.39A1 1 0 0 0 18.95 4H5.04a1 1 0 0 0-.79 1.61z',
    more: 'M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z',
    add: 'M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z',
    edit: 'M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34a.9959.9959 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z',
    check: 'M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z',
    close: 'M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z',
    delete: 'M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z',
    save: 'M17 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V7l-4-4zm-5 16c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3zm3-10H5V5h10v4z',
    bug: 'M20 8h-2.81c-.45-.78-1.07-1.45-1.82-1.96L17 4.41 15.59 3l-2.17 2.17C12.96 5.06 12.49 5 12 5s-.96.06-1.42.17L8.41 3 7 4.41l1.62 1.63C7.88 6.55 7.26 7.22 6.81 8H4v2h2.09c-.05.33-.09.66-.09 1v1H4v2h2v1c0 .34.04.67.09 1H4v2h2.81c1.04 1.79 2.97 3 5.19 3s4.15-1.21 5.19-3H20v-2h-2.09c.05-.33.09-.66.09-1v-1h2v-2h-2v-1c0-.34-.04-.67-.09-1H20V8zm-6 8h-4v-2h4v2zm0-4h-4v-2h4v2z',
    play: 'M8 5v14l11-7z',
    stop: 'M6 6h12v12H6z',
    refresh: 'M17.65 6.35A7.958 7.958 0 0 0 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08A5.99 5.99 0 0 1 12 18c-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z',
    chevron: 'M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z',
    external: 'M19 19H5V5h7V3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2v-7h-2v7zM14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3h-7z',
    checkAll: 'M18 7l-1.41-1.41-6.34 6.34 1.41 1.41L18 7zm4.24-1.41L11.66 16.17 7.5 12l-1.41 1.41L11.66 19l12-12-1.42-1.42zM.41 13.41L6 19l1.41-1.41L1.83 12 .41 13.41z',
    info: 'M11 7h2v2h-2V7zm0 4h2v6h-2v-6zm1-9C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z',
  };

  const icon = (name) =>
    `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${ICONS[name] || ICONS.info}"></path></svg>`;

  const esc = (v) =>
    String(v == null ? '' : v)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');

  const str = (v) => (v == null ? '' : typeof v === 'string' ? v : String(v));
  const clone = (v) => JSON.parse(JSON.stringify(v == null ? {} : v));
  const isObject = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);

  function getPath(obj, path) {
    if (!isObject(obj)) return '';
    const parts = String(path).split('.');
    let cur = obj;
    for (let i = 0; i < parts.length - 1; i++) {
      const next = cur[parts[i]];
      if (!isObject(next)) return '';
      cur = next;
    }
    const val = cur[parts[parts.length - 1]];
    if (val == null) return '';
    return typeof val === 'string' ? val : typeof val === 'object' ? JSON.stringify(val) : String(val);
  }

  function setPath(obj, path, value) {
    const parts = String(path).split('.');
    let cur = obj;
    for (let i = 0; i < parts.length - 1; i++) {
      const key = parts[i];
      if (!isObject(cur[key])) cur[key] = {};
      cur = cur[key];
    }
    const last = parts[parts.length - 1];
    if (String(value == null ? '' : value).trim() === '') delete cur[last];
    else cur[last] = String(value);
  }

  function boolAt(obj, path, fallback) {
    if (!isObject(obj)) return !!fallback;
    const parts = String(path).split('.');
    let cur = obj;
    for (let i = 0; i < parts.length - 1; i++) {
      const next = cur[parts[i]];
      if (!isObject(next)) return !!fallback;
      cur = next;
    }
    const val = cur[parts[parts.length - 1]];
    if (typeof val === 'boolean') return val;
    if (typeof val === 'string') {
      const t = val.trim();
      if (t === 'true') return true;
      if (t === 'false') return false;
    }
    return !!fallback;
  }

  function setBoolPath(obj, path, value) {
    const parts = String(path).split('.');
    let cur = obj;
    for (let i = 0; i < parts.length - 1; i++) {
      const key = parts[i];
      if (!isObject(cur[key])) cur[key] = {};
      cur = cur[key];
    }
    cur[parts[parts.length - 1]] = !!value;
  }

  const srcEnabled = (s) => boolAt(s || {}, 'enabled', true);
  const srcExplore = (s) => boolAt(s || {}, 'enabledExplore', true);
  const srcCookieJar = (s) => boolAt(s || {}, 'enabledCookieJar', true);
  const srcEventListener = (s) => boolAt(s || {}, 'eventListener', false);
  const srcCustomButton = (s) => boolAt(s || {}, 'customButton', false);
  const srcType = (s) => {
    const n = Number((s || {}).bookSourceType);
    return Number.isFinite(n) && n >= 0 && n <= 4 ? Math.floor(n) : 0;
  };
  const rssType = (s) => {
    const n = Number((s || {}).type);
    return Number.isFinite(n) && n >= 0 && n <= 2 ? Math.floor(n) : 0;
  };
  const rssStyle = (s) => {
    const n = Number((s || {}).articleStyle);
    return Number.isFinite(n) && n >= 0 && n <= 4 ? Math.floor(n) : 0;
  };
  const hasExploreUrl = (s) => str((s || {}).exploreUrl).trim() !== '';
  const hasLoginUrl = (s) => str((s || {}).loginUrl).trim() !== '';
  const isHttpUrl = (v) => /^https?:\/\//i.test(str(v).trim());
  const lastUpdate = (s) => {
    const n = Number((s || {}).lastUpdateTime);
    return Number.isFinite(n) ? n : 0;
  };
  const respondTime = (s) => {
    const n = Number((s || {}).respondTime);
    return Number.isFinite(n) ? n : 180000;
  };
  const customOrder = (s) => {
    const n = Number((s || {}).customOrder);
    return Number.isFinite(n) ? n : 0;
  };
  const weightValue = (s) => {
    const n = Number((s || {}).weight);
    return Number.isFinite(n) ? n : 0;
  };
  const sourceId = (url) => md5(str(url)).toLowerCase().slice(0, 24);

  function splitGroups(group) {
    const out = [];
    const seen = new Set();
    for (const part of str(group).split(/[,;，；]/)) {
      const name = part.trim();
      if (!name || seen.has(name)) continue;
      seen.add(name);
      out.push(name);
    }
    return out;
  }

  function joinGroups(arr) {
    return arr.filter(Boolean).join(',');
  }

  function domainOf(url) {
    const raw = str(url).trim();
    try {
      const u = new URL(raw);
      if (!u.hostname) return '#';
      const host = u.hostname;
      if (/^\d{1,3}(\.\d{1,3}){3}$/.test(host) || host.includes(':')) return host;
      const parts = host.split('.');
      if (parts.length <= 2) return host;
      const last = parts[parts.length - 1];
      const second = parts[parts.length - 2];
      if (['co', 'com', 'net', 'org', 'gov', 'edu', 'ac'].includes(second) && last.length === 2) {
        return parts.slice(-3).join('.');
      }
      return parts.slice(-2).join('.');
    } catch (_) {
      return '#';
    }
  }

  /* ---------- MD5 ---------- */
  function md5(input) {
    const bytes = new TextEncoder().encode(String(input));
    const s = [
      7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22,
      5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20,
      4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23,
      6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21,
    ];
    const K = new Uint32Array(64);
    for (let i = 0; i < 64; i++) K[i] = Math.floor(Math.abs(Math.sin(i + 1)) * 4294967296) >>> 0;
    const origLen = bytes.length;
    const bitLen = origLen * 8;
    let paddedLen = origLen + 1;
    while (paddedLen % 64 !== 56) paddedLen++;
    paddedLen += 8;
    const buf = new Uint8Array(paddedLen);
    buf.set(bytes);
    buf[origLen] = 0x80;
    const dv = new DataView(buf.buffer);
    dv.setUint32(paddedLen - 8, bitLen >>> 0, true);
    dv.setUint32(paddedLen - 4, Math.floor(bitLen / 4294967296) >>> 0, true);
    let a0 = 0x67452301;
    let b0 = 0xefcdab89;
    let c0 = 0x98badcfe;
    let d0 = 0x10325476;
    const M = new Uint32Array(16);
    for (let chunk = 0; chunk < paddedLen; chunk += 64) {
      for (let i = 0; i < 16; i++) M[i] = dv.getUint32(chunk + i * 4, true);
      let A = a0, B = b0, C = c0, D = d0;
      for (let i = 0; i < 64; i++) {
        let F, g;
        if (i < 16) {
          F = (B & C) | (~B & D);
          g = i;
        } else if (i < 32) {
          F = (D & B) | (~D & C);
          g = (5 * i + 1) % 16;
        } else if (i < 48) {
          F = B ^ C ^ D;
          g = (3 * i + 5) % 16;
        } else {
          F = C ^ (B | ~D);
          g = (7 * i) % 16;
        }
        F = (F + A + K[i] + M[g]) >>> 0;
        A = D;
        D = C;
        C = B;
        const shift = s[i];
        B = (B + ((F << shift) | (F >>> (32 - shift)))) >>> 0;
      }
      a0 = (a0 + A) >>> 0;
      b0 = (b0 + B) >>> 0;
      c0 = (c0 + C) >>> 0;
      d0 = (d0 + D) >>> 0;
    }
    const out = new Uint8Array(16);
    const odv = new DataView(out.buffer);
    odv.setUint32(0, a0, true);
    odv.setUint32(4, b0, true);
    odv.setUint32(8, c0, true);
    odv.setUint32(12, d0, true);
    let hex = '';
    for (let i = 0; i < out.length; i++) hex += out[i].toString(16).padStart(2, '0');
    return hex;
  }

  /* ---------- Server / relay / auth ---------- */
  function relayInfo(urlStr) {
    try {
      const u = new URL(urlStr, location.href);
      const m = RELAY_PATH_RE.exec(u.pathname);
      if (!m) return null;
      const device = m[1];
      const path = `/d/${device}/`;
      const httpBase = new URL(path, u.origin).href;
      const ws = new URL(path, u.origin);
      ws.protocol = u.protocol === 'https:' ? 'wss:' : 'ws:';
      return { device, httpBase, websocketBase: ws.href };
    } catch (_) {
      return null;
    }
  }

  function captureRelayTokenFromHash() {
    try {
      const hash = location.hash || '';
      const qi = hash.indexOf('?');
      if (qi < 0) return;
      const params = new URLSearchParams(hash.slice(qi + 1));
      const tok = params.get('relay_token') || params.get('token');
      if (!tok) return;
      params.delete('relay_token');
      params.delete('token');
      const route = hash.slice(0, qi) || '#/';
      const rest = params.toString();
      const next = `${location.pathname}${location.search}${route}${rest ? `?${rest}` : ''}`;
      history.replaceState(null, '', next);
      if (RELAY_TOKEN_RE.test(tok)) sessionStorage.setItem(TOKEN_STORAGE_KEY, tok);
    } catch (_) {}
  }

  function getRelayToken() {
    try {
      const t = sessionStorage.getItem(TOKEN_STORAGE_KEY);
      if (t && RELAY_TOKEN_RE.test(t)) return t;
    } catch (_) {}
    return null;
  }

  function utf8Base64(text) {
    const bytes = new TextEncoder().encode(text);
    let bin = '';
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin);
  }

  function deriveServer() {
    const relay = relayInfo(location.href);
    if (relay) {
      return {
        relay: true,
        base: relay.httpBase,
        wsBase: relay.websocketBase,
        token: getRelayToken(),
        basic: null,
        keyBaseUrl: relay.httpBase,
      };
    }
    let raw = location.origin;
    try {
      const stored = localStorage.getItem('remoteUrl');
      if (stored) raw = stored;
    } catch (_) {}
    let parsed;
    try {
      parsed = new URL(raw, location.href);
    } catch (_) {
      parsed = new URL(location.origin);
    }
    if (!/^https?:$/.test(parsed.protocol)) parsed = new URL(location.origin);
    let basic = null;
    if (parsed.username || parsed.password) {
      const user = decodeURIComponent(parsed.username || '');
      const pass = decodeURIComponent(parsed.password || '');
      basic = 'Basic ' + utf8Base64(`${user}:${pass}`);
      parsed.username = '';
      parsed.password = '';
    }
    const keyBaseUrl = parsed.href;
    const normalizedBase = new URL(parsed.href);
    if (!normalizedBase.pathname.endsWith('/')) normalizedBase.pathname += '/';
    const ws = new URL(normalizedBase.href);
    ws.protocol = normalizedBase.protocol === 'https:' ? 'wss:' : 'ws:';
    ws.port = normalizedBase.port !== '' ? String(Number(normalizedBase.port) + 1) : '';
    return {
      relay: false,
      base: normalizedBase.href,
      wsBase: ws.href,
      token: null,
      basic,
      keyBaseUrl,
    };
  }

  async function api(endpoint, options) {
    const opts = options || {};
    const srv = deriveServer();
    let url;
    try {
      url = new URL(endpoint, srv.base);
    } catch (_) {
      throw new Error('Địa chỉ máy chủ không hợp lệ.');
    }
    if (opts.params) {
      for (const [k, v] of Object.entries(opts.params)) {
        if (v != null) url.searchParams.set(k, String(v));
      }
    }
    const headers = {};
    if (srv.relay && srv.token) headers.Authorization = `Bearer ${srv.token}`;
    else if (srv.basic) headers.Authorization = srv.basic;
    let body;
    if (opts.body !== undefined) {
      headers['Content-Type'] = 'application/json';
      body = JSON.stringify(opts.body);
    }
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), opts.timeout || 20000);
    try {
      const res = await fetch(url.href, {
        method: opts.method || 'GET',
        headers,
        body,
        cache: 'no-store',
        credentials: srv.relay ? 'same-origin' : 'omit',
        signal: ctrl.signal,
      });
      const text = await res.text();
      let data = null;
      if (text) {
        try {
          data = JSON.parse(text);
        } catch (_) {
          data = null;
        }
      }
      if (!res.ok) {
        const msg = data && data.errorMsg ? data.errorMsg : `HTTP ${res.status}`;
        const err = new Error(msg);
        err.code = msg;
        err.httpStatus = res.status;
        throw err;
      }
      if (data === null) throw new Error('Máy chủ trả về dữ liệu sai định dạng');
      if (isObject(data) && typeof data.isSuccess === 'boolean') {
        if (!data.isSuccess) {
          const msg = data.errorMsg || 'Yêu cầu thất bại';
          const err = new Error(msg);
          err.code = msg;
          throw err;
        }
        return data;
      }
      return { isSuccess: true, data, errorMsg: '' };
    } catch (e) {
      if (e && e.name === 'AbortError') throw new Error('Hết thời gian kết nối máy chủ.');
      throw e;
    } finally {
      clearTimeout(timer);
    }
  }

  function localizeMessage(msg, fallback) {
    const raw = str(msg).trim();
    if (!raw) return fallback || 'Đã xảy ra lỗi.';
    if (HEALTH_REASONS[raw]) return HEALTH_REASONS[raw];
    return raw;
  }

  /* ---------- Parsing / RuleComplete ---------- */
  const RULE_NEED_COMPLETE =
    /(?<!(@|\/|^|[|%&]{2})(attr|text|ownText|textNodes|href|content|html|alt|all|value|src)(\(\))?)(?<seq>&{2}|%%|\|\||$)/g;
  const RULE_NOT_COMPLETE = /^:|^##|\{\{|@js:|<js>|@Json:|\$\./;
  const RULE_FIX_IMG_INFO =
    /(?<=(^|tag\.|[+/@>~| &]))img(?<at>(\[@?.+\]|\.[-\w]+)?)[@/]+text(\(\))?(?<seq>&{2}|%%|\|\||$)/g;
  const RULE_IS_XPATH = /^\/\/|^@Xpath:/;

  function autoCompleteRule(rules, preRule, type) {
    if (rules == null || rules === '') return rules;
    const rule = String(rules);
    if (RULE_NOT_COMPLETE.test(rule)) return rules;
    if (preRule != null && RULE_NOT_COMPLETE.test(String(preRule))) return rules;
    let cleaned = rule;
    let tail = '';
    const splitRe = /##|,\{/;
    const match = splitRe.exec(rule);
    if (match) {
      cleaned = rule.slice(0, match.index);
      tail = rule.slice(match.index);
    }
    const isXpath = RULE_IS_XPATH.test(cleaned);
    const t = Number(type) || 1;
    const textSuffix = isXpath ? '//text()' : '@text';
    const linkSuffix = isXpath ? '//@href' : '@href';
    const imgSuffix = isXpath ? '//@src' : '@src';
    const imgAlt = isXpath ? (at, seq) => `img${at || ''}/@alt${seq || ''}` : (at, seq) => `img${at || ''}@alt${seq || ''}`;
    if (t === 1) {
      let out = cleaned.replace(RULE_NEED_COMPLETE, (_m, _p1, _p2, _p3, groups) => {
        const seq = (groups && groups.seq) || '';
        return textSuffix + seq;
      });
      out = out.replace(RULE_FIX_IMG_INFO, (_m, _p1, _p2, _p3, groups) => {
        const at = (groups && groups.at) || '';
        const seq = (groups && groups.seq) || '';
        return imgAlt(at, seq);
      });
      return out + tail;
    }
    if (t === 2) {
      return cleaned.replace(RULE_NEED_COMPLETE, (_m, _p1, _p2, _p3, groups) => linkSuffix + ((groups && groups.seq) || '')) + tail;
    }
    if (t === 3) {
      return cleaned.replace(RULE_NEED_COMPLETE, (_m, _p1, _p2, _p3, groups) => imgSuffix + ((groups && groups.seq) || '')) + tail;
    }
    return rules;
  }

  function applyAutoCompleteToDraft(draft) {
    if (isRss()) {
      const preRule = str(draft.ruleArticles);
      const complete = (field, type) => {
        if (typeof draft[field] !== 'string') return;
        const next = autoCompleteRule(draft[field], preRule, type);
        if (typeof next === 'string') draft[field] = next;
      };
      complete('ruleNextPage', 2);
      complete('ruleTitle', 1);
      complete('rulePubDate', 1);
      complete('ruleDescription', 1);
      complete('ruleImage', 3);
      complete('ruleLink', 1);
      complete('ruleContent', 1);
      return;
    }
    const groups = [
      ['ruleSearch', 'searchUrl'],
      ['ruleExplore', 'exploreUrl'],
    ];
    const completeRule = (ruleObj, field, preRule, type) => {
      if (!isObject(ruleObj) || !(field in ruleObj)) return;
      if (typeof ruleObj[field] !== 'string') return;
      const next = autoCompleteRule(ruleObj[field], preRule, type);
      if (typeof next === 'string') ruleObj[field] = next;
    };
    for (const [key] of groups) {
      const ruleObj = draft[key];
      if (!isObject(ruleObj)) continue;
      const preRule = str(ruleObj.bookList);
      completeRule(ruleObj, 'name', preRule, 1);
      completeRule(ruleObj, 'author', preRule, 1);
      completeRule(ruleObj, 'kind', preRule, 1);
      completeRule(ruleObj, 'wordCount', preRule, 1);
      completeRule(ruleObj, 'lastChapter', preRule, 1);
      completeRule(ruleObj, 'intro', preRule, 1);
      completeRule(ruleObj, 'coverUrl', preRule, 3);
      completeRule(ruleObj, 'bookUrl', preRule, 2);
    }
  }

  async function fetchText(url) {
    const res = await fetch(url, { credentials: 'omit', cache: 'no-store' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.text();
  }

  function normalizeDraftFlags(obj) {
    if (!isObject(obj)) return obj;
    const out = obj;
    out.enabled = boolAt(obj, 'enabled', true);
    if (state.mode === 'rss') {
      out.singleUrl = boolAt(obj, 'singleUrl', false);
      out.enabledCookieJar = boolAt(obj, 'enabledCookieJar', true);
      out.preload = boolAt(obj, 'preload', false);
      const t = Number(obj.type);
      out.type = Number.isFinite(t) && t >= 0 && t <= 2 ? Math.floor(t) : 0;
      const s = Number(obj.articleStyle);
      out.articleStyle = Number.isFinite(s) && s >= 0 && s <= 4 ? Math.floor(s) : 0;
      return out;
    }
    out.enabledExplore = boolAt(obj, 'enabledExplore', true);
    out.enabledCookieJar = boolAt(obj, 'enabledCookieJar', true);
    out.eventListener = boolAt(obj, 'eventListener', false);
    out.customButton = boolAt(obj, 'customButton', false);
    const t = Number(obj.bookSourceType);
    out.bookSourceType = Number.isFinite(t) && t >= 0 && t <= 4 ? Math.floor(t) : 0;
    return out;
  }

  async function parseSingleSource(text, depth) {
    const d = depth || 0;
    let raw = String(text == null ? '' : text).trim();
    if (!raw) throw new Error('Định dạng sai');
    if (/^https?:\/\//i.test(raw)) {
      if (d > 3) throw new Error('Định dạng sai');
      raw = (await fetchText(raw)).trim();
      return parseSingleSource(raw, d + 1);
    }
    let data;
    try {
      data = JSON.parse(raw);
    } catch (_) {
      throw new Error('Định dạng sai');
    }
    if (Array.isArray(data)) {
      if (!data.length) throw new Error('Định dạng sai');
      if (raw.includes('ruleSearchUrl') || raw.includes('ruleFindUrl')) throw new Error('Định dạng sai');
      const first = data[0];
      if (!isObject(first)) throw new Error('Định dạng sai');
      return clone(first);
    }
    if (isObject(data)) {
      if (raw.includes('ruleSearchUrl') || raw.includes('ruleFindUrl')) throw new Error('Định dạng sai');
      return clone(data);
    }
    throw new Error('Định dạng sai');
  }

  async function parseImportSources(text, depth) {
    const d = depth || 0;
    let raw = String(text == null ? '' : text).trim();
    if (!raw) throw new Error('Định dạng sai');
    if (/^https?:\/\//i.test(raw)) {
      if (d > 3) throw new Error('Định dạng sai');
      raw = (await fetchText(raw)).trim();
      return parseImportSources(raw, d + 1);
    }
    let data;
    try {
      data = JSON.parse(raw);
    } catch (_) {
      throw new Error('Định dạng sai');
    }
    if (Array.isArray(data)) {
      if (raw.includes('ruleSearchUrl') || raw.includes('ruleFindUrl')) throw new Error('Định dạng sai');
      const list = data.filter((x) => isObject(x));
      if (!list.length) throw new Error('Định dạng sai');
      return list.map(clone);
    }
    if (isObject(data)) {
      if (Array.isArray(data.sourceUrls)) {
        const all = [];
        for (const u of data.sourceUrls) {
          if (typeof u !== 'string') throw new Error('Định dạng sai');
          const part = await parseImportSources(u, d + 1);
          all.push(...part);
        }
        if (!all.length) throw new Error('Định dạng sai');
        return all;
      }
      if (raw.includes('ruleSearchUrl') || raw.includes('ruleFindUrl')) throw new Error('Định dạng sai');
      return [clone(data)];
    }
    throw new Error('Định dạng sai');
  }

  /* ---------- State / DOM refs ---------- */
  const state = {
    mode: 'book',
    view: 'list',
    loading: false,
    error: '',
    sources: [],
    searchMode: false,
    searchQuery: '',
    filterKey: null,
    selected: new Set(),
    sort: 'default',
    ascending: true,
    groupByDomain: false,
    modal: null,
    edit: null,
    debug: null,
    health: null,
  };

  let overlayEl = null;
  let appEl = null;
  let layerEl = null;
  let toastHostEl = null;
  let renderedView = '';
  let routeTimer = null;
  let resizeHandler = null;
  let suppressClickUntil = 0;
  let longPress = null;
  let modalCloseTimer = null;
  let sheetSwipe = null;

  const isRouteActive = () => routeMode() !== null;

  function toast(message, ms) {
    if (!toastHostEl) return;
    const el = document.createElement('div');
    el.className = 'src-toast';
    el.textContent = str(message);
    toastHostEl.appendChild(el);
    setTimeout(() => {
      el.style.transition = 'opacity .18s';
      el.style.opacity = '0';
      setTimeout(() => el.remove(), 220);
    }, ms || 2400);
  }

  function openDialog(opts) {
    state.modal = Object.assign(
      {
        type: 'dialog',
        title: '',
        text: '',
        confirmText: 'Xác nhận',
        cancelText: 'Hủy',
        danger: false,
        inputLabel: '',
        inputValue: '',
        inputPlaceholder: '',
        onConfirm: null,
        onCancel: null,
      },
      opts || {}
    );
    renderModal();
  }

  function openMenu(anchorEl, items, title) {
    let rect = { left: window.innerWidth - 260, right: window.innerWidth - 10, top: 70, bottom: 70 };
    if (anchorEl && anchorEl.getBoundingClientRect) {
      const r = anchorEl.getBoundingClientRect();
      rect = { left: r.left, right: r.right, top: r.top, bottom: r.bottom };
    }
    state.modal = { type: 'menu', items: items.filter(Boolean), title: title || '', rect };
    renderModal();
  }

  function closeModal() {
    state.modal = null;
    renderModal();
  }

  function showSheet(modal) {
    state.modal = modal;
    renderModal();
  }

  /* ---------- Modal rendering ---------- */
  function renderModal() {
    if (!layerEl) return;
    const m = state.modal;
    if (!m) {
      if (modalCloseTimer) {
        clearTimeout(modalCloseTimer);
        modalCloseTimer = null;
      }
      if (!layerEl.firstElementChild) {
        layerEl.innerHTML = '';
        return;
      }
      layerEl.querySelectorAll('.src-backdrop, .src-sheet, .src-dialog, .src-menu').forEach((el) => {
        el.classList.add('src-closing');
      });
      modalCloseTimer = setTimeout(() => {
        modalCloseTimer = null;
        if (!state.modal) layerEl.innerHTML = '';
      }, 180);
      return;
    }
    if (modalCloseTimer) {
      clearTimeout(modalCloseTimer);
      modalCloseTimer = null;
    }
    if (m.type === 'menu') {
      const itemsHtml = [];
      if (m.title) itemsHtml.push(`<div class="src-menu-title">${esc(m.title)}</div>`);
      m.items.forEach((item, idx) => {
        if (item.sep) {
          itemsHtml.push('<div class="src-menu-sep"></div>');
          return;
        }
        itemsHtml.push(
          `<button type="button" class="src-menu-item${item.danger ? ' danger' : ''}" data-act="menu-item" data-index="${idx}">` +
            `<span class="src-menu-check">${item.selected ? icon('check') : ''}</span>` +
            `<span class="src-menu-label">${esc(item.label)}</span>` +
            `</button>`
        );
      });
      layerEl.innerHTML =
        `<div class="src-backdrop" data-act="close-modal" style="background:transparent"></div>` +
        `<div class="src-menu" id="srcMenu" role="menu">${itemsHtml.join('')}</div>`;
      positionMenu();
      return;
    }
    if (m.type === 'groupFilter') {
      layerEl.innerHTML =
        `<div class="src-backdrop" data-act="close-modal"></div>` +
        `<div class="src-sheet" role="dialog" aria-label="Nhóm">` +
        `<div class="src-sheet-handle"></div>` +
        `<div class="src-sheet-head"><div class="src-sheet-title">Nhóm</div>` +
        `<button type="button" class="src-icon-btn" data-act="close-modal" aria-label="Đóng">${icon('close')}</button></div>` +
        `<div class="src-sheet-body">` +
        `<input class="src-input" data-input="groupFilter" type="search" placeholder="Tìm nhóm" value="${esc(m.query || '')}" style="margin-top:0">` +
        `<div id="srcGroupFilterList">${renderGroupFilterList(m.query || '')}</div>` +
        `</div></div>`;
      return;
    }
    if (m.type === 'groupManage') {
      const groups = allGroupsWithCount();
      const rows = groups.length
        ? groups
            .map(
              (g) =>
                `<div class="src-health-row">` +
                `<div class="src-health-row-main"><div class="src-health-name">${esc(g.name)}</div>` +
                `<div class="src-health-sub">${g.count} nguồn</div></div>` +
                `<button type="button" class="src-icon-btn" data-act="group-rename" data-group="${esc(g.name)}" aria-label="Đổi tên nhóm">${icon('edit')}</button>` +
                `<button type="button" class="src-icon-btn" data-act="group-delete" data-group="${esc(g.name)}" aria-label="Xóa nhóm">${icon('delete')}</button>` +
                `</div>`
            )
            .join('')
        : `<div class="src-debug-empty">Chưa có nhóm nào.</div>`;
      layerEl.innerHTML =
        `<div class="src-backdrop" data-act="close-modal"></div>` +
        `<div class="src-sheet" role="dialog" aria-label="Quản lý nhóm">` +
        `<div class="src-sheet-handle"></div>` +
        `<div class="src-sheet-head"><div class="src-sheet-title">Quản lý nhóm</div>` +
        `<button type="button" class="src-icon-btn" data-act="close-modal" aria-label="Đóng">${icon('close')}</button></div>` +
        `<div class="src-sheet-body">${rows}</div></div>`;
      return;
    }
    if (m.type === 'importOnline' || m.type === 'importQR') {
      const isOnline = m.type === 'importOnline';
      const title = isOnline ? 'Nhập trực tuyến' : 'Nhập từ mã QR';
      const body = isOnline
        ? `<div class="src-field-label">Địa chỉ URL</div>` +
          `<input class="src-input" data-input="importOnline" type="url" placeholder="https://..." value="${esc(m.url || '')}">`
        : `<div class="src-field-label">Dán nội dung mã QR hoặc JSON nguồn sách</div>` +
          `<textarea class="src-sheet-textarea" data-input="importQR" placeholder="Dán nội dung mã QR hoặc chuỗi nguồn sách">${esc(m.text || '')}</textarea>`;
      layerEl.innerHTML =
        `<div class="src-backdrop" data-act="close-modal"></div>` +
        `<div class="src-sheet" role="dialog" aria-label="${title}">` +
        `<div class="src-sheet-handle"></div>` +
        `<div class="src-sheet-head"><div class="src-sheet-title">${title}</div>` +
        `<button type="button" class="src-icon-btn" data-act="close-modal" aria-label="Đóng">${icon('close')}</button></div>` +
        `<div class="src-sheet-body">${body}${m.error ? `<div class="src-debug-status" style="color:#c0392b">${esc(m.error)}</div>` : ''}</div>` +
        `<div class="src-sheet-foot">` +
        `<button type="button" class="src-text-btn" data-act="close-modal">Hủy</button>` +
        `<button type="button" class="src-text-btn filled" data-act="import-submit" ${m.loading ? 'disabled' : ''}>${m.loading ? 'Đang nhập…' : 'Nhập'}</button>` +
        `</div></div>`;
      return;
    }
    if (m.type === 'healthStart') {
      layerEl.innerHTML =
        `<div class="src-backdrop" data-act="close-modal"></div>` +
        `<div class="src-sheet" role="dialog" aria-label="Kiểm tra nguồn sách">` +
        `<div class="src-sheet-handle"></div>` +
        `<div class="src-sheet-head"><div class="src-sheet-title">Kiểm tra nguồn sách</div>` +
        `<button type="button" class="src-icon-btn" data-act="close-modal" aria-label="Đóng">${icon('close')}</button></div>` +
        `<div class="src-sheet-body">` +
        `<div class="src-field-label">Tìm tên sách/tác giả</div>` +
        `<input class="src-input" data-input="healthStartKeyword" value="${esc(m.keyword || 'Của tôi')}" maxlength="200">` +
        `<div class="src-debug-status" style="margin-top:8px">Sẽ kiểm tra ${m.ids ? m.ids.length : 0} nguồn đã chọn.</div>` +
        `</div>` +
        `<div class="src-sheet-foot">` +
        `<button type="button" class="src-text-btn" data-act="close-modal">Hủy</button>` +
        `<button type="button" class="src-text-btn filled" data-act="health-start-confirm">${icon('check')}Kiểm tra</button>` +
        `</div></div>`;
      return;
    }
    if (m.type === 'editField') {
      const spec = currentFieldMap()[m.path];
      const title = spec ? spec.label : m.path;
      const value = getPath(state.edit ? state.edit.draft : {}, m.path);
      layerEl.innerHTML =
        `<div class="src-backdrop" data-act="close-modal"></div>` +
        `<div class="src-sheet" role="dialog" aria-label="${esc(title)}">` +
        `<div class="src-sheet-handle"></div>` +
        `<div class="src-sheet-head"><div class="src-sheet-title">${esc(title)}</div>` +
        `<button type="button" class="src-icon-btn" data-act="close-modal" aria-label="Đóng">${icon('close')}</button></div>` +
        `<div class="src-sheet-body">` +
        `<textarea class="src-sheet-textarea plain" data-input="editField" rows="8">${esc(value)}</textarea>` +
        `</div></div>`;
      return;
    }
    if (m.type === 'raw') {
      layerEl.innerHTML =
        `<div class="src-backdrop" data-act="close-modal"></div>` +
        `<div class="src-sheet" role="dialog" aria-label="JSON gốc">` +
        `<div class="src-sheet-handle"></div>` +
        `<div class="src-sheet-head"><div class="src-sheet-title">JSON gốc</div>` +
        `<button type="button" class="src-text-btn" data-act="raw-apply">Áp dụng</button>` +
        `<button type="button" class="src-icon-btn" data-act="close-modal" aria-label="Đóng">${icon('close')}</button></div>` +
        `<div class="src-sheet-body">` +
        `<textarea class="src-sheet-textarea" data-input="raw" spellcheck="false">${esc(m.text || '')}</textarea>` +
        `</div></div>`;
      return;
    }
    if (m.type === 'typeSelect') {
      const draft = state.edit ? state.edit.draft : {};
      const which = m.which === 'style' ? 'style' : 'type';
      const labels = which === 'style' ? LAYOUT_TYPES : isRss() ? RSS_TYPES : BOOK_TYPES;
      const current = which === 'style' ? rssStyle(draft) : isRss() ? rssType(draft) : srcType(draft);
      const title = which === 'style' ? 'Bố cục' : 'Loại';
      layerEl.innerHTML =
        `<div class="src-backdrop" data-act="close-modal"></div>` +
        `<div class="src-sheet" role="dialog" aria-label="${title}">` +
        `<div class="src-sheet-handle"></div>` +
        `<div class="src-sheet-head"><div class="src-sheet-title">${title}</div>` +
        `<button type="button" class="src-icon-btn" data-act="close-modal" aria-label="Đóng">${icon('close')}</button></div>` +
        `<div class="src-sheet-body"><div class="src-select-list">` +
        labels.map(
          (label, idx) =>
            `<button type="button" class="src-radio-row${idx === current ? ' selected' : ''}" data-act="select-type" data-which="${which}" data-value="${idx}">` +
            `<span class="src-radio-dot"></span><span>${esc(label)}</span></button>`
        ).join('') +
        `</div></div></div>`;
      return;
    }
    if (m.type === 'dialog') {
      const inputHtml =
        m.inputLabel || m.inputPlaceholder
          ? `${m.inputLabel ? `<div class="src-field-label">${esc(m.inputLabel)}</div>` : ''}` +
            `<input class="src-input" data-input="dialogInput" value="${esc(m.inputValue || '')}" placeholder="${esc(m.inputPlaceholder || '')}">`
          : '';
      const buttons = [];
      if (m.cancelText) buttons.push(`<button type="button" class="src-text-btn" data-act="dialog-cancel">${esc(m.cancelText)}</button>`);
      buttons.push(
        `<button type="button" class="src-text-btn${m.danger ? ' filled danger' : ' filled'}" data-act="dialog-confirm">${esc(m.confirmText || 'Xác nhận')}</button>`
      );
      layerEl.innerHTML =
        `<div class="src-backdrop" data-act="dialog-cancel"></div>` +
        `<div class="src-dialog-wrap">` +
        `<div class="src-dialog" role="dialog" aria-label="${esc(m.title || '')}">` +
        `${m.title ? `<h2 class="src-dialog-title">${esc(m.title)}</h2>` : ''}` +
        `${m.text ? `<p class="src-dialog-text">${esc(m.text)}</p>` : ''}` +
        `${inputHtml ? `<div>${inputHtml}</div>` : ''}` +
        `<div class="src-dialog-foot">${buttons.join('')}</div>` +
        `</div></div>`;
      return;
    }
    layerEl.innerHTML = '';
  }

  function positionMenu() {
    const menu = layerEl.querySelector('.src-menu');
    if (!menu || !state.modal || state.modal.type !== 'menu') return;
    const r = state.modal.rect || { left: window.innerWidth - 260, right: window.innerWidth - 10, top: 70, bottom: 70 };
    const w = menu.offsetWidth || 240;
    const h = menu.offsetHeight || 240;
    const margin = 10;
    const left = Math.max(margin, Math.min(r.right - w, window.innerWidth - w - margin));
    let top = r.bottom + 4;
    if (top + h > window.innerHeight - margin) {
      top = r.top - h - 4;
      if (top < margin) top = Math.max(margin, window.innerHeight - h - margin);
    }
    menu.style.left = `${left}px`;
    menu.style.top = `${top}px`;
  }

  function renderGroupFilterList(query) {
    const q = str(query).trim().toLowerCase();
    const bookDefaults = [
      ['__all__', 'Tất cả'],
      ['@enabled', 'Đã bật'],
      ['@disabled', 'Đã tắt'],
      ['@login', 'Yêu cầu đăng nhập'],
      ['@noGroup', 'Chưa nhóm'],
      ['@enabledExplore', 'Đã bật Khám phá'],
      ['@disabledExplore', 'Đã tắt Khám phá'],
    ];
    const rssDefaults = [
      ['__all__', 'Tất cả'],
      ['@enabled', 'Đã bật'],
      ['@disabled', 'Đã tắt'],
      ['@login', 'Yêu cầu đăng nhập'],
      ['@noGroup', 'Chưa nhóm'],
    ];
    const defaults = isRss() ? rssDefaults : bookDefaults;
    const active = state.filterKey == null ? '__all__' : state.filterKey;
    const filteredDefaults = q ? defaults.filter(([, label]) => label.toLowerCase().includes(q)) : defaults;
    const groups = allGroups();
    const filteredGroups = q ? groups.filter((g) => g.toLowerCase().includes(q)) : groups;
    const parts = [];
    if (filteredDefaults.length) {
      parts.push(`<div class="src-group-heading" style="grid-column:1/-1">Nhóm mặc định</div>`);
      for (const [key, label] of filteredDefaults) {
        parts.push(
          `<button type="button" class="src-group-item${active === key ? ' selected' : ''}" data-act="select-filter" data-key="${esc(key)}">${esc(label)}</button>`
        );
      }
    }
    if (filteredGroups.length) {
      parts.push(`<div class="src-group-heading" style="grid-column:1/-1">Nhóm khác</div>`);
      for (const g of filteredGroups) {
        const key = `group:${g}`;
        parts.push(
          `<button type="button" class="src-group-item${active === key ? ' selected' : ''}" data-act="select-filter" data-key="${esc(key)}">${esc(g)}</button>`
        );
      }
    } else if (!filteredDefaults.length) {
      parts.push(`<div class="src-debug-empty" style="grid-column:1/-1">Không có nhóm phù hợp.</div>`);
    }
    return `<div class="src-group-grid">${parts.join('')}</div>`;
  }

  /* ---------- Helpers for list ---------- */
  function allGroups() {
    const set = new Set();
    for (const s of state.sources) for (const g of splitGroups(sourceGroupOf(s))) set.add(g);
    return [...set].sort((a, b) => a.localeCompare(b, 'vi'));
  }

  function allGroupsWithCount() {
    return allGroups().map((name) => ({
      name,
      count: state.sources.filter((s) => splitGroups(sourceGroupOf(s)).includes(name)).length,
    }));
  }

  function filterLabel() {
    if (!state.filterKey) return 'Tất cả';
    const map = {
      '@enabled': 'Đã bật',
      '@disabled': 'Đã tắt',
      '@login': 'Yêu cầu đăng nhập',
      '@noGroup': 'Chưa nhóm',
      '@enabledExplore': 'Đã bật Khám phá',
      '@disabledExplore': 'Đã tắt Khám phá',
    };
    if (map[state.filterKey]) return map[state.filterKey];
    if (state.filterKey.startsWith('group:')) return state.filterKey.slice(6);
    return 'Tất cả';
  }

  function getVisibleItems() {
    let items = state.sources.slice();
    const filter = state.filterKey;
    if (filter) {
      if (filter === '@enabled') items = items.filter((s) => srcEnabled(s));
      else if (filter === '@disabled') items = items.filter((s) => !srcEnabled(s));
      else if (filter === '@login') items = items.filter((s) => hasLoginUrl(s));
      else if (filter === '@noGroup') {
        if (isRss()) {
          const noGroupMark = '\u672a\u5206\u7ec4';
          items = items.filter((s) => {
            const g = sourceGroupOf(s);
            return g.trim() === '' || g.includes(noGroupMark);
          });
        } else {
          items = items.filter((s) => sourceGroupOf(s).trim() === '');
        }
      } else if (filter === '@enabledExplore') items = items.filter((s) => srcExplore(s));
      else if (filter === '@disabledExplore') items = items.filter((s) => !srcExplore(s));
      else if (filter.startsWith('group:')) {
        const g = filter.slice(6);
        items = items.filter((s) => splitGroups(sourceGroupOf(s)).includes(g));
      }
    }
    const q = state.searchQuery.trim().toLowerCase();
    if (q) {
      items = items.filter((s) =>
        [sourceNameOf(s), sourceUrlOf(s), sourceGroupOf(s), ...(isRss() ? [sourceCommentOf(s)] : [])].some((v) =>
          v.toLowerCase().includes(q)
        )
      );
    }
    if (isRss()) {
      const arr = items.map((s, idx) => ({ s, idx }));
      arr.sort((a, b) => customOrder(a.s) - customOrder(b.s) || a.idx - b.idx);
      return arr.map((x) => x.s);
    }
    if (state.groupByDomain) {
      const arr = items.map((s, idx) => ({ s, idx, d: domainOf(s.bookSourceUrl) || '#' }));
      arr.sort((a, b) => {
        const ah = a.d === '#';
        const bh = b.d === '#';
        if (ah !== bh) return ah ? 1 : -1;
        if (a.d !== b.d) return a.d.localeCompare(b.d);
        const t = lastUpdate(b.s) - lastUpdate(a.s);
        return t !== 0 ? t : a.idx - b.idx;
      });
      return arr.map((x) => x.s);
    }
    const dir = state.ascending ? 1 : -1;
    const arr = items.map((s, idx) => ({ s, idx }));
    arr.sort((a, b) => {
      let cmp = 0;
      switch (state.sort) {
        case 'name':
          cmp = str(a.s.bookSourceName).localeCompare(str(b.s.bookSourceName), 'vi');
          break;
        case 'url':
          cmp = str(a.s.bookSourceUrl).localeCompare(str(b.s.bookSourceUrl));
          break;
        case 'weight':
          cmp = weightValue(a.s) - weightValue(b.s);
          break;
        case 'update':
          cmp = lastUpdate(b.s) - lastUpdate(a.s);
          break;
        case 'respond':
          cmp = respondTime(a.s) - respondTime(b.s);
          break;
        case 'enable':
          cmp = (srcEnabled(b.s) ? 1 : 0) - (srcEnabled(a.s) ? 1 : 0);
          if (cmp === 0) cmp = str(a.s.bookSourceName).localeCompare(str(b.s.bookSourceName), 'vi');
          break;
        default:
          cmp = customOrder(a.s) - customOrder(b.s);
          break;
      }
      if (cmp === 0) cmp = a.idx - b.idx;
      return cmp * dir;
    });
    return arr.map((x) => x.s);
  }

  function findSource(url) {
    return state.sources.find((s) => sourceUrlOf(s) === url) || null;
  }

  /* ---------- List view ---------- */
  function renderListView() {
    const selectionMode = state.selected.size > 0;
    let topbar;
    if (selectionMode) {
      const totalVisible = getVisibleItems().length;
      topbar =
        `<header class="src-topbar">` +
        `<button type="button" class="src-icon-btn" data-act="selection-clear" aria-label="Đóng">${icon('close')}</button>` +
        `<div class="src-topbar-titles"><h1>Đã chọn ${state.selected.size}/${totalVisible}</h1><div class="src-topbar-subtitle">${esc(filterLabel())}</div></div>` +
        `<div class="src-topbar-actions"></div></header>`;
    } else if (state.searchMode) {
      topbar =
        `<header class="src-topbar src-searchbar">` +
        `<button type="button" class="src-icon-btn" data-act="exit-search" aria-label="Quay lại">${icon('back')}</button>` +
        `<input class="src-search-input" data-input="search" type="search" placeholder="${isRss() ? 'Tìm nguồn RSS' : 'Tìm nguồn sách'}" value="${esc(state.searchQuery)}" autocomplete="off">` +
        `<button type="button" class="src-icon-btn" data-act="open-filter" aria-label="Nhóm">${icon('filter')}</button>` +
        `</header>`;
    } else {
      topbar =
        `<header class="src-topbar">` +
        `<div class="src-topbar-titles"><h1>${isRss() ? 'Nguồn RSS' : 'Nguồn sách'}</h1><div class="src-topbar-subtitle">${esc(filterLabel())}</div></div>` +
        `<div class="src-topbar-actions">` +
        `<button type="button" class="src-icon-btn" data-act="enter-search" aria-label="Tìm kiếm">${icon('search')}</button>` +
        `<button type="button" class="src-icon-btn" data-act="open-filter" aria-label="Nhóm">${icon('filter')}</button>` +
        `<button type="button" class="src-icon-btn" data-act="list-menu" aria-label="Menu khác">${icon('more')}</button>` +
        `</div></header>`;
    }
    const selectionBar = selectionMode
      ? `<div class="src-selection-bar">` +
        `<button type="button" class="src-icon-btn" data-act="selection-all" aria-label="Chọn tất cả">${icon('checkAll')}</button>` +
        `<button type="button" class="src-icon-btn" data-act="selection-invert" aria-label="Đảo ngược lựa chọn">${icon('refresh')}</button>` +
        `<button type="button" class="src-icon-btn" data-act="selection-delete" aria-label="Xóa">${icon('delete')}</button>` +
        `<button type="button" class="src-icon-btn" data-act="selection-menu" aria-label="Menu khác">${icon('more')}</button>` +
        `</div>`
      : '';
    return (
      `<div class="src-view">` +
      topbar +
      `<div class="src-list-scroll" id="srcListScroll">${renderListBody()}</div>` +
      `${selectionBar}` +
      (!selectionMode
        ? `<button type="button" class="src-fab" data-act="add-source" aria-label="Thêm nguồn">${icon('add')}</button>`
        : '') +
      `</div>`
    );
  }

  function renderListBody() {
    if (state.loading) {
      return `<div class="src-empty"><div class="src-spinner"></div><span>Đang tải ${sourceLabel()}…</span></div>`;
    }
    if (state.error) {
      return (
        `<div class="src-empty"><strong>Không tải được ${sourceLabel()}</strong>` +
        `<span>${esc(state.error)}</span>` +
        `<button type="button" class="src-text-btn filled" data-act="reload">Thử lại</button></div>`
      );
    }
    if (!state.sources.length) {
      return (
        `<div class="src-empty"><strong>Chưa có ${sourceLabel()}</strong>` +
        `<span>Nhấn nút + để thêm nguồn mới hoặc nhập nguồn.</span></div>`
      );
    }
    const items = getVisibleItems();
    if (!items.length) {
      return `<div class="src-empty"><span>Không có nguồn phù hợp.</span></div>`;
    }
    const selectionMode = state.selected.size > 0;
    const cards = [];
    let lastDomain = null;
    for (const s of items) {
      const url = sourceUrlOf(s);
      const name = sourceNameOf(s) || '(Không tên)';
      const group = sourceGroupOf(s);
      const enabled = srcEnabled(s);
      const explore = srcExplore(s);
      const hasExplore = !isRss() && hasExploreUrl(s);
      const selected = state.selected.has(url);
      if (!isRss() && state.groupByDomain) {
        const d = domainOf(url) || '#';
        if (d !== lastDomain) {
          cards.push(`<div class="src-domain-header">${esc(d)}</div>`);
          lastDomain = d;
        }
      }
      const checkHtml = selectionMode
        ? `<span class="src-check${selected ? ' on' : ''}">${selected ? icon('check') : ''}</span>`
        : '';
      const trailing = selectionMode
        ? ''
        : `<div class="src-source-trailing">` +
          `<button type="button" class="src-switch${enabled ? ' on' : ''}" role="switch" aria-checked="${enabled ? 'true' : 'false'}" aria-label="Bật/tắt nguồn" data-act="toggle-enabled" data-url="${esc(url)}"></button>` +
          `<button type="button" class="src-icon-btn" data-act="edit-source" data-url="${esc(url)}" aria-label="Sửa nguồn">${icon('edit')}</button>` +
          (isRss()
            ? `<button type="button" class="src-icon-btn" data-act="delete-source" data-url="${esc(url)}" aria-label="Xóa">${icon('delete')}</button>`
            : `<button type="button" class="src-icon-btn" data-act="item-menu" data-url="${esc(url)}" aria-label="Menu">${icon('more')}</button>`) +
          `</div>`;
      cards.push(
        `<div class="src-source-card${selected ? ' selected' : ''}" data-act="card-open" data-url="${esc(url)}">` +
          checkHtml +
          `<div class="src-source-main">` +
          `<div class="src-source-name">${esc(name)}</div>` +
          `<div class="src-source-support">` +
          `${hasExplore ? `<span class="src-disc-dot${explore ? '' : ' off'}" title="${explore ? 'Đã bật Khám phá' : 'Đã tắt Khám phá'}"></span>` : ''}` +
          `${group ? `<span class="src-source-group">${esc(group)}</span>` : ''}` +
          `</div></div>` +
          trailing +
        `</div>`
      );
    }
    return `<div class="src-list">${cards.join('')}</div>`;
  }

  function updateListBody() {
    const el = appEl ? appEl.querySelector('#srcListScroll') : null;
    if (el) el.innerHTML = renderListBody();
  }

  /* ---------- List actions ---------- */
  async function loadSources() {
    state.loading = true;
    state.error = '';
    if (state.view === 'list') renderView();
    try {
      const res = await api(sourcesEndpoint());
      state.sources = Array.isArray(res.data) ? res.data.filter(isObject).map(clone) : [];
    } catch (e) {
      const msg = localizeMessage(e && e.message, `Không tải được ${sourceLabel()}`);
      if (msg.includes('Danh sách nguồn của thiết bị trống') || /nguồn.*trống/i.test(msg)) {
        state.sources = [];
      } else {
        state.error = state.sources.length ? '' : msg;
        if (state.sources.length) toast(msg);
      }
    } finally {
      state.loading = false;
      if (state.view === 'list') renderView();
    }
  }

  async function reloadSources() {
    await loadSources();
  }

  function openEdit(url) {
    const source = url ? findSource(url) : null;
    const draft = source ? clone(source) : {};
    normalizeDraftFlags(draft);
    const baseline = JSON.stringify(draft);
    state.edit = {
      draft,
      originalUrl: source ? sourceUrlOf(source) : null,
      baselineJson: baseline,
      tab: 'base',
      autoComplete: false,
      dirty: false,
      saving: false,
    };
    state.view = 'edit';
    state.selected.clear();
    closeModal();
    renderView();
  }

  function isEditDirty() {
    return !!(state.edit && JSON.stringify(state.edit.draft) !== state.edit.baselineJson);
  }

  function editFieldLabel(path) {
    const map = currentFieldMap();
    return map[path] ? map[path].label : path;
  }

  function renderEditView() {
    const ed = state.edit;
    if (!ed) return '';
    const tab = ed.tab;
    const draft = ed.draft;
    const options =
      tab === 'base'
        ? renderBaseOptions(draft)
        : '';
    const fields = currentFieldSpecs(tab)
      .map((spec) => {
        if (spec.bool) {
          const val = boolAt(draft, spec.path, false);
          return (
            `<button type="button" class="src-bool-card" data-act="edit-bool" data-path="${esc(spec.path)}">` +
            `<span class="src-field-label">${esc(spec.label)}</span>` +
            `<span class="src-switch${val ? ' on' : ''}" aria-hidden="true"></span>` +
            `</button>`
          );
        }
        const value = getPath(draft, spec.path);
        return (
          `<button type="button" class="src-field-card" data-act="edit-field" data-path="${esc(spec.path)}">` +
          `<span class="src-field-label">${esc(spec.label)}</span>` +
          `<span class="src-field-value">${esc(value.trim() === '' ? '—' : value)}</span>` +
          `</button>`
        );
      })
      .join('');
    const tabsHtml = currentTabs().map(
      (t) =>
        `<button type="button" class="src-tab${t.id === tab ? ' active' : ''}" data-act="edit-tab" data-tab="${t.id}" role="tab" aria-selected="${t.id === tab ? 'true' : 'false'}">${esc(t.label)}</button>`
    ).join('');
    return (
      `<div class="src-view">` +
      `<header class="src-topbar">` +
      `<button type="button" class="src-icon-btn" data-act="edit-back" aria-label="Quay lại">${icon('back')}</button>` +
      `<div class="src-topbar-title-only">${isRss() ? 'Sửa nguồn RSS' : 'Sửa nguồn sách'}</div>` +
      `<div class="src-topbar-actions">` +
      `<button type="button" class="src-icon-btn" data-act="edit-save-debug" aria-label="Nguồn gỡ lỗi"${ed.saving ? ' disabled' : ''}>${icon('bug')}</button>` +
      `<button type="button" class="src-icon-btn" data-act="edit-menu" aria-label="Menu khác">${icon('more')}</button>` +
      `</div></header>` +
      `<div class="src-tabs" role="tablist">${tabsHtml}</div>` +
      `<div class="src-edit-scroll">` +
      `<div class="src-edit-body">${options}${fields}</div>` +
      `</div>` +
      `<button type="button" class="src-fab" data-act="edit-save" aria-label="Lưu"${ed.saving ? ' disabled' : ''}>${icon('save')}</button>` +
      `</div>`
    );
  }

  function renderBaseOptions(draft) {
    const enabled = boolAt(draft, 'enabled', true);
    const cookie = boolAt(draft, 'enabledCookieJar', true);
    const opt = (title, checked, act, path, selected) =>
      `<button type="button" class="src-option-card${selected ? ' selected' : ''}" data-act="${act}"${path ? ` data-path="${path}"` : ''}>` +
      `<span class="src-option-title">${esc(title)}</span>` +
      `<span class="src-option-check">${icon('check')}</span>` +
      `</button>`;
    if (isRss()) {
      const type = rssType(draft);
      const style = rssStyle(draft);
      const singleUrl = boolAt(draft, 'singleUrl', false);
      const preload = boolAt(draft, 'preload', false);
      return (
        `<div class="src-options">` +
        `<div class="src-options-row">` +
        `<button type="button" class="src-option-card" data-act="edit-type">` +
        `<span class="src-option-title">Loại: ${esc(RSS_TYPES[type])}</span></button>` +
        `<button type="button" class="src-option-card" data-act="edit-style">` +
        `<span class="src-option-title">Bố cục: ${esc(LAYOUT_TYPES[style])}</span></button>` +
        opt('Bật', enabled, 'edit-flag', 'enabled', enabled) +
        `</div>` +
        `<div class="src-options-row">` +
        opt('URL đơn', singleUrl, 'edit-flag', 'singleUrl', singleUrl) +
        opt('CookieJar', cookie, 'edit-flag', 'enabledCookieJar', cookie) +
        opt('Tải trước', preload, 'edit-flag', 'preload', preload) +
        `</div></div>`
      );
    }
    const t = srcType(draft);
    const explore = boolAt(draft, 'enabledExplore', true);
    const event = boolAt(draft, 'eventListener', false);
    const custom = boolAt(draft, 'customButton', false);
    return (
      `<div class="src-options">` +
      `<div class="src-options-row">` +
      `<button type="button" class="src-option-card" data-act="edit-type">` +
      `<span class="src-option-title">Loại</span><span class="src-option-sub">${esc(BOOK_TYPES[t])}</span></button>` +
      opt('Bật', enabled, 'edit-flag', 'enabled', enabled) +
      opt('Khám phá', explore, 'edit-flag', 'enabledExplore', explore) +
      `</div>` +
      `<div class="src-options-row">` +
      opt('CookieJar', cookie, 'edit-flag', 'enabledCookieJar', cookie) +
      opt('EventListener', event, 'edit-flag', 'eventListener', event) +
      opt('Nút tùy chỉnh', custom, 'edit-flag', 'customButton', custom) +
      `</div></div>`
    );
  }

  function refreshEditFieldCard(path, value) {
    if (!appEl) return;
    const cards = appEl.querySelectorAll('.src-field-card');
    for (const card of cards) {
      if (card.dataset.path === path) {
        const valEl = card.querySelector('.src-field-value');
        if (valEl) valEl.textContent = value.trim() === '' ? '—' : value;
        break;
      }
    }
  }

  function buildSourceForSave() {
    const ed = state.edit;
    if (!ed) return null;
    const source = clone(ed.draft);
    normalizeDraftFlags(source);
    if (ed.autoComplete) applyAutoCompleteToDraft(source);
    return source;
  }

  function saveEdit(action) {
    const ed = state.edit;
    if (!ed || ed.saving) return;
    const source = buildSourceForSave();
    const name = str(source[nameKey()]).trim();
    const url = str(source[urlKey()]).trim();
    if (!name || !url) {
      toast('tên và URL không được để trống');
      return;
    }
    if (ed.originalUrl && ed.originalUrl !== url) {
      openDialog({
        title: 'Đổi URL nguồn',
        text: 'Lưu với URL mới sẽ xoá nguồn cũ kèm biến của nguồn đó. Sách đang trỏ URL cũ sẽ mất nguồn này.',
        confirmText: 'Lưu',
        cancelText: 'Hủy',
        onConfirm: () => persistEdit(source, action),
      });
      return;
    }
    persistEdit(source, action);
  }

  async function persistEdit(source, action) {
    const ed = state.edit;
    if (!ed || ed.saving) return;
    ed.saving = true;
    renderView();
    try {
      const oldUrl = ed.originalUrl;
      const changed = JSON.stringify(source) !== ed.baselineJson;
      if (changed) source.lastUpdateTime = Date.now();
      const uKey = urlKey();
      await api(saveSourceEndpoint(), { method: 'POST', body: source });
      if (oldUrl && oldUrl !== source[uKey]) {
        try {
          await api(deleteSourcesEndpoint(), { method: 'POST', body: [{ [uKey]: oldUrl }] });
        } catch (_) {}
      }
      const saved = clone(source);
      if (oldUrl) {
        const idx = state.sources.findIndex((s) => sourceUrlOf(s) === oldUrl);
        if (idx >= 0) state.sources[idx] = saved;
        else state.sources.push(saved);
      } else {
        const idx = state.sources.findIndex((s) => sourceUrlOf(s) === saved[uKey]);
        if (idx >= 0) state.sources[idx] = saved;
        else state.sources.push(saved);
      }
      ed.originalUrl = saved[uKey];
      ed.draft = clone(saved);
      ed.baselineJson = JSON.stringify(saved);
      ed.dirty = false;
      ed.saving = false;
      if (action === 'debug') {
        openDebugView(saved[uKey], saved, 'edit');
        return;
      }
      if (action === 'finish') {
        state.edit = null;
        state.view = 'list';
        closeModal();
        renderView();
        return;
      }
      if (action === 'login') {
        renderView();
        const loginUrl = str(saved.loginUrl).trim();
        if (loginUrl) {
          const w = window.open(loginUrl, '_blank', 'noopener');
          if (!w) toast('Không mở được trang đăng nhập. Hãy kiểm tra popup của trình duyệt.');
        } else {
          toast('Nguồn chưa có URL đăng nhập.');
        }
        return;
      }
      if (action === 'search') {
        renderView();
        openDialog({
          title: 'Tìm kiếm',
          text: 'Đã lưu nguồn. Tìm kiếm theo nguồn trên giao diện Web chưa được hỗ trợ; hãy dùng ứng dụng Android để tìm bằng nguồn này.',
          confirmText: 'Đóng',
          cancelText: null,
        });
        return;
      }
      if (action === 'variable') {
        renderView();
        const comment = str(saved.variableComment).trim();
        openDialog({
          title: 'Đặt biến nguồn',
          text: comment
            ? `Mô tả biến: ${comment}\n\nGiao diện Web chưa hỗ trợ đặt biến nguồn.`
            : 'Giao diện Web chưa hỗ trợ đặt biến nguồn.',
          confirmText: 'Đóng',
          cancelText: null,
        });
        return;
      }
      renderView();
    } catch (e) {
      if (state.edit === ed) ed.saving = false;
      renderView();
      toast(localizeMessage(e && e.message, 'Không lưu được nguồn'));
    }
  }

  function requestEditBack() {
    if (!state.edit) return;
    if (isEditDirty()) {
      openDialog({
        title: 'Thoát',
        text: 'Chưa được lưu. Bạn có muốn tiếp tục chỉnh sửa?',
        confirmText: 'Có',
        cancelText: 'Không',
        onConfirm: () => {
          closeModal();
        },
        onCancel: () => {
          closeModal();
          state.edit = null;
          state.view = 'list';
          renderView();
        },
      });
    } else {
      state.edit = null;
      state.view = 'list';
      renderView();
    }
  }

  function openEditField(path) {
    showSheet({ type: 'editField', path });
  }

  function openRawJson() {
    if (!state.edit) return;
    showSheet({ type: 'raw', text: JSON.stringify(state.edit.draft, null, 2) });
  }

  function applyRawJson() {
    const m = state.modal;
    if (!m || m.type !== 'raw' || !state.edit) return;
    let parsed;
    try {
      parsed = JSON.parse(m.text);
    } catch (_) {
      toast('JSON không hợp lệ, không có thay đổi nào được áp dụng');
      return;
    }
    if (!isObject(parsed)) {
      toast('JSON không hợp lệ, không có thay đổi nào được áp dụng');
      return;
    }
    normalizeDraftFlags(parsed);
    state.edit.draft = parsed;
    state.edit.dirty = isEditDirty();
    m.text = JSON.stringify(parsed, null, 2);
    renderView();
    renderModal();
  }

  async function copyEditSource() {
    if (!state.edit) return;
    const source = buildSourceForSave();
    const text = JSON.stringify(source);
    const ok = await copyText(text);
    toast(ok ? 'Đã sao chép nguồn.' : 'Không sao chép được nguồn.');
  }

  async function shareEditSource() {
    if (!state.edit) return;
    const source = buildSourceForSave();
    const text = JSON.stringify(source);
    if (navigator.share) {
      try {
        await navigator.share({ text });
        return;
      } catch (e) {
        if (e && e.name === 'AbortError') return;
      }
    }
    const ok = await copyText(text);
    toast(ok ? 'Đã sao chép nguồn để chia sẻ.' : 'Không chia sẻ được nguồn.');
  }

  async function pasteIntoEdit() {
    if (!state.edit) return;
    let text = '';
    try {
      text = await readClipboard();
    } catch (_) {
      text = '';
    }
    if (!text || !text.trim()) {
      toast('Bộ nhớ tạm trống');
      return;
    }
    try {
      const parsed = await parseSingleSource(text);
      normalizeDraftFlags(parsed);
      state.edit.draft = parsed;
      state.edit.dirty = isEditDirty();
      renderView();
    } catch (e) {
      toast(localizeMessage(e && e.message, 'Định dạng sai'));
    }
  }

  /* ---------- Group/import/list actions ---------- */
  async function importSourcesFromText(text) {
    try {
      const list = await parseImportSources(text);
      if (!list.length) throw new Error('Định dạng sai');
      await api(saveSourcesEndpoint(), { method: 'POST', body: list });
      toast(`Đã nhập ${list.length} ${isRss() ? 'nguồn RSS' : 'nguồn sách'}.`);
      await loadSources();
    } catch (e) {
      toast(localizeMessage(e && e.message, 'Định dạng sai'));
    }
  }

  function pickLocalFile() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json,.txt,application/json,text/plain';
    input.style.position = 'fixed';
    input.style.left = '-9999px';
    input.addEventListener('change', async () => {
      const file = input.files && input.files[0];
      input.remove();
      if (!file) return;
      try {
        const text = await file.text();
        await importSourcesFromText(text);
      } catch (e) {
        toast(localizeMessage(e && e.message, 'Định dạng sai'));
      }
    });
    document.body.appendChild(input);
    input.click();
  }

  async function renameGroup(oldName) {
    openDialog({
      title: 'Tên nhóm',
      inputLabel: 'Tên nhóm',
      inputValue: oldName,
      confirmText: 'Lưu',
      cancelText: 'Hủy',
      onConfirm: async (value) => {
        const next = str(value).trim();
        if (!next || next === oldName) return;
        const changed = [];
        const gKey = groupKey();
        const uKey = urlKey();
        for (const s of state.sources) {
          const groups = splitGroups(sourceGroupOf(s));
          if (!groups.includes(oldName)) continue;
          const nextGroups = groups.map((g) => (g === oldName ? next : g));
          const copy = clone(s);
          const joined = joinGroups([...new Set(nextGroups)]);
          if (joined) copy[gKey] = joined;
          else delete copy[gKey];
          changed.push(copy);
          const idx = state.sources.findIndex((x) => sourceUrlOf(x) === str(copy[uKey]));
          if (idx >= 0) state.sources[idx] = copy;
        }
        if (!changed.length) return;
        try {
          await api(saveSourcesEndpoint(), { method: 'POST', body: changed });
          toast('Đã đổi tên nhóm.');
          renderModal();
        } catch (e) {
          toast(localizeMessage(e && e.message, 'Không lưu được nhóm.'));
          await loadSources();
          renderModal();
        }
      },
    });
  }

  function deleteGroup(group) {
    openDialog({
      title: 'Xóa nhóm',
      text: `Xóa nhóm "${group}" khỏi tất cả nguồn?`,
      confirmText: 'Xóa',
      cancelText: 'Hủy',
      danger: true,
      onConfirm: async () => {
        const changed = [];
        const gKey = groupKey();
        const uKey = urlKey();
        for (const s of state.sources) {
          const groups = splitGroups(sourceGroupOf(s));
          if (!groups.includes(group)) continue;
          const copy = clone(s);
          const nextGroups = groups.filter((g) => g !== group);
          if (nextGroups.length) copy[gKey] = joinGroups(nextGroups);
          else delete copy[gKey];
          changed.push(copy);
          const idx = state.sources.findIndex((x) => sourceUrlOf(x) === str(copy[uKey]));
          if (idx >= 0) state.sources[idx] = copy;
        }
        if (!changed.length) return;
        try {
          await api(saveSourcesEndpoint(), { method: 'POST', body: changed });
          toast('Đã xóa nhóm.');
          renderModal();
        } catch (e) {
          toast(localizeMessage(e && e.message, 'Không lưu được nhóm.'));
          await loadSources();
          renderModal();
        }
      },
    });
  }

  function moveToEdge(urls, toTop) {
    const ids = new Set(urls);
    if (!ids.size) return;
    const arr = state.sources.map((s, idx) => ({ s, idx }));
    arr.sort((a, b) => customOrder(a.s) - customOrder(b.s) || a.idx - b.idx);
    const ordered = arr.map((x) => x.s);
    if (!state.ascending) ordered.reverse();
    const selected = ordered.filter((s) => ids.has(sourceUrlOf(s)));
    const rest = ordered.filter((s) => !ids.has(sourceUrlOf(s)));
    const next = toTop ? [...selected, ...rest] : [...rest, ...selected];
    const total = next.length;
    const uKey = urlKey();
    const changed = [];
    next.forEach((s, i) => {
      const order = state.ascending ? i + 1 : total - i;
      if (customOrder(s) !== order) {
        const copy = clone(s);
        copy.customOrder = order;
        const idx = state.sources.findIndex((x) => sourceUrlOf(x) === str(copy[uKey]));
        if (idx >= 0) state.sources[idx] = copy;
        changed.push(copy);
      }
    });
    if (changed.length) {
      api(saveSourcesEndpoint(), { method: 'POST', body: changed }).catch((e) => {
        toast(localizeMessage(e && e.message, 'Không lưu được thứ tự.'));
        loadSources();
      });
    }
  }

  async function toggleSourceFlag(url, path, value) {
    const idx = state.sources.findIndex((s) => sourceUrlOf(s) === url);
    if (idx < 0) return;
    const prev = state.sources[idx];
    const copy = clone(prev);
    if (path === 'enabled' || path === 'enabledExplore') setBoolPath(copy, path, value);
    state.sources[idx] = copy;
    renderView();
    try {
      await api(saveSourceEndpoint(), { method: 'POST', body: copy });
    } catch (e) {
      toast(localizeMessage(e && e.message, 'Không lưu được nguồn'));
      const curIdx = state.sources.findIndex((s) => sourceUrlOf(s) === url);
      if (curIdx >= 0) state.sources[curIdx] = prev;
      renderView();
    }
  }

  async function updateBatch(urls, updater, successMsg) {
    const changed = [];
    for (const url of urls) {
      const idx = state.sources.findIndex((s) => sourceUrlOf(s) === url);
      if (idx < 0) continue;
      const prev = state.sources[idx];
      const copy = clone(prev);
      updater(copy);
      if (JSON.stringify(copy) !== JSON.stringify(prev)) {
        state.sources[idx] = copy;
        changed.push(copy);
      }
    }
    if (!changed.length) return false;
    renderView();
    try {
      await api(saveSourcesEndpoint(), { method: 'POST', body: changed });
      if (successMsg) toast(successMsg);
      return true;
    } catch (e) {
      toast(localizeMessage(e && e.message, 'Không lưu được nguồn'));
      await loadSources();
      return false;
    }
  }

  function selectionUrls() {
    return [...state.selected];
  }

  function openSelectionMenu(anchorEl) {
    if (isRss()) {
      openMenu(anchorEl, [
        { label: 'Bật', onSelect: () => selectionToggle('enabled', true) },
        { label: 'Tắt đã chọn', onSelect: () => selectionToggle('enabled', false) },
        { label: 'Thêm vào nhóm', onSelect: () => askGroupForSelection(true) },
        { label: 'Xóa khỏi nhóm', onSelect: () => askGroupForSelection(false) },
        { label: 'Xuất', onSelect: () => exportSourcesJson(true) },
        { label: 'Chọn vùng', onSelect: () => expandSelectionInterval() },
      ]);
      return;
    }
    openMenu(anchorEl, [
      { label: 'Bật đã chọn', onSelect: () => selectionToggle('enabled', true) },
      { label: 'Tắt đã chọn', onSelect: () => selectionToggle('enabled', false) },
      { label: 'Bật Khám phá', onSelect: () => selectionToggle('enabledExplore', true) },
      { label: 'Tắt Khám phá', onSelect: () => selectionToggle('enabledExplore', false) },
      { label: 'Thêm vào nhóm', onSelect: () => askGroupForSelection(true) },
      { label: 'Xóa khỏi nhóm', onSelect: () => askGroupForSelection(false) },
      { label: 'Vùng chọn lên đầu', onSelect: () => moveToEdge(selectionUrls(), true) },
      { label: 'Vùng chọn xuống cuối', onSelect: () => moveToEdge(selectionUrls(), false) },
      { label: 'Chọn vùng', onSelect: () => askSelectRange() },
      { label: 'Kiểm tra nguồn sách', onSelect: () => openHealthStartSheet(selectionUrls()) },
      { label: 'Xuất', onSelect: () => exportSourcesJson(true) },
    ]);
  }

  function exportSourcesJson(onlySelected) {
    let items = getVisibleItems();
    if (onlySelected && state.selected.size) items = items.filter((s) => state.selected.has(sourceUrlOf(s)));
    try {
      const blob = new Blob([JSON.stringify(items.map(clone), null, 4)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = isRss() ? 'exportRssSource.json' : 'exportBookSource.json';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      toast(`Đã xuất ${items.length} nguồn.`);
    } catch (_) {
      toast('Không xuất được nguồn.');
    }
  }

  function expandSelectionInterval() {
    const items = getVisibleItems();
    const indices = [];
    items.forEach((s, idx) => {
      if (state.selected.has(sourceUrlOf(s))) indices.push(idx);
    });
    if (!indices.length) return;
    let min = indices[0];
    let max = indices[0];
    for (const i of indices) {
      if (i < min) min = i;
      if (i > max) max = i;
    }
    for (let i = min; i <= max; i++) state.selected.add(sourceUrlOf(items[i]));
    renderView();
  }

  function selectAllVisible() {
    const items = getVisibleItems();
    for (const s of items) state.selected.add(sourceUrlOf(s));
    renderView();
  }

  function invertSelection() {
    const items = getVisibleItems();
    for (const s of items) {
      const url = sourceUrlOf(s);
      if (state.selected.has(url)) state.selected.delete(url);
      else state.selected.add(url);
    }
    renderView();
  }

  function selectionToggle(path, value) {
    const urls = selectionUrls();
    if (!urls.length) return;
    updateBatch(urls, (copy) => {
      if (path === 'enabled' || path === 'enabledExplore') setBoolPath(copy, path, value);
    }).then((ok) => {
      if (ok) state.selected.clear();
      renderView();
    });
  }

  function askGroupForSelection(add) {
    const urls = selectionUrls();
    if (!urls.length) return;
    openDialog({
      title: add ? 'Thêm vào nhóm' : 'Xóa khỏi nhóm',
      inputLabel: 'Tên nhóm',
      inputValue: '',
      placeholder: '',
      inputPlaceholder: 'Nhóm mới',
      confirmText: add ? 'Thêm' : 'Xóa',
      cancelText: 'Hủy',
      danger: !add,
      onConfirm: (value) => {
        const group = str(value).trim();
        if (!group) return;
        const gKey = groupKey();
        updateBatch(urls, (copy) => {
          const groups = splitGroups(copy[gKey]);
          if (add) {
            if (!groups.includes(group)) groups.push(group);
            copy[gKey] = joinGroups(groups);
          } else {
            const next = groups.filter((g) => g !== group);
            if (next.length) copy[gKey] = joinGroups(next);
            else delete copy[gKey];
          }
        }).then((ok) => {
          if (ok) state.selected.clear();
          renderView();
        });
      },
    });
  }

  function askSelectRange() {
    const total = getVisibleItems().length;
    openDialog({
      title: 'Chọn vùng',
      text: `Nhập khoảng thứ tự nguồn (1 - ${total}), ví dụ: 1-10`,
      inputLabel: 'Khoảng',
      inputValue: '',
      inputPlaceholder: `1-${total}`,
      confirmText: 'Chọn',
      cancelText: 'Hủy',
      onConfirm: (value) => {
        const m = /^(\d+)\s*-\s*(\d+)$/.exec(str(value).trim());
        if (!m) {
          toast('Khoảng chọn không hợp lệ.');
          return;
        }
        let from = Number(m[1]);
        let to = Number(m[2]);
        if (from > to) [from, to] = [to, from];
        const items = getVisibleItems();
        for (let i = Math.max(1, from); i <= Math.min(items.length, to); i++) {
          state.selected.add(sourceUrlOf(items[i - 1]));
        }
        renderView();
      },
    });
  }

  function openItemMenu(anchorEl, url) {
    const s = findSource(url);
    if (!s) return;
    const items = [
      { label: 'Lên đầu', onSelect: () => { moveToEdge([url], true); renderView(); } },
      { label: 'Xuống cuối', onSelect: () => { moveToEdge([url], false); renderView(); } },
    ];
    if (hasLoginUrl(s)) {
      items.push({
        label: 'Đăng nhập',
        onSelect: () => {
          const loginUrl = str(s.loginUrl).trim();
          if (loginUrl) {
            const w = window.open(loginUrl, '_blank', 'noopener');
            if (!w) toast('Không mở được trang đăng nhập.');
          }
        },
      });
    }
    items.push({
      label: 'Tìm kiếm',
      onSelect: () => {
        openDialog({
          title: 'Tìm kiếm',
          text: 'Tìm kiếm theo nguồn trên giao diện Web chưa được hỗ trợ; hãy dùng ứng dụng Android để tìm bằng nguồn này.',
          confirmText: 'Đóng',
          cancelText: null,
        });
      },
    });
    if (isHttpUrl(sourceUrlOf(s))) {
      items.push({
        label: 'Trang nguồn',
        onSelect: () => {
          const w = window.open(sourceUrlOf(s), '_blank', 'noopener');
          if (!w) toast('Không mở được trang nguồn.');
        },
      });
    }
    items.push({
      label: 'Gỡ lỗi',
      onSelect: () => openDebugView(url, s, 'list'),
    });
    items.push({
      label: 'Xóa',
      danger: true,
      onSelect: () => confirmDeleteSources([url], sourceNameOf(s) || url),
    });
    if (hasExploreUrl(s)) {
      const enabledExplore = srcExplore(s);
      items.push({
        label: enabledExplore ? 'Tắt Khám phá' : 'Bật Khám phá',
        onSelect: () => toggleSourceFlag(url, 'enabledExplore', !enabledExplore),
      });
    }
    openMenu(anchorEl, items, 'Menu');
  }

  function confirmDeleteSources(urls, label) {
    const rss = isRss();
    openDialog({
      title: rss ? 'Xóa' : 'Xóa nguồn sách',
      text: urls.length > 1 ? `Xóa ${urls.length} nguồn đã chọn?` : rss ? 'Bạn có chắc muốn xóa?' : `Xóa "${label}"?`,
      confirmText: 'Xóa',
      cancelText: 'Hủy',
      danger: true,
      onConfirm: async () => {
        try {
          const uKey = urlKey();
          await api(deleteSourcesEndpoint(), {
            method: 'POST',
            body: urls.map((u) => ({ [uKey]: u })),
          });
          const set = new Set(urls);
          state.sources = state.sources.filter((s) => !set.has(sourceUrlOf(s)));
          for (const u of urls) state.selected.delete(u);
          toast(urls.length > 1 ? `Đã xóa ${urls.length} nguồn.` : 'Đã xóa nguồn.');
          renderView();
        } catch (e) {
          toast(localizeMessage(e && e.message, 'Không xóa được nguồn.'));
          await loadSources();
        }
      },
    });
  }

  function openListMenu(anchorEl) {
    if (isRss()) {
      const filterItem = (label, key) => ({
        label,
        selected: (key === null ? state.filterKey == null : state.filterKey === key),
        onSelect: () => {
          state.filterKey = key;
          renderView();
        },
      });
      const groups = allGroups();
      openMenu(
        anchorEl,
        [
          { label: 'Quản lý nhóm', onSelect: () => showSheet({ type: 'groupManage' }) },
          { label: 'Nhập trực tuyến', onSelect: () => showSheet({ type: 'importOnline', url: '', loading: false, error: '' }) },
          { label: 'Nhập cục bộ', onSelect: () => pickLocalFile() },
          {
            label: 'Nhập quy tắc mặc định',
            onSelect: () =>
              openDialog({
                title: 'Nhập quy tắc mặc định',
                text: 'Giao diện Web chưa hỗ trợ nhập quy tắc mặc định.',
                confirmText: 'Đóng',
                cancelText: null,
              }),
          },
          { sep: true },
          filterItem('Tất cả', null),
          filterItem('Đã bật', '@enabled'),
          filterItem('Đã tắt', '@disabled'),
          filterItem('Yêu cầu đăng nhập', '@login'),
          filterItem('Chưa nhóm', '@noGroup'),
          ...(groups.length ? [{ sep: true }] : []),
          ...groups.map((g) => filterItem(g, `group:${g}`)),
        ],
        'Nguồn RSS'
      );
      return;
    }
    openMenu(
      anchorEl,
      [
        { label: 'Quản lý nhóm', onSelect: () => showSheet({ type: 'groupManage' }) },
        { label: 'Nhập cục bộ', onSelect: () => pickLocalFile() },
        { label: 'Nhập từ mã QR', onSelect: () => showSheet({ type: 'importQR', text: '', loading: false, error: '' }) },
        { label: 'Nhập trực tuyến', onSelect: () => showSheet({ type: 'importOnline', url: '', loading: false, error: '' }) },
        { label: 'Nhóm nguồn theo miền', selected: state.groupByDomain, onSelect: () => { state.groupByDomain = !state.groupByDomain; renderView(); } },
        { sep: true },
        { label: 'Sắp xếp thủ công', selected: state.sort === 'default', onSelect: () => { state.sort = 'default'; renderView(); } },
        { label: 'Sắp xếp tự động', selected: state.sort === 'weight', onSelect: () => { state.sort = 'weight'; renderView(); } },
        { label: 'Sắp xếp theo tên', selected: state.sort === 'name', onSelect: () => { state.sort = 'name'; renderView(); } },
        { label: 'Sắp xếp theo URL', selected: state.sort === 'url', onSelect: () => { state.sort = 'url'; renderView(); } },
        { label: 'Sắp xếp theo thời gian cập nhật', selected: state.sort === 'update', onSelect: () => { state.sort = 'update'; renderView(); } },
        { label: 'Sắp xếp theo thời gian phản hồi', selected: state.sort === 'respond', onSelect: () => { state.sort = 'respond'; renderView(); } },
        { label: 'Đã bật', selected: state.sort === 'enable', onSelect: () => { state.sort = 'enable'; renderView(); } },
        { label: 'Thứ tự giảm dần', selected: !state.ascending, onSelect: () => { state.ascending = !state.ascending; renderView(); } },
      ],
      'Nguồn sách'
    );
  }

  /* ---------- Health view ---------- */
  function healthStorageKey() {
    const srv = deriveServer();
    try {
      return HEALTH_STORAGE_PREFIX + new URL(srv.keyBaseUrl || location.origin, location.href).href;
    } catch (_) {
      return HEALTH_STORAGE_PREFIX + location.origin;
    }
  }

  function loadSavedHealthResults() {
    const out = {};
    try {
      const raw = localStorage.getItem(healthStorageKey());
      if (!raw) return out;
      const obj = JSON.parse(raw);
      if (!isObject(obj)) return out;
      for (const [id, val] of Object.entries(obj)) {
        if (
          /^[a-f0-9]{24}$/.test(id) &&
          isObject(val) &&
          Number.isFinite(val.checkedAt) &&
          Array.isArray(val.steps) &&
          ['ok', 'slow', 'failed'].includes(val.status)
        ) {
          out[id] = val;
        }
      }
    } catch (_) {}
    return out;
  }

  function saveHealthResults() {
    if (!state.health) return;
    try {
      const entries = Object.entries(state.health.results)
        .sort((a, b) => (Number(b[1].checkedAt) || 0) - (Number(a[1].checkedAt) || 0))
        .slice(0, 250)
        .map(([id, val]) => [
          id,
          {
            ...val,
            steps: (val.steps || []).map((st) => {
              const copy = { ...st };
              delete copy.sample;
              return copy;
            }),
          },
        ]);
      localStorage.setItem(healthStorageKey(), JSON.stringify(Object.fromEntries(entries)));
    } catch (_) {}
  }

  function openHealthStartSheet(urls) {
    const ids = urls.map((u) => sourceId(u)).slice(0, 5);
    showSheet({ type: 'healthStart', keyword: 'Của tôi', ids });
  }

  function openHealthView(keyword, preselectedIds) {
    state.view = 'health';
    state.health = {
      keyword: keyword || 'Của tôi',
      sources: [],
      results: loadSavedHealthResults(),
      selected: new Set(preselectedIds || []),
      filter: 'all',
      loading: true,
      error: '',
      running: false,
      stopRequested: false,
      runningName: '',
      errorBanner: '',
      expandedId: null,
    };
    state.selected.clear();
    closeModal();
    renderView();
    loadHealthSources().then(() => {
      if (state.view === 'health' && state.health) {
        const enabledIds = new Set(state.health.sources.filter((s) => s.enabled).map((s) => s.id));
        state.health.selected = new Set([...state.health.selected].filter((id) => enabledIds.has(id)).slice(0, 5));
        renderView();
        if (state.health.selected.size) {
          startHealthCheck([...state.health.selected], state.health.keyword);
        }
      }
    });
  }

  async function loadHealthSources() {
    const h = state.health;
    if (!h) return;
    h.loading = true;
    h.error = '';
    try {
      const res = await api('getSourceHealthSources');
      const list = Array.isArray(res.data) ? res.data.filter(isObject) : [];
      h.sources = list.map((x) => ({
        id: str(x.id),
        name: str(x.name),
        group: str(x.group),
        enabled: !!x.enabled,
      }));
      const enabledIds = new Set(h.sources.filter((s) => s.enabled).map((s) => s.id));
      h.selected = new Set([...h.selected].filter((id) => enabledIds.has(id)));
    } catch (e) {
      h.error = localizeMessage(e && e.message, HEALTH_REASONS.unavailable);
    } finally {
      h.loading = false;
      if (state.view === 'health') renderView();
    }
  }

  function healthStatusOf(source) {
    if (!source.enabled) return 'disabled';
    const r = state.health && state.health.results[source.id];
    return r ? r.status : 'untested';
  }

  function renderHealthView() {
    const h = state.health;
    if (!h) return '';
    const statusChips = HEALTH_STATUS_FILTERS.map(
      ([key, label]) =>
        `<button type="button" class="src-chip${h.filter === key ? ' selected' : ''}" data-act="health-filter" data-filter="${key}">${esc(label)}</button>`
    ).join('');
    const listHtml = renderHealthList();
    const startBtn =
      `<button type="button" class="src-text-btn filled" data-act="health-start"${h.running || !h.selected.size ? ' disabled' : ''}>Kiểm tra lựa chọn (${h.selected.size}/5)</button>`;
    const stopBtn = h.running
      ? `<button type="button" class="src-text-btn" data-act="health-stop"${h.stopRequested ? ' disabled' : ''}>Dừng sau nguồn hiện tại</button>`
      : '';
    return (
      `<div class="src-view">` +
      `<header class="src-topbar">` +
      `<button type="button" class="src-icon-btn" data-act="health-back" aria-label="Quay lại">${icon('back')}</button>` +
      `<div class="src-topbar-title-only">Kiểm tra nguồn sách</div>` +
      `<div class="src-topbar-actions">` +
      `<button type="button" class="src-icon-btn" data-act="health-reload" aria-label="Tải lại"${h.loading || h.running ? ' disabled' : ''}>${icon('refresh')}</button>` +
      `</div></header>` +
      `<div class="src-health-scroll" id="srcHealthScroll">` +
      `<div class="src-card">` +
      `<div class="src-field-label">Tìm tên sách/tác giả</div>` +
      `<input class="src-input" data-input="healthKeyword" value="${esc(h.keyword)}" maxlength="200" placeholder="Tìm tên sách/tác giả">` +
      `<div class="src-health-actions" style="margin-top:10px">${startBtn}${stopBtn}</div>` +
      `<div id="srcHealthRunning" class="src-debug-status"${h.runningName ? '' : ' style="display:none"'}>${h.runningName ? `Đang kiểm tra: ${esc(h.runningName)}` : ''}</div>` +
      `${h.errorBanner ? `<div class="src-debug-status" style="color:#c0392b">${esc(h.errorBanner)}</div>` : ''}` +
      `</div>` +
      `<div class="src-chip-row nowrap">${statusChips}</div>` +
      `<div id="srcHealthList">${listHtml}</div>` +
      `</div></div>`
    );
  }

  function renderHealthList() {
    const h = state.health;
    if (!h) return '';
    if (h.loading) return `<div class="src-empty"><div class="src-spinner"></div><span>Đang tải nguồn…</span></div>`;
    if (h.error) {
      return (
        `<div class="src-empty"><strong>Không tải được dữ liệu kiểm tra nguồn</strong>` +
        `<span>${esc(h.error)}</span>` +
        `<button type="button" class="src-text-btn filled" data-act="health-reload">Thử lại</button></div>`
      );
    }
    const q = ''; // reserved
    const items = h.sources.filter((s) => {
      if (h.filter === 'all') return true;
      return healthStatusOf(s) === h.filter;
    });
    if (!items.length) return `<div class="src-empty"><span>Không có nguồn phù hợp.</span></div>`;
    return items
      .map((s) => {
        const status = healthStatusOf(s);
        const result = h.results[s.id];
        const selected = h.selected.has(s.id);
        const disabled = h.running || !s.enabled;
        const statusTextMap = { ok: 'Đạt', slow: 'Chậm', failed: 'Lỗi', disabled: 'Đã tắt', untested: 'Chưa kiểm tra' };
        const subParts = [];
        if (s.group) subParts.push(s.group);
        if (result && Number.isFinite(result.checkedAt)) {
          subParts.push(new Date(result.checkedAt).toLocaleString() + ` · ${result.elapsedMs || 0} ms`);
        }
        const expanded = h.expandedId === s.id;
        let details = '';
        if (expanded) {
          if (!result) {
            details = `<div class="src-health-details"><div class="src-health-sub">Chưa có kết quả kiểm tra.</div></div>`;
          } else {
            const steps = (result.steps || [])
              .map((st) => {
                const label = HEALTH_STEP_LABELS[st.id] || st.id;
                const statusLabel = HEALTH_STEP_STATUS[st.status] || st.status;
                const reason = st.reason ? HEALTH_REASONS[st.reason] || HEALTH_REASONS.sourceError : '';
                const extra = [];
                if (st.status !== 'skipped' && Number.isFinite(st.elapsedMs)) extra.push(`${st.elapsedMs} ms`);
                if (st.count !== undefined && st.count !== null) extra.push(`Số kết quả: ${st.count}`);
                if (Array.isArray(st.missing) && st.missing.length) {
                  extra.push(`Trường thiếu: ${st.missing.map((k) => HEALTH_MISSING_LABELS[k] || k).join(', ')}`);
                }
                return (
                  `<div class="src-health-step">` +
                  `<span>${esc(label)} · ${esc(statusLabel)}</span>` +
                  `<span class="muted">${esc([reason, ...extra].filter(Boolean).join(' · '))}</span>` +
                  `<span></span>` +
                  `</div>`
                );
              })
              .join('');
            details = `<div class="src-health-details">${steps || `<div class="src-health-sub">Không có chi tiết.</div>`}</div>`;
          }
        }
        const checkBtnDisabled = disabled || !h.keyword || !s.enabled;
        return (
          `<div class="src-health-row" data-act="health-expand" data-id="${esc(s.id)}">` +
          `<button type="button" class="src-check${selected ? ' on' : ''}" data-act="health-select" data-id="${esc(s.id)}" aria-label="Chọn nguồn"${disabled || (!selected && h.selected.size >= 5) ? ' disabled' : ''}>${selected ? icon('check') : ''}</button>` +
          `<div class="src-health-row-main">` +
          `<div class="src-health-name">${esc(s.name || s.id)}</div>` +
          `<div class="src-health-sub">${esc(subParts.join(' · '))}</div>` +
          `${details}` +
          `</div>` +
          `<span class="src-badge ${status}">${esc(statusTextMap[status] || status)}</span>` +
          `<button type="button" class="src-icon-btn" data-act="health-check-one" data-id="${esc(s.id)}" aria-label="Kiểm tra"${checkBtnDisabled ? ' disabled' : ''}>${icon('play')}</button>` +
          `</div>`
        );
      })
      .join('');
  }

  async function startHealthCheck(ids, keyword) {
    const h = state.health;
    if (!h || h.running) return;
    const kw = str(keyword || h.keyword).trim();
    if (!kw) {
      toast('Từ khóa không được để trống.');
      return;
    }
    const targetIds = (ids || [...h.selected]).slice(0, 5);
    if (!targetIds.length) {
      return;
    }
    h.keyword = kw;
    h.running = true;
    h.stopRequested = false;
    h.errorBanner = '';
    renderHealthViewUpdate();
    const errors = [];
    try {
      for (const id of targetIds) {
        if (h.stopRequested || state.view !== 'health' || !isRouteActive()) break;
        const src = h.sources.find((s) => s.id === id && s.enabled);
        if (!src) continue;
        h.runningName = src.name;
        updateHealthRunningLine();
        try {
          const res = await api('checkSourceHealth', {
            method: 'POST',
            body: { id, keyword: kw },
            timeout: 55000,
          });
          const data = res.data;
          if (!isObject(data) || !Array.isArray(data.steps)) throw new Error('unavailable');
          h.results[id] = data;
          saveHealthResults();
          renderView();
        } catch (e) {
          const code = (e && (e.code || e.message)) || 'unavailable';
          const msg = HEALTH_REASONS[code] || HEALTH_REASONS.unavailable;
          errors.push(`${src.name}: ${msg}`);
          h.errorBanner = errors.join(' · ');
          renderView();
        }
      }
    } finally {
      h.running = false;
      h.runningName = '';
      if (state.view === 'health') renderView();
    }
  }

  function updateHealthRunningLine() {
    const h = state.health;
    if (!h || !appEl) return;
    const el = appEl.querySelector('#srcHealthRunning');
    if (!el) return;
    if (h.runningName) {
      el.style.display = '';
      el.textContent = `Đang kiểm tra: ${h.runningName}`;
    } else {
      el.style.display = 'none';
      el.textContent = '';
    }
  }

  function renderHealthViewUpdate() {
    if (state.view === 'health') renderView();
  }

  /* ---------- Debug view ---------- */
  function parseExploreKinds(exploreUrl) {
    const raw = str(exploreUrl).trim();
    if (!raw) return [];
    if (/^<js>/i.test(raw) || /^@js:/i.test(raw)) return [];
    if (raw.startsWith('[')) {
      try {
        const arr = JSON.parse(raw);
        if (!Array.isArray(arr)) return [];
        return arr
          .filter((x) => isObject(x) && str(x.url).trim() !== '')
          .map((x) => ({ title: str(x.title) || str(x.url), url: str(x.url) }));
      } catch (_) {
        return [];
      }
    }
    const out = [];
    for (const part of raw.split(/(?:&&|\n)+/)) {
      const line = part.trim();
      if (!line) continue;
      const idx = line.indexOf('::');
      const title = idx >= 0 ? line.slice(0, idx).trim() : line;
      const url = idx >= 0 ? line.slice(idx + 2).trim() : '';
      if (url) out.push({ title: title || url, url });
    }
    return out;
  }

  function parseRssSortExamples(source) {
    const raw = str(source.sortUrl).trim();
    const out = [];
    if (raw && !/^<js>/i.test(raw) && !/^@js:/i.test(raw)) {
      for (const part of raw.split(/(?:&&|\n)+/)) {
        const line = part.trim();
        if (!line) continue;
        const idx = line.indexOf('::');
        if (idx < 0) continue;
        const title = line.slice(0, idx).trim();
        const url = line.slice(idx + 2).trim();
        if (url) out.push({ label: title || url, target: 'sort', value: url });
      }
    }
    if (!out.length) {
      const url = sourceUrlOf(source);
      if (url) out.push({ label: url, target: 'sort', value: url });
    }
    return out;
  }

  function buildDebugExamples(source) {
    if (!source) return [];
    const examples = [];
    if (isRss()) {
      examples.push({ label: 'Của tôi', target: 'search', value: 'Của tôi' });
      examples.push({ label: 'Hệ thống', target: 'search', value: 'Hệ thống' });
      for (const ex of parseRssSortExamples(source)) examples.push(ex);
    } else {
      const configured = getPath(source, 'ruleSearch.checkKeyWord').trim();
      const keyword = configured || 'Của tôi';
      examples.push({ label: keyword, target: 'search', value: keyword });
      examples.push({ label: 'Hệ thống', target: 'search', value: 'Hệ thống' });
      for (const kind of parseExploreKinds(source.exploreUrl)) {
        examples.push({ label: kind.title, target: 'explore', value: kind.url });
      }
    }
    const seen = new Set();
    return examples.filter((ex) => {
      const k = `${ex.target}\u0000${ex.value}`;
      if (seen.has(k)) return false;
      seen.add(k);
      return true;
    });
  }

  function openDebugView(url, source, returnTo) {
    const src = source || findSource(url);
    if (!src) {
      toast(isRss() ? 'Chưa lấy được nguồn đăng ký' : 'Chưa lấy được nguồn sách');
      return;
    }
    closeDebugSocket();
    const examples = buildDebugExamples(src);
    state.debug = {
      sourceUrl: sourceUrlOf(src),
      sourceName: sourceNameOf(src) || sourceUrlOf(src),
      target: 'search',
      query: examples.length ? examples[0].value : '',
      filter: 'all',
      entries: [],
      running: false,
      status: 'idle',
      ws: null,
      examples,
      returnTo: returnTo || 'list',
    };
    state.view = 'debug';
    closeModal();
    renderView();
  }

  function closeDebugSocket() {
    const d = state.debug;
    if (!d) return;
    if (d.ws) {
      const ws = d.ws;
      d.ws = null;
      try {
        ws.onopen = null;
        ws.onmessage = null;
        ws.onerror = null;
        ws.onclose = null;
        if (ws.readyState === WebSocket.OPEN || ws.readyState === WebSocket.CONNECTING) ws.close();
      } catch (_) {}
    }
    d.running = false;
  }

  function buildDebugKey(target, query) {
    if (isRss()) {
      if (target === 'sort') return `Phân loại::${query}`;
      return query;
    }
    if (target === 'explore') return `Khám phá::${query}`;
    if (target === 'info') return query;
    if (target === 'toc') return `++${query.replace(/^\+\+/, '')}`;
    if (target === 'content') return `--${query.replace(/^--/, '')}`;
    return query;
  }

  function classifyDebugEntry(message) {
    const m = str(message);
    const trimmed = m.trim();
    if (!trimmed) return 'message';
    // source payload lines are filtered by the server; markers identify normal info logs
    if (/^\[[^\]]*\]\s*/.test(trimmed)) {
      const rest = trimmed.replace(/^\[[^\]]*\]\s*/, '');
      if (/^(?:[︾≡])/.test(rest)) return 'source';
    }
    if (/(^|\n)\s*(?:java\.|kotlin\.|Caused by:|Exception|Error:|.*Exception:)/.test(m)) return 'error';
    if (/\b(?:exception|error)\b/i.test(m) && !/[⇒≡︾︽]/.test(m)) return 'error';
    if (/^(?:[︾≡])/.test(trimmed)) return 'source';
    return 'message';
  }

  function debugEntryKind(entry) {
    return entry.kind || classifyDebugEntry(entry.message);
  }

  function debugEntryMatches(filter, entry) {
    const kind = debugEntryKind(entry);
    if (isRss()) {
      if (filter === 'all') return true;
      if (filter === 'messages') return kind === 'message' || kind === 'completed';
      if (filter === 'sources') return kind === 'source';
      if (filter === 'errors') return kind === 'error';
      return true;
    }
    return filter === 'all' || kind === filter;
  }

  function debugFilterItems() {
    if (isRss()) {
      return [
        ['all', 'Tất cả'],
        ['messages', 'Quá trình'],
        ['sources', 'Phản hồi'],
        ['errors', 'Lỗi'],
      ];
    }
    return [
      ['all', 'Tất cả'],
      ['message', 'Tin nhắn'],
      ['source', 'Nguồn'],
      ['error', 'Lỗi'],
    ];
  }

  function renderDebugLogArea() {
    const wrap = appEl ? appEl.querySelector('#srcDebugLogWrap') : null;
    if (!wrap || !state.debug) return;
    const d = state.debug;
    const items = d.entries.filter((e) => debugEntryMatches(d.filter, e));
    if (!items.length) {
      const text = d.running ? 'Đang chờ log gỡ lỗi…' : 'Nhập nội dung và bắt đầu gỡ lỗi';
      wrap.innerHTML = `<div class="src-debug-empty">${text}</div>`;
      return;
    }
    wrap.innerHTML =
      `<div class="src-debug-log" id="srcDebugLog">` +
      items
        .map((entry) => {
          const kind = debugEntryKind(entry);
          return `<button type="button" class="src-log-entry${kind === 'error' ? ' error' : kind === 'source' ? ' completed' : ''}" data-act="debug-entry" data-id="${entry.id}">${esc(entry.message)}</button>`;
        })
        .join('') +
      `</div>`;
  }

  function debugStatusText(d) {
    if (d.status === 'running') return 'Đang chờ log gỡ lỗi…';
    if (d.status === 'success') return 'Hoàn tất gỡ lỗi.';
    if (d.status === 'failed') return 'Gỡ lỗi thất bại.';
    if (d.status === 'cancelled') return 'Đã dừng gỡ lỗi.';
    return '';
  }

  function renderDebugView() {
    const d = state.debug;
    if (!d) return '';
    const tdef = debugTarget(d.target);
    const targetChips = currentDebugTargets().map(
      ([id, label]) =>
        `<button type="button" class="src-chip${d.target === id ? ' selected' : ''}" data-act="debug-target" data-target="${id}">${esc(label)}</button>`
    ).join('');
    const exampleList = isRss()
      ? d.examples
          .map((ex, idx) => ({ ex, idx }))
          .filter((x) => x.ex.target === d.target)
          .slice(0, 8)
      : d.examples.map((ex, idx) => ({ ex, idx }));
    const examplesHtml = exampleList.length
      ? `<div class="src-chip-row nowrap">` +
        exampleList
          .map(
            ({ ex, idx }) =>
              `<button type="button" class="src-chip${d.target === ex.target && d.query === ex.value ? ' selected' : ''}" data-act="debug-example" data-index="${idx}">${esc(ex.label)}</button>`
          )
          .join('') +
        `</div>`
      : '';
    const filters = debugFilterItems()
      .map(
        ([key, label]) =>
          `<button type="button" class="src-chip${d.filter === key ? ' selected' : ''}" data-act="debug-filter" data-filter="${key}">${esc(label)}</button>`
      )
      .join('');
    const status = debugStatusText(d);
    const fab = d.running
      ? `<button type="button" class="src-fab small" data-act="debug-stop" aria-label="Dừng">${icon('stop')}</button>`
      : `<button type="button" class="src-fab small" data-act="debug-start" aria-label="${isRss() ? 'Bắt đầu gỡ lỗi' : 'Bắt đầu'}">${icon('play')}</button>`;
    return (
      `<div class="src-view">` +
      `<header class="src-topbar">` +
      `<button type="button" class="src-icon-btn" data-act="debug-back" aria-label="Quay lại">${icon('back')}</button>` +
      `<div class="src-topbar-title-only">Gỡ lỗi</div>` +
      `<div class="src-topbar-actions">` +
      `<button type="button" class="src-icon-btn" data-act="debug-clear" aria-label="Xóa log">${icon('delete')}</button>` +
      `</div></header>` +
      `<div class="src-debug-scroll" id="srcDebugScroll">` +
      `<div class="src-card">` +
      `<div class="src-debug-srcname">${esc(d.sourceName)}</div>` +
      `<div class="src-chip-row nowrap">${targetChips}</div>` +
      `<textarea class="src-input" data-input="debugQuery" rows="2" placeholder="${esc(tdef[2])}">${esc(d.query)}</textarea>` +
      `${examplesHtml ? `<div style="margin-top:8px">${examplesHtml}</div>` : ''}` +
      `</div>` +
      `<div class="src-chip-row nowrap">${filters}</div>` +
      `<div id="srcDebugLogWrap"></div>` +
      `${status ? `<div class="src-debug-status">${esc(status)}</div>` : ''}` +
      `</div>` +
      `${fab}` +
      `</div>`
    );
  }

  function startDebug() {
    const d = state.debug;
    if (!d) return;
    const query = d.query.trim();
    if (!d.sourceUrl) {
      toast(isRss() ? 'Chưa lấy được nguồn đăng ký' : 'Chưa lấy được nguồn sách');
      return;
    }
    if (!query) {
      toast('Nội dung gỡ lỗi không được trống');
      return;
    }
    closeDebugSocket();
    const key = buildDebugKey(d.target, query);
    d.entries = [];
    d.running = true;
    d.status = 'running';
    d.nextId = 1;
    renderView();
    const srv = deriveServer();
    let ws;
    try {
      ws = new WebSocket(new URL(isRss() ? 'rssSourceDebug' : 'bookSourceDebug', srv.wsBase).href);
    } catch (_) {
      d.running = false;
      d.status = 'failed';
      renderView();
      toast('Không kết nối được WebSocket gỡ lỗi.');
      return;
    }
    d.ws = ws;
    ws.onopen = () => {
      if (state.debug !== d) return;
      try {
        ws.send(JSON.stringify({ tag: d.sourceUrl, key }));
      } catch (_) {}
    };
    ws.onmessage = (ev) => {
      if (state.debug !== d || d.ws !== ws) return;
      const text = typeof ev.data === 'string' ? ev.data : String(ev.data == null ? '' : ev.data);
      if (!text) return;
      const entry = { id: d.nextId++, message: text, kind: classifyDebugEntry(text) };
      d.entries.push(entry);
      if (d.entries.length > 1000) d.entries.splice(0, d.entries.length - 1000);
      if (entry.kind === 'error') d.status = 'failed';
      else if (/[︽]/.test(text)) d.status = 'success';
      else if (d.status === 'running') {
        // keep running
      }
      renderDebugLogArea();
      if (d.filter === 'all' || debugEntryMatches(d.filter, entry)) {
        const scroller = appEl.querySelector('#srcDebugScroll');
        if (scroller) scroller.scrollTop = scroller.scrollHeight;
      }
      const statusEl = appEl.querySelector('.src-debug-status');
      if (statusEl) statusEl.textContent = debugStatusText(d);
    };
    ws.onerror = () => {
      if (state.debug !== d) return;
      d.status = 'failed';
    };
    ws.onclose = (ev) => {
      if (state.debug !== d || d.ws !== ws) return;
      d.ws = null;
      if (d.running) {
        d.running = false;
        if (d.status === 'running') {
          if (ev && ev.reason && /fail|error|lỗi/i.test(ev.reason)) d.status = 'failed';
          else d.status = 'cancelled';
        }
        if (state.view === 'debug') renderView();
      }
    };
  }

  function stopDebug() {
    const d = state.debug;
    if (!d) return;
    closeDebugSocket();
    if (d.status === 'running') d.status = 'cancelled';
    if (state.view === 'debug') renderView();
  }

  /* ---------- View render dispatcher ---------- */
  function renderView() {
    if (!appEl) return;
    const prevScroller = appEl.querySelector('.src-list-scroll,.src-edit-scroll,.src-debug-scroll,.src-health-scroll');
    const same = renderedView === state.view;
    const prevTop = same && prevScroller ? prevScroller.scrollTop : 0;
    let html = '';
    if (state.view === 'list') html = renderListView();
    else if (state.view === 'edit') html = renderEditView();
    else if (state.view === 'health') html = renderHealthView();
    else if (state.view === 'debug') html = renderDebugView();
    appEl.innerHTML = html;
    renderedView = state.view;
    const nextScroller = appEl.querySelector('.src-list-scroll,.src-edit-scroll,.src-debug-scroll,.src-health-scroll');
    if (nextScroller && same) nextScroller.scrollTop = prevTop;
    if (state.view === 'debug' && state.debug) {
      const wrap = appEl.querySelector('#srcDebugLogWrap');
      if (wrap) {
        const d = state.debug;
        const items = d.entries.filter((e) => debugEntryMatches(d.filter, e));
        if (!items.length) {
          wrap.innerHTML = `<div class="src-debug-empty">${d.running ? 'Đang chờ log gỡ lỗi…' : 'Nhập nội dung và bắt đầu gỡ lỗi'}</div>`;
        } else {
          wrap.innerHTML =
            `<div class="src-debug-log" id="srcDebugLog">` +
            items
              .map((entry) => {
                const kind = debugEntryKind(entry);
                return `<button type="button" class="src-log-entry${kind === 'error' ? ' error' : kind === 'source' ? ' completed' : ''}" data-act="debug-entry" data-id="${entry.id}">${esc(entry.message)}</button>`;
              })
              .join('') +
            `</div>`;
        }
        if (d.running) {
          const scroller = appEl.querySelector('#srcDebugScroll');
          if (scroller) scroller.scrollTop = scroller.scrollHeight;
        }
      }
    }
  }

  /* ---------- Clipboard ---------- */
  async function copyText(text) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (_) {}
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      const ok = document.execCommand('copy');
      ta.remove();
      return ok;
    } catch (_) {
      return false;
    }
  }

  async function readClipboard() {
    try {
      if (navigator.clipboard && navigator.clipboard.readText) {
        return await navigator.clipboard.readText();
      }
    } catch (_) {}
    return '';
  }

  /* ---------- Event handlers ---------- */
  function findAction(target, act) {
    let el = target && target.closest ? target.closest(`[data-act]`) : null;
    if (!el) return null;
    if (act && el.dataset.act !== act) return null;
    return el;
  }

  async function handleClick(ev) {
    const el = findAction(ev.target);
    if (!el) return;
    if (Date.now() < suppressClickUntil) {
      suppressClickUntil = 0;
      ev.preventDefault();
      return;
    }
    const act = el.dataset.act;
    if (!act) return;
    if (act === 'close-modal') {
      closeModal();
      return;
    }
    if (act === 'menu-item') {
      const m = state.modal;
      if (!m || m.type !== 'menu') return;
      const idx = Number(el.dataset.index);
      const item = m.items[idx];
      closeModal();
      if (item && typeof item.onSelect === 'function') {
        try {
          await item.onSelect();
        } catch (e) {
          toast(localizeMessage(e && e.message, 'Đã xảy ra lỗi.'));
        }
      }
      return;
    }
    if (act === 'dialog-confirm') {
      const m = state.modal;
      if (!m || m.type !== 'dialog') return;
      const value = m.inputValue;
      closeModal();
      if (typeof m.onConfirm === 'function') {
        try {
          await m.onConfirm(value);
        } catch (e) {
          toast(localizeMessage(e && e.message, 'Đã xảy ra lỗi.'));
        }
      }
      return;
    }
    if (act === 'dialog-cancel') {
      const m = state.modal;
      if (!m || m.type !== 'dialog') return;
      closeModal();
      if (typeof m.onCancel === 'function') {
        try {
          await m.onCancel();
        } catch (e) {
          toast(localizeMessage(e && e.message, 'Đã xảy ra lỗi.'));
        }
      }
      return;
    }
    if (act === 'select-filter') {
      const key = el.dataset.key;
      state.filterKey = !key || key === '__all__' ? null : key;
      closeModal();
      renderView();
      return;
    }
    if (act === 'select-type') {
      const val = Number(el.dataset.value);
      const which = el.dataset.which === 'style' ? 'style' : 'type';
      if (state.edit && Number.isFinite(val)) {
        if (which === 'style' && isRss()) state.edit.draft.articleStyle = val;
        else if (!isRss()) state.edit.draft.bookSourceType = val;
        else state.edit.draft.type = val;
        state.edit.dirty = isEditDirty();
      }
      closeModal();
      renderView();
      return;
    }
    if (act === 'group-rename') {
      renameGroup(el.dataset.group || '');
      return;
    }
    if (act === 'group-delete') {
      deleteGroup(el.dataset.group || '');
      return;
    }
    if (act === 'raw-apply') {
      applyRawJson();
      return;
    }
    if (act === 'import-submit') {
      const m = state.modal;
      if (!m || m.loading) return;
      m.error = '';
      const text = m.type === 'importOnline' ? str(m.url).trim() : str(m.text);
      if (!text) {
        m.error = m.type === 'importOnline' ? 'Hãy nhập địa chỉ URL.' : 'Hãy dán nội dung cần nhập.';
        renderModal();
        return;
      }
      m.loading = true;
      renderModal();
      try {
        let content = text;
        if (m.type === 'importOnline') content = await fetchText(text);
        const list = await parseImportSources(content);
        if (!list.length) throw new Error('Định dạng sai');
        await api(saveSourcesEndpoint(), { method: 'POST', body: list });
        closeModal();
        toast(`Đã nhập ${list.length} ${isRss() ? 'nguồn RSS' : 'nguồn sách'}.`);
        await loadSources();
      } catch (e) {
        m.loading = false;
        m.error = localizeMessage(e && e.message, 'Định dạng sai');
        renderModal();
      }
      return;
    }
    if (act === 'health-start-confirm') {
      const m = state.modal;
      if (!m || m.type !== 'healthStart') return;
      const ids = (m.ids || []).slice(0, 5);
      const keyword = str(m.keyword || 'Của tôi').trim() || 'Của tôi';
      closeModal();
      if (!ids.length) {
        toast('Chưa chọn nguồn nào.');
        return;
      }
      openHealthView(keyword, ids);
      return;
    }
    /* list */
    if (act === 'reload') {
      reloadSources();
      return;
    }
    if (act === 'add-source') {
      openEdit(null);
      return;
    }
    if (act === 'enter-search') {
      state.searchMode = true;
      renderView();
      const input = appEl.querySelector('[data-input="search"]');
      if (input) input.focus();
      return;
    }
    if (act === 'exit-search') {
      state.searchMode = false;
      state.searchQuery = '';
      renderView();
      return;
    }
    if (act === 'clear-search') {
      state.searchQuery = '';
      renderView();
      const input = appEl.querySelector('[data-input="search"]');
      if (input) input.focus();
      return;
    }
    if (act === 'open-filter') {
      showSheet({ type: 'groupFilter', query: '' });
      return;
    }
    if (act === 'list-menu') {
      openListMenu(el);
      return;
    }
    if (act === 'selection-clear') {
      state.selected.clear();
      renderView();
      return;
    }
    if (act === 'selection-menu') {
      openSelectionMenu(el);
      return;
    }
    if (act === 'selection-all') {
      const items = getVisibleItems();
      const allSelected = items.length && items.every((s) => state.selected.has(sourceUrlOf(s)));
      if (allSelected) state.selected.clear();
      else for (const s of items) state.selected.add(sourceUrlOf(s));
      renderView();
      return;
    }
    if (act === 'selection-invert') {
      invertSelection();
      return;
    }
    if (act === 'selection-delete') {
      const urls = selectionUrls();
      if (urls.length) confirmDeleteSources(urls, `${urls.length} nguồn`);
      return;
    }
    if (act === 'card-open') {
      const url = el.dataset.url || '';
      if (state.selected.size > 0) {
        if (state.selected.has(url)) state.selected.delete(url);
        else state.selected.add(url);
        renderView();
      }
      return;
    }
    if (act === 'toggle-enabled') {
      const url = el.dataset.url || '';
      const s = findSource(url);
      if (s) toggleSourceFlag(url, 'enabled', !srcEnabled(s));
      return;
    }
    if (act === 'edit-source') {
      openEdit(el.dataset.url || '');
      return;
    }
    if (act === 'delete-source') {
      const url = el.dataset.url || '';
      const s = findSource(url);
      if (s) confirmDeleteSources([url], sourceNameOf(s) || url);
      return;
    }
    if (act === 'item-menu') {
      openItemMenu(el, el.dataset.url || '');
      return;
    }
    /* edit */
    if (act === 'edit-back') {
      requestEditBack();
      return;
    }
    if (act === 'edit-tab') {
      if (state.edit) {
        state.edit.tab = el.dataset.tab || 'base';
        renderView();
        const scroller = appEl.querySelector('.src-edit-scroll');
        if (scroller) scroller.scrollTop = 0;
      }
      return;
    }
    if (act === 'edit-type') {
      showSheet({ type: 'typeSelect', which: 'type' });
      return;
    }
    if (act === 'edit-style') {
      showSheet({ type: 'typeSelect', which: 'style' });
      return;
    }
    if (act === 'edit-field') {
      openEditField(el.dataset.path || '');
      return;
    }
    if (act === 'edit-bool') {
      if (!state.edit) return;
      const path = el.dataset.path || '';
      const cur = boolAt(state.edit.draft, path, false);
      setBoolPath(state.edit.draft, path, !cur);
      state.edit.dirty = isEditDirty();
      renderView();
      return;
    }
    if (act === 'edit-flag') {
      if (!state.edit) return;
      const path = el.dataset.path || '';
      const cur = boolAt(state.edit.draft, path, true);
      setBoolPath(state.edit.draft, path, !cur);
      state.edit.dirty = isEditDirty();
      renderView();
      return;
    }
    if (act === 'edit-save') {
      saveEdit('finish');
      return;
    }
    if (act === 'edit-save-debug') {
      saveEdit('debug');
      return;
    }
    if (act === 'edit-menu') {
      openEditMenu(el);
      return;
    }
    /* debug */
    if (act === 'debug-back') {
      closeDebugSocket();
      if (state.debug && state.debug.returnTo === 'edit' && state.edit) {
        state.view = 'edit';
      } else {
        state.debug = null;
        state.view = 'list';
      }
      renderView();
      return;
    }
    if (act === 'debug-clear') {
      if (state.debug) {
        state.debug.entries = [];
        if (state.view === 'debug') renderView();
      }
      return;
    }
    if (act === 'debug-target') {
      if (state.debug) {
        state.debug.target = el.dataset.target || 'search';
        renderView();
      }
      return;
    }
    if (act === 'debug-example') {
      if (!state.debug) return;
      const ex = state.debug.examples[Number(el.dataset.index)];
      if (ex) {
        state.debug.target = ex.target;
        state.debug.query = ex.value;
        renderView();
      }
      return;
    }
    if (act === 'debug-filter') {
      if (state.debug) {
        state.debug.filter = el.dataset.filter || 'all';
        renderView();
      }
      return;
    }
    if (act === 'debug-start') {
      startDebug();
      return;
    }
    if (act === 'debug-stop') {
      stopDebug();
      return;
    }
    if (act === 'debug-entry') {
      if (!state.debug) return;
      const id = Number(el.dataset.id);
      const entry = state.debug.entries.find((x) => x.id === id);
      if (entry) {
        openDialog({
          title: 'Chi tiết log',
          text: entry.message,
          confirmText: 'Đóng',
          cancelText: null,
        });
      }
      return;
    }
    /* health */
    if (act === 'health-back') {
      if (state.health && state.health.running) {
        state.health.stopRequested = true;
      }
      state.health = null;
      state.view = 'list';
      renderView();
      return;
    }
    if (act === 'health-reload') {
      loadHealthSources();
      return;
    }
    if (act === 'health-filter') {
      if (state.health) {
        state.health.filter = el.dataset.filter || 'all';
        renderView();
      }
      return;
    }
    if (act === 'health-select') {
      if (!state.health || state.health.running) return;
      const id = el.dataset.id || '';
      const src = state.health.sources.find((s) => s.id === id);
      if (!src || !src.enabled) return;
      if (state.health.selected.has(id)) state.health.selected.delete(id);
      else if (state.health.selected.size < 5) state.health.selected.add(id);
      else {
        toast('Chỉ chọn tối đa 5 nguồn mỗi lần.');
        return;
      }
      renderView();
      return;
    }
    if (act === 'health-expand') {
      if (!state.health) return;
      // avoid when clicking inner action buttons; those are handled above because closest action matched
      const id = el.dataset.id || '';
      state.health.expandedId = state.health.expandedId === id ? null : id;
      renderView();
      return;
    }
    if (act === 'health-check-one') {
      if (!state.health || state.health.running) return;
      const id = el.dataset.id || '';
      startHealthCheck([id], state.health.keyword);
      return;
    }
    if (act === 'health-start') {
      if (!state.health || state.health.running) return;
      if (!state.health.selected.size) {
        toast('Hãy chọn ít nhất một nguồn.');
        return;
      }
      startHealthCheck([...state.health.selected], state.health.keyword);
      return;
    }
    if (act === 'health-stop') {
      if (state.health && state.health.running) {
        state.health.stopRequested = true;
        renderView();
      }
      return;
    }
  }

  function openEditMenu(anchorEl) {
    const ed = state.edit;
    if (!ed) return;
    const debugHref = () => openDebugView(ed.originalUrl || sourceUrlOf(ed.draft), buildSourceForSave(), 'edit');
    const clearCookie = () => {
      openDialog({
        title: 'Xóa cookie',
        text: 'Giao diện Web chưa hỗ trợ xóa cookie của nguồn.',
        confirmText: 'Đóng',
        cancelText: null,
      });
    };
    const autoComplete = () => {
      ed.autoComplete = !ed.autoComplete;
      toast(ed.autoComplete ? 'Đã bật tự động hoàn thành.' : 'Đã tắt tự động hoàn thành.');
    };
    const help = () => {
      try {
        const url = new URL('../help/index.html#ruleHelp', location.href).href;
        window.open(url, '_blank', 'noopener');
      } catch (_) {
        window.open('../help/index.html#ruleHelp', '_blank', 'noopener');
      }
    };
    if (isRss()) {
      openMenu(
        anchorEl,
        [
          { label: 'Đăng nhập', onSelect: () => saveEdit('login') },
          { label: 'Tự động hoàn thành', selected: !!ed.autoComplete, onSelect: autoComplete },
          { label: 'Sao chép nguồn', onSelect: () => copyEditSource() },
          { label: 'Dán nguồn', onSelect: () => pasteIntoEdit() },
          { label: 'Đặt biến nguồn', onSelect: () => saveEdit('variable') },
          { label: 'Chia sẻ chuỗi', onSelect: () => shareEditSource() },
          { label: 'Xóa cookie', onSelect: clearCookie },
          { label: 'Nhật ký', onSelect: debugHref },
          { label: 'Trợ giúp', onSelect: help },
        ],
        'Menu'
      );
      return;
    }
    openMenu(
      anchorEl,
      [
        { label: 'Đăng nhập', onSelect: () => saveEdit('login') },
        { label: 'Tìm kiếm', onSelect: () => saveEdit('search') },
        { label: 'Xóa cookie', onSelect: clearCookie },
        { label: 'Tự động hoàn thành', selected: !!ed.autoComplete, onSelect: autoComplete },
        { label: 'Sao chép nguồn', onSelect: () => copyEditSource() },
        { label: 'Dán nguồn', onSelect: () => pasteIntoEdit() },
        { label: 'Đặt biến nguồn', onSelect: () => saveEdit('variable') },
        { label: 'Chia sẻ chuỗi', onSelect: () => shareEditSource() },
        { label: 'Nhật ký', onSelect: debugHref },
        { label: 'Trợ giúp', onSelect: help },
        { label: 'JSON gốc', onSelect: () => openRawJson() },
      ],
      'Menu'
    );
  }

  function handleInput(ev) {
    const input = ev.target && ev.target.closest ? ev.target.closest('[data-input]') : null;
    if (!input) return;
    const key = input.dataset.input;
    const value = input.value;
    if (key === 'search') {
      state.searchQuery = value;
      updateListBody();
      return;
    }
    if (key === 'groupFilter') {
      if (state.modal && state.modal.type === 'groupFilter') {
        state.modal.query = value;
        const list = layerEl.querySelector('#srcGroupFilterList');
        if (list) list.innerHTML = renderGroupFilterList(value);
      }
      return;
    }
    if (key === 'importOnline') {
      if (state.modal && state.modal.type === 'importOnline') state.modal.url = value;
      return;
    }
    if (key === 'importQR') {
      if (state.modal && state.modal.type === 'importQR') state.modal.text = value;
      return;
    }
    if (key === 'healthStartKeyword') {
      if (state.modal && state.modal.type === 'healthStart') state.modal.keyword = value;
      return;
    }
    if (key === 'dialogInput') {
      if (state.modal && state.modal.type === 'dialog') state.modal.inputValue = value;
      return;
    }
    if (key === 'editField') {
      if (!state.edit || !state.modal || state.modal.type !== 'editField') return;
      const path = state.modal.path;
      setPath(state.edit.draft, path, value);
      state.edit.dirty = isEditDirty();
      refreshEditFieldCard(path, value);
      return;
    }
    if (key === 'raw') {
      if (state.modal && state.modal.type === 'raw') state.modal.text = value;
      return;
    }
    if (key === 'debugQuery') {
      if (state.debug) state.debug.query = value;
      return;
    }
    if (key === 'healthKeyword') {
      if (state.health) state.health.keyword = value;
      return;
    }
  }

  function handleKeyDown(ev) {
    if (ev.key === 'Escape') {
      if (state.modal) {
        closeModal();
        return;
      }
      if (state.view === 'list' && state.searchMode) {
        state.searchMode = false;
        state.searchQuery = '';
        renderView();
        return;
      }
    }
    if (ev.key === 'Enter' && ev.target && ev.target.dataset && ev.target.dataset.input === 'importOnline') {
      ev.preventDefault();
      const m = state.modal;
      if (!m || m.type !== 'importOnline' || m.loading) return;
      m.error = '';
      const text = str(m.url).trim();
      if (!text) {
        m.error = 'Hãy nhập địa chỉ URL.';
        renderModal();
        return;
      }
      m.loading = true;
      renderModal();
      (async () => {
        try {
          const content = await fetchText(text);
          const list = await parseImportSources(content);
          if (!list.length) throw new Error('Định dạng sai');
          await api(saveSourcesEndpoint(), { method: 'POST', body: list });
          closeModal();
          toast(`Đã nhập ${list.length} ${isRss() ? 'nguồn RSS' : 'nguồn sách'}.`);
          await loadSources();
        } catch (e) {
          m.loading = false;
          m.error = localizeMessage(e && e.message, 'Định dạng sai');
          renderModal();
        }
      })();
    }
  }

  /* ---------- Long press selection ---------- */
  function handlePointerDown(ev) {
    const card = ev.target && ev.target.closest ? ev.target.closest('.src-source-card') : null;
    if (!card) return;
    if (ev.target.closest('button, input, textarea')) return;
    if (state.selected.size > 0) return;
    const url = card.dataset.url || '';
    const startX = ev.clientX;
    const startY = ev.clientY;
    let longPressFired = false;
    if (longPress) clearTimeout(longPress);
    longPress = setTimeout(() => {
      longPress = null;
      if (!state.selected.size && url) {
        longPressFired = true;
        state.selected.add(url);
        renderView();
      }
    }, 4000);
    const cancel = (e) => {
      if (e && (e.clientX || e.clientY)) {
        const dx = Math.abs(e.clientX - startX);
        const dy = Math.abs(e.clientY - startY);
        if (dx > 10 || dy > 10) {
          if (longPress) clearTimeout(longPress);
          longPress = null;
        }
      }
      cleanup();
    };
    const cleanup = () => {
      overlayEl.removeEventListener('pointerup', onUp);
      overlayEl.removeEventListener('pointercancel', onCancel);
      overlayEl.removeEventListener('pointermove', onMove);
      overlayEl.removeEventListener('pointerleave', onCancel);
    };
    const onUp = () => {
      if (longPress) clearTimeout(longPress);
      longPress = null;
      if (longPressFired) suppressClickUntil = Date.now() + 150;
      cleanup();
    };
    const onCancel = (e) => cancel(e);
    const onMove = (e) => cancel(e);
    overlayEl.addEventListener('pointerup', onUp);
    overlayEl.addEventListener('pointercancel', onCancel);
    overlayEl.addEventListener('pointermove', onMove);
    overlayEl.addEventListener('pointerleave', onCancel);
  }

  /* ---------- Mount / route sync ---------- */
  function updateTopOffset() {
    if (!overlayEl) return;
    const header = document.querySelector('.service-header');
    let top = 0;
    if (header) {
      const r = header.getBoundingClientRect();
      top = Math.max(0, r.height || r.bottom || 0);
    }
    overlayEl.style.setProperty('--src-top', `${top}px`);
  }

  function installSheetSwipe(el) {
    el.addEventListener('pointerdown', (ev) => {
      const sheet = ev.target.closest ? ev.target.closest('.src-sheet') : null;
      if (!sheet || state.modal !== null) return;
      if (ev.target.closest('button, input, textarea, select, a')) return;
      const head = ev.target.closest('.src-sheet-handle, .src-sheet-head');
      if (!head) return;
      sheetSwipe = {
        id: ev.pointerId,
        sheet,
        startX: ev.clientX,
        startY: ev.clientY,
        dy: 0,
        active: false,
        t: Date.now()
      };
      try { sheet.setPointerCapture(ev.pointerId); } catch (_) {}
    });
    el.addEventListener('pointermove', (ev) => {
      if (!sheetSwipe || ev.pointerId !== sheetSwipe.id) return;
      const dy = ev.clientY - sheetSwipe.startY;
      const dx = ev.clientX - sheetSwipe.startX;
      if (!sheetSwipe.active) {
        if (Math.abs(dx) > Math.abs(dy) || dy < 6) return;
        sheetSwipe.active = true;
        sheetSwipe.sheet.style.animation = 'none';
        sheetSwipe.sheet.style.transition = 'none';
      }
      if (dy < 0) return;
      sheetSwipe.dy = dy;
      sheetSwipe.sheet.style.transform = `translate(-50%, ${dy}px)`;
      const backdrop = el.querySelector('.src-backdrop');
      if (backdrop) backdrop.style.opacity = String(Math.max(0.15, 1 - dy / 420));
    });
    const endSheetSwipe = (ev) => {
      if (!sheetSwipe || ev.pointerId !== sheetSwipe.id) return;
      const swipe = sheetSwipe;
      sheetSwipe = null;
      const sheet = swipe.sheet;
      if (!swipe.active) return;
      const fast = Date.now() - swipe.t < 260 && swipe.dy > 24;
      const close = swipe.dy > 72 || fast;
      const backdrop = el.querySelector('.src-backdrop');
      if (close) {
        sheet.style.animation = 'none';
        sheet.style.transition = 'transform .18s cubic-bezier(.4,0,.2,1), opacity .18s linear';
        sheet.style.transform = 'translate(-50%, 110%)';
        sheet.style.opacity = '0';
        if (backdrop) {
          backdrop.style.animation = 'none';
          backdrop.style.transition = 'opacity .18s linear';
          backdrop.style.opacity = '0';
        }
        state.modal = null;
        if (modalCloseTimer) clearTimeout(modalCloseTimer);
        modalCloseTimer = setTimeout(() => {
          modalCloseTimer = null;
          if (!state.modal && layerEl) layerEl.innerHTML = '';
        }, 190);
      } else {
        sheet.style.transition = 'transform .2s cubic-bezier(.4,0,.2,1)';
        sheet.style.transform = 'translate(-50%, 0)';
        if (backdrop) {
          backdrop.style.transition = 'opacity .2s linear';
          backdrop.style.opacity = '1';
        }
        setTimeout(() => {
          if (!sheet.isConnected) return;
          sheet.style.transition = '';
          sheet.style.transform = '';
          sheet.style.animation = '';
          sheet.style.opacity = '';
          if (backdrop) {
            backdrop.style.transition = '';
            backdrop.style.opacity = '';
            backdrop.style.animation = '';
          }
        }, 220);
      }
    };
    el.addEventListener('pointerup', endSheetSwipe);
    el.addEventListener('pointercancel', endSheetSwipe);
  }

  function resetOverlayState(mode) {
    if (state.health && state.health.running) state.health.stopRequested = true;
    closeDebugSocket();
    state.mode = mode || routeMode() || 'book';
    captureRelayTokenFromHash();
    state.view = 'list';
    state.sources = [];
    state.loading = false;
    state.error = '';
    state.searchMode = false;
    state.searchQuery = '';
    state.filterKey = null;
    state.selected = new Set();
    state.sort = 'default';
    state.ascending = true;
    state.groupByDomain = false;
    state.modal = null;
    state.edit = null;
    state.debug = null;
    state.health = null;
    renderedView = '';
    if (overlayEl) overlayEl.setAttribute('aria-label', isRss() ? 'Nguồn RSS' : 'Nguồn sách');
    renderView();
    renderModal();
    loadSources();
  }

  function mountOverlay(mode) {
    if (overlayEl) return;
    state.mode = mode || routeMode() || 'book';
    captureRelayTokenFromHash();
    const overlay = document.createElement('div');
    overlay.className = 'src-overlay';
    overlay.id = 'srcOverlay';
    overlay.setAttribute('role', 'application');
    overlay.setAttribute('aria-label', isRss() ? 'Nguồn RSS' : 'Nguồn sách');
    overlay.innerHTML =
      `<div class="src-app" id="srcApp"></div>` +
      `<div class="src-layer" id="srcLayer"></div>` +
      `<div class="src-toast-host" id="srcToastHost"></div>`;
    document.body.appendChild(overlay);
    overlayEl = overlay;
    appEl = overlay.querySelector('#srcApp');
    layerEl = overlay.querySelector('#srcLayer');
    toastHostEl = overlay.querySelector('#srcToastHost');
    installSheetSwipe(layerEl);
    document.documentElement.classList.add('src-apk-open');
    overlay.addEventListener('click', handleClick);
    overlay.addEventListener('input', handleInput);
    overlay.addEventListener('change', handleInput);
    overlay.addEventListener('keydown', handleKeyDown);
    overlay.addEventListener('pointerdown', handlePointerDown);
    resizeHandler = () => updateTopOffset();
    window.addEventListener('resize', resizeHandler);
    updateTopOffset();
    resetOverlayState(state.mode);
  }

  function unmountOverlay() {
    closeDebugSocket();
    if (state.health && state.health.running) state.health.stopRequested = true;
    if (overlayEl) {
      overlayEl.removeEventListener('click', handleClick);
      overlayEl.removeEventListener('input', handleInput);
      overlayEl.removeEventListener('change', handleInput);
      overlayEl.removeEventListener('keydown', handleKeyDown);
      overlayEl.removeEventListener('pointerdown', handlePointerDown);
      overlayEl.remove();
    }
    if (resizeHandler) {
      window.removeEventListener('resize', resizeHandler);
      resizeHandler = null;
    }
    document.documentElement.classList.remove('src-apk-open');
    overlayEl = null;
    appEl = null;
    layerEl = null;
    toastHostEl = null;
    renderedView = '';
    state.modal = null;
    state.debug = null;
    state.health = null;
    state.edit = null;
    if (longPress) {
      clearTimeout(longPress);
      longPress = null;
    }
  }

  function waitAndMount() {
    const mode = routeMode();
    if (!mode) {
      routeTimer = null;
      return;
    }
    const header = document.querySelector('.service-header');
    const main = document.querySelector('main.source-page');
    if (!header || !main) {
      routeTimer = setTimeout(waitAndMount, 100);
      return;
    }
    routeTimer = null;
    mountOverlay(mode);
  }

  function syncRoute() {
    const mode = routeMode();
    if (mode) {
      if (overlayEl && state.mode !== mode) {
        resetOverlayState(mode);
        updateTopOffset();
        return;
      }
      if (!overlayEl && !routeTimer) {
        // When the hash already matches on initial load, Vue may still be mounting.
        waitAndMount();
      } else if (overlayEl) {
        updateTopOffset();
      }
    } else if (overlayEl) {
      unmountOverlay();
    }
  }

  window.addEventListener('hashchange', syncRoute);
  window.addEventListener('popstate', syncRoute);
  // Vue Router (hash mode) navigates through history.pushState/replaceState, which does not emit hashchange.
  try {
    for (const key of ['pushState', 'replaceState']) {
      const original = history[key];
      if (typeof original !== 'function') continue;
      history[key] = function () {
        const result = original.apply(this, arguments);
        try {
          syncRoute();
        } catch (_) {}
        return result;
      };
    }
  } catch (_) {}
  window.addEventListener('storage', (ev) => {
    if (ev.key === 'remoteUrl' && overlayEl) toast('Địa chỉ máy chủ đã thay đổi.');
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', syncRoute, { once: true });
  } else {
    syncRoute();
  }
  // Also run after the Vue bundle finishes rendering the app shell.
  setTimeout(syncRoute, 0);
  setTimeout(syncRoute, 300);
})();

/* Anchor Bookshelf/Discovery/detail menus below their trigger like the RSS source menu */
(function () {
  if (window.__novelaWebMenuPosition) return;
  window.__novelaWebMenuPosition = true;
  var MARGIN = 10;
  function triggerFor(menu) {
    if (menu.classList.contains('shelf-menu')) return document.querySelector('.shelf-actions .shelf-icon-btn:last-child');
    if (menu.classList.contains('discover-menu')) return document.querySelector('.discover-more');
    if (menu.classList.contains('detail-menu')) return document.querySelector('.detail-top-actions > :last-child');
    return null;
  }
  function visible(menu) {
    var cs = getComputedStyle(menu);
    return cs.display !== 'none';
  }
  function position(menu) {
    if (!menu || !visible(menu)) return;
    var trigger = triggerFor(menu);
    if (!trigger) return;
    var r = trigger.getBoundingClientRect();
    if (!r.width && !r.height) return;
    var w = menu.offsetWidth || 240;
    var h = menu.offsetHeight || 240;
    var left = Math.max(MARGIN, Math.min(r.right - w, window.innerWidth - w - MARGIN));
    var top = r.bottom + 4;
    if (top + h > window.innerHeight - MARGIN) {
      var above = r.top - h - 4;
      top = above >= MARGIN ? above : Math.max(MARGIN, window.innerHeight - h - MARGIN);
    }
    var s = menu.style;
    s.setProperty('position', 'fixed', 'important');
    s.setProperty('right', 'auto', 'important');
    s.setProperty('bottom', 'auto', 'important');
    s.setProperty('left', left + 'px', 'important');
    s.setProperty('top', top + 'px', 'important');
    s.setProperty('z-index', '500', 'important');
  }
  function positionAll() {
    var list = document.querySelectorAll('.shelf-menu, .discover-menu, .detail-menu');
    for (var i = 0; i < list.length; i++) position(list[i]);
  }
  function schedule() {
    requestAnimationFrame(positionAll);
  }
  try {
    new MutationObserver(positionAll).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
  } catch (e) {}
  document.addEventListener('click', function () {
    Promise.resolve().then(positionAll);
    setTimeout(positionAll, 0);
  }, true);
  window.addEventListener('resize', schedule);
  window.addEventListener('scroll', schedule, { passive: true });
  positionAll();
})();

/* Replace header menu (3 lines) icon with a settings gear and drop removed settings sections */
(function () {
  if (window.__novelaSettingsCleanup) return;
  window.__novelaSettingsCleanup = true;
  var GEAR = '<circle cx="12" cy="12" r="3.2"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"></path>';
  function clean() {
    var btn = document.querySelector('.service-settings-button');
    if (btn) {
      var svg = btn.querySelector('svg');
      if (svg && !svg.dataset.gear) {
        svg.setAttribute('viewBox', '0 0 24 24');
        svg.innerHTML = GEAR;
        svg.dataset.gear = '1';
      }
    }
    var remove = document.querySelectorAll('.service-settings .server-address-setting, .service-settings section[aria-labelledby="service-settings-general"], .service-settings .download-preferences');
    for (var i = 0; i < remove.length; i++) remove[i].remove();
  }
  var queued = false;
  function schedule() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(function () { queued = false; clean(); });
  }
  try {
    new MutationObserver(schedule).observe(document.documentElement, { childList: true, subtree: true });
  } catch (e) {}
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', clean, { once: true });
  else clean();
})();

/* APK-synced route, sheet and swipe motion for the Vue web app */
(function () {
  if (window.__novelaWebMotion) return;
  window.__novelaWebMotion = true;
  var reduce = false;
  try { reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (_) {}
  var lastRoute = '';
  function routeKey() {
    return (location.hash || '') + '|' + (location.pathname || '');
  }
  function animateRoute() {
    if (reduce) return;
    if (document.documentElement.classList.contains('novela-vt-active')) return;
    var key = routeKey();
    if (key === lastRoute) return;
    lastRoute = key;
    var page = document.querySelector('#app .library-page, #app .discovery-page, #app .shelf-page, #app .source-page, #app .help-page, #app .detail-page, #app .reader-page, #app main');
    if (!page) return;
    page.classList.remove('novela-route-in');
    void page.offsetWidth;
    page.classList.add('novela-route-in');
    setTimeout(function () { page.classList.remove('novela-route-in'); }, 300);
  }
  function scheduleRoute() {
    requestAnimationFrame(function () { setTimeout(animateRoute, 0); });
  }
  window.addEventListener('hashchange', scheduleRoute);
  window.addEventListener('popstate', scheduleRoute);
  try {
    ['pushState', 'replaceState'].forEach(function (name) {
      var original = history[name];
      if (typeof original !== 'function') return;
      history[name] = function () {
        var result = original.apply(this, arguments);
        scheduleRoute();
        return result;
      };
    });
  } catch (_) {}
  scheduleRoute();
  setTimeout(animateRoute, 120);
  setTimeout(animateRoute, 400);

  /* Crossfade/slide between header tabs with the View Transitions API. */
  document.addEventListener('click', function (ev) {
    if (reduce || !document.startViewTransition) return;
    if (ev.defaultPrevented || ev.button !== 0 || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
    var a = ev.target && ev.target.closest ? ev.target.closest('.service-header nav a, .service-header .service-brand') : null;
    if (!a) return;
    if (a.target && a.target !== '_self') return;
    var url;
    try { url = new URL(a.href, location.href); } catch (_) { return; }
    if (url.origin !== location.origin) return;
    if (url.pathname !== location.pathname || url.search !== location.search) return;
    if (!url.hash || url.hash === location.hash) return;
    ev.preventDefault();
    ev.stopImmediatePropagation();
    var rootEl = document.documentElement;
    rootEl.classList.add('novela-vt-active');
    var done = function () { rootEl.classList.remove('novela-vt-active'); };
    try {
      var transition = document.startViewTransition(function () {
        history.pushState({}, '', url.pathname + url.search + url.hash);
        window.dispatchEvent(new PopStateEvent('popstate', { state: history.state }));
        return new Promise(function (resolve) { setTimeout(resolve, 32); });
      });
      if (transition && transition.finished && transition.finished.then) transition.finished.then(done, done);
      setTimeout(done, 600);
    } catch (_) {
      done();
      history.pushState({}, '', url.pathname + url.search + url.hash);
      window.dispatchEvent(new PopStateEvent('popstate', { state: history.state }));
    }
  }, true);

  /* Swipe down on web sheet handle/header to dismiss, matching the APK bottom sheet. */
  var drag = null;
  document.addEventListener('pointerdown', function (ev) {
    if (reduce) return;
    var sheet = ev.target.closest ? ev.target.closest('.shelf-sheet, .discover-sheet, .detail-sheet') : null;
    if (!sheet || ev.target.closest('button, input, textarea, select, a')) return;
    var head = ev.target.closest('.shelf-sheet-handle, .shelf-sheet-header, .discover-sheet-handle, .discover-sheet-head, .detail-sheet-head, .detail-sheet-handle');
    if (!head) return;
    drag = { id: ev.pointerId, sheet: sheet, startX: ev.clientX, startY: ev.clientY, dy: 0, active: false, t: Date.now() };
    try { sheet.setPointerCapture(ev.pointerId); } catch (_) {}
  });
  document.addEventListener('pointermove', function (ev) {
    if (!drag || ev.pointerId !== drag.id) return;
    var dy = ev.clientY - drag.startY;
    var dx = ev.clientX - drag.startX;
    if (!drag.active) {
      if (Math.abs(dx) > Math.abs(dy) || dy < 6) return;
      drag.active = true;
      drag.sheet.style.animation = 'none';
      drag.sheet.style.transition = 'none';
    }
    if (dy < 0) return;
    drag.dy = dy;
    drag.sheet.style.transform = 'translateY(' + dy + 'px)';
  });
  function endDrag(ev) {
    if (!drag || ev.pointerId !== drag.id) return;
    var d = drag;
    drag = null;
    if (!d.active) return;
    var sheet = d.sheet;
    var fast = Date.now() - d.t < 260 && d.dy > 24;
    if (d.dy > 72 || fast) {
      sheet.style.transition = 'transform .18s cubic-bezier(.4,0,.2,1), opacity .18s linear';
      sheet.style.transform = 'translateY(110%)';
      sheet.style.opacity = '0';
      setTimeout(function () {
        var closeBtn = sheet.querySelector('.shelf-sheet-header .shelf-sheet-icon-btn:not(.back), .shelf-sheet-icon-btn:not(.back), .discover-sheet-close, .detail-sheet-close, [class*="sheet-close"]');
        if (closeBtn) closeBtn.click();
        else {
          var backdrop = document.querySelector('.shelf-sheet-backdrop, .discover-sheet-backdrop, .detail-sheet-backdrop');
          if (backdrop) backdrop.click();
        }
      }, 170);
    } else {
      sheet.style.transition = 'transform .2s cubic-bezier(.4,0,.2,1)';
      sheet.style.transform = '';
      setTimeout(function () {
        if (!sheet.isConnected) return;
        sheet.style.transition = '';
        sheet.style.animation = '';
        sheet.style.opacity = '';
      }, 220);
    }
  }
  document.addEventListener('pointerup', endDrag);
  document.addEventListener('pointercancel', endDrag);
})();

/* Load the saved chapter even when progress sync is offline or unsupported.
   The Vue reader waits for a progress-sync update before requesting chapter text;
   if getReadProgress fails, it stays blank until the user picks a chapter from the catalog. */
(function () {
  if (window.__novelaProgressFallback) return;
  window.__novelaProgressFallback = true;
  var originalFetch = window.fetch;
  if (typeof originalFetch !== 'function' || typeof Response !== 'function') return;

  function fallbackProgress(url) {
    var index = 0;
    var pos = 0;
    try {
      var u = new URL(url, location.href);
      var book = u.searchParams.get('url') || '';
      var sessionBook = sessionStorage.getItem('bookUrl') || '';
      if (!sessionBook || sessionBook === book) {
        index = parseInt(sessionStorage.getItem('chapterIndex') || '0', 10) || 0;
        pos = parseInt(sessionStorage.getItem('chapterPos') || '0', 10) || 0;
      } else {
        var recent = JSON.parse(localStorage.getItem('readingRecent') || 'null');
        if (recent && recent.bookUrl === book) {
          index = Number(recent.chapterIndex) || 0;
          pos = Number(recent.chapterPos) || 0;
        }
      }
    } catch (_) {}
    return new Response(JSON.stringify({
      isSuccess: true,
      data: {
        progress: {
          durChapterIndex: index,
          durChapterPos: pos,
          durChapterTime: Date.now()
        }
      }
    }), { status: 200, headers: { 'Content-Type': 'application/json' } });
  }

  window.fetch = function (input, init) {
    var url = '';
    try {
      url = typeof input === 'string' ? input : (input && input.url) || String(input || '');
    } catch (_) {}
    var result = originalFetch.apply(this, arguments);
    if (url.indexOf('getReadProgress') === -1) return result;
    return result.then(function (response) {
      if (!response || !response.ok) return fallbackProgress(url);
      return response.clone().json().then(function (data) {
        var payload = data && data.isSuccess ? data.data : null;
        var progress = payload && payload.progress;
        if (progress && progress.durChapterIndex !== undefined && progress.durChapterIndex !== null) {
          return response;
        }
        return fallbackProgress(url);
      }).catch(function () {
        return fallbackProgress(url);
      });
    }, function () {
      return fallbackProgress(url);
    });
  };
})();
