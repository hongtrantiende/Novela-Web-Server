import { g as guard, t as tt } from "./index-BXNDThpy.js";
import { a as loadSources, c as coverUrl, d as getBookInfo, e as addExploreBook, f as getChapterList, g as loadBooks, o as saveProgressSession } from "./discovery-6xBu_wlg.js";
import { d as defineComponent, m as onMounted, _ as onBeforeUnmount, r as ref, e as createVNode, C as toast, q as useRoute, af as useRouter } from "./vendor-BCnaHJBO.js";

const h = createVNode;

function icon(path, cls) {
  return h("svg", { class: cls || "", viewBox: "0 0 24 24", "aria-hidden": "true" }, [
    h("path", { d: path })
  ]);
}

const P = {
  back: "M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z",
  edit: "M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34a.9959.9959 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z",
  share: "M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92 1.61 0 2.92-1.31 2.92-2.92s-1.31-2.92-2.92-2.92z",
  more: "M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z",
  bookmark: "M17 3H7c-1.1 0-2 .9-2 2v16l7-3 7 3V5c0-1.1-.9-2-2-2z",
  bookmarkAdd: "M17 3H7c-1.1 0-2 .9-2 2v16l7-3 7 3V5c0-1.1-.9-2-2-2zm-2 8h-2v2h-2v-2H9V9h2V7h2v2h2v2z",
  chapters: "M4 10.5c-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5 1.5-.67 1.5-1.5-.67-1.5-1.5-1.5zm0-6c-.83 0-1.5.67-1.5 1.5S3.17 7.5 4 7.5 5.5 6.83 5.5 6 4.83 4.5 4 4.5zm0 12c-.83 0-1.5.68-1.5 1.5s.68 1.5 1.5 1.5 1.5-.68 1.5-1.5-.67-1.5-1.5-1.5zM7 19h14v-2H7v2zm0-6h14v-2H7v2zm0-8v2h14V5H7z",
  swap: "M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0l4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z",
  stats: "M23 8c0 1.1-.9 2-2 2-.18 0-.35-.02-.51-.07l-3.56 3.55c.05.16.07.34.07.52 0 1.1-.9 2-2 2s-2-.9-2-2c0-.18.02-.36.07-.52l-2.55-2.55c-.16.05-.34.07-.52.07s-.36-.02-.52-.07l-4.55 4.56c.05.16.07.33.07.51 0 1.1-.9 2-2 2s-2-.9-2-2 .9-2 2-2c.18 0 .35.02.51.07l4.56-4.55C8.02 9.36 8 9.18 8 9c0-1.1.9-2 2-2s2 .9 2 2c0 .18-.02.36-.07.52l2.55 2.55c.16-.05.34-.07.52-.07s.36.02.52.07l3.55-3.56C19.02 8.35 19 8.18 19 8c0-1.1.9-2 2-2s2 .9 2 2z",
  settings: "M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58c.18-.14.23-.41.12-.61l-1.92-3.32c-.12-.22-.37-.29-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54c-.04-.24-.24-.41-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58c-.18.14-.23.41-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z",
  refresh: "M17.65 6.35C16.2 4.9 14.21 4 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 8 8c3.73 0 6.84-2.55 7.73-6h-2.08c-.82 2.33-3.04 4-5.65 4-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z",
  filter: "M10 18h4v-2h-4v2zM3 6v2h18V6H3zm3 7h12v-2H6v2z",
  pin: "M16 9V4h1c.55 0 1-.45 1-1s-.45-1-1-1H7c-.55 0-1 .45-1 1s.45 1 1 1h1v5c0 1.66-1.34 3-3 3v2h5.97v7l1 1 1-1v-7H19v-2c-1.66 0-3-1.34-3-3z",
  check: "M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z",
  search: "M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z",
  book: "M21 5c-1.11-.35-2.33-.5-3.5-.5-1.95 0-4.05.4-5.5 1.5-1.45-1.1-3.55-1.5-5.5-1.5S2.45 4.9 1 6v14.65c0 .25.25.5.5.5.1 0 .15-.05.25-.05C3.1 20.45 5.05 20 6.5 20c1.95 0 4.05.4 5.5 1.5 1.35-.85 3.8-1.5 5.5-1.5 1.65 0 3.35.3 4.75 1.05.1.05.15.05.25.05.25 0 .5-.25.5-.5V6c-.6-.45-1.25-.75-2-1zm0 13.5c-1.1-.35-2.3-.5-3.5-.5-1.7 0-4.15.65-5.5 1.5V8c1.35-.85 3.8-1.5 5.5-1.5 1.2 0 2.4.15 3.5.5v11.5z"
};

const DetailBook = defineComponent({
  __name: "DiscoveryBook",
  setup() {
    const route = useRoute();
    const router = useRouter();
    const book = ref(null);
    const loading = ref(true);
    const error = ref("");
    const chapters = ref([]);
    const chaptersLoading = ref(false);
    const chapterQuery = ref("");
    const sheet = ref("");
    const menuOpen = ref(false);
    const adding = ref(false);
    const coverFailed = ref(false);
    const activeId = ref(String(route.params.id || ""));
    const sourceResults = ref([]);
    const sourceLoading = ref(false);
    const sourceLoaded = ref(false);
    const sourceQuery = ref("");
    const sourceError = ref("");
    const sourceProgress = ref({ done: 0, total: 0 });
    const sourceMenu = ref("");
    const sourceCardMenu = ref("");
    const sourceSettings = ref({ checkAuthor: false, loadInfo: false, loadToc: false, loadWordCount: false });
    let sourceFilterInput = null;
    let sourceGen = 0;
    let removeRouteHook = null;
    let alive = true;

    const bookId = () => activeId.value;

    async function load() {
      loading.value = true;
      error.value = "";
      coverFailed.value = false;
      try {
        const data = await getBookInfo(bookId());
        if (!alive) return;
        book.value = data;
        document.title = (data.name || "") + " - " + tt("Khám phá");
        loadChapters();
      } catch (err) {
        if (!alive) return;
        error.value = err instanceof Error && err.name !== "AxiosError" ? err.message : tt("Không tải được truyện");
      } finally {
        if (alive) loading.value = false;
      }
    }

    async function loadChapters() {
      if (!book.value) return;
      chaptersLoading.value = true;
      try {
        const list = await getChapterList(bookId());
        if (!alive) return;
        chapters.value = Array.isArray(list) ? list : [];
      } catch (err) {
        if (alive) chapters.value = [];
      } finally {
        if (alive) chaptersLoading.value = false;
      }
    }

    function normalizeText(value) {
      return String(value || "").toLocaleLowerCase().replace(/\s+/g, "");
    }

    function loadSourceSettings() {
      try {
        const parsed = JSON.parse(localStorage.getItem("legadoChangeSourceSettings") || "null");
        if (parsed && typeof parsed === "object") {
          sourceSettings.value = { ...sourceSettings.value, ...parsed };
        }
      } catch (err) {
        sourceSettings.value = { checkAuthor: false, loadInfo: false, loadToc: false, loadWordCount: false };
      }
    }

    function saveSourceSettings() {
      try {
        localStorage.setItem("legadoChangeSourceSettings", JSON.stringify(sourceSettings.value));
      } catch (err) {}
    }

    function toggleSourceSetting(key) {
      sourceSettings.value = { ...sourceSettings.value, [key]: !sourceSettings.value[key] };
      saveSourceSettings();
    }

    function matchesBookName(candidate, current) {
      const target = normalizeText(current.name);
      const found = normalizeText(candidate && candidate.name);
      if (!target || !found) return false;
      return found === target || found.includes(target) || target.includes(found);
    }

    function sortSourceRows(rows) {
      const current = rows.filter(row => row.isCurrent);
      const rest = rows.filter(row => !row.isCurrent).sort((a, b) => Number(Boolean(b.pinned)) - Number(Boolean(a.pinned)));
      return [...current, ...rest];
    }

    async function searchChangeSources(force) {
      const current = book.value;
      if (!current) return;
      if (sourceLoading.value && !force) return;
      const gen = ++sourceGen;
      sourceLoading.value = true;
      sourceError.value = "";
      sourceQuery.value = "";
      sourceMenu.value = "";
      sourceCardMenu.value = "";
      const currentCard = {
        key: "current|" + (current.bookUrl || ""),
        id: current.id || "",
        sourceId: "",
        sourceName: current.sourceName || "",
        name: current.name || "",
        author: current.author || "",
        latestChapterTitle: current.latestChapterTitle || "",
        wordCount: current.wordCount || "",
        bookUrl: current.bookUrl || "",
        isCurrent: true,
        pinned: true
      };
      sourceResults.value = current.sourceName ? [currentCard] : [];
      const authorNorm = normalizeText(current.author);
      const seen = new Set();
      let sources = [];
      try {
        sources = await loadSources();
      } catch (err) {
        if (alive && gen === sourceGen) {
          sourceError.value = err instanceof Error && err.name !== "AxiosError" ? err.message : tt("Không tải được nguồn sách");
          sourceLoading.value = false;
          sourceLoaded.value = true;
        }
        return;
      }
      if (!alive || gen !== sourceGen) return;
      sources = (Array.isArray(sources) ? sources : []).filter(item => {
        if (!item || !item.id || item.canSearch === false) return false;
        return String(item.name || "") !== String(current.sourceName || "");
      });
      sourceProgress.value = { done: 0, total: sources.length };
      if (!sources.length) {
        sourceLoading.value = false;
        sourceLoaded.value = true;
        return;
      }
      const record = (source, list) => {
        if (!alive || gen !== sourceGen) return;
        const next = sourceResults.value.slice();
        let changed = false;
        (Array.isArray(list) ? list : []).forEach(candidate => {
          if (!candidate || !matchesBookName(candidate, current)) return;
          const author = String(candidate.author || "");
          if (sourceSettings.value.checkAuthor && authorNorm && normalizeText(author) && normalizeText(author) !== authorNorm) return;
          const sourceName = String(candidate.sourceName || source.name || "");
          if (!sourceName || sourceName === String(current.sourceName || "")) return;
          if (candidate.bookUrl && candidate.bookUrl === current.bookUrl) return;
          const key = sourceName + "|" + String(candidate.bookUrl || candidate.id || "");
          if (seen.has(key)) return;
          seen.add(key);
          next.push({
            key,
            id: candidate.id || "",
            sourceId: source.id,
            sourceName,
            name: candidate.name || "",
            author,
            latestChapterTitle: candidate.latestChapterTitle || "",
            wordCount: candidate.wordCount || "",
            bookUrl: candidate.bookUrl || "",
            isCurrent: false,
            pinned: false
          });
          changed = true;
        });
        if (changed) sourceResults.value = sortSourceRows(next);
      };
      let cursor = 0;
      const worker = async () => {
        while (cursor < sources.length) {
          const source = sources[cursor++];
          try {
            const data = await loadBooks({ sourceId: source.id, query: current.name || "", page: 1, limit: 30 });
            if (alive && gen === sourceGen) record(source, data && data.books);
          } catch (err) {}
          if (alive && gen === sourceGen) {
            const done = Math.min(sources.length, sourceProgress.value.done + 1);
            sourceProgress.value = { done, total: sources.length };
          }
        }
      };
      await Promise.all(Array.from({ length: Math.min(4, sources.length) }, worker));
      if (alive && gen === sourceGen) {
        sourceLoading.value = false;
        sourceLoaded.value = true;
      }
    }

    function filteredSourceResults() {
      const keyword = sourceQuery.value.trim().toLocaleLowerCase();
      const authorNorm = normalizeText(book.value && book.value.author);
      const checkAuthor = sourceSettings.value.checkAuthor;
      return sourceResults.value.filter(item => {
        if (!item.isCurrent && checkAuthor && authorNorm && normalizeText(item.author) && normalizeText(item.author) !== authorNorm) return false;
        if (!keyword) return true;
        return String(item.sourceName || "").toLocaleLowerCase().includes(keyword) ||
          String(item.latestChapterTitle || "").toLocaleLowerCase().includes(keyword);
      });
    }

    function toggleSourcePin(item) {
      if (item.isCurrent) return;
      sourceCardMenu.value = "";
      const next = sourceResults.value.map(row => row.key === item.key ? { ...row, pinned: !row.pinned } : row);
      sourceResults.value = sortSourceRows(next);
    }

    function moveSourceTo(item, where) {
      if (item.isCurrent) return;
      const current = sourceResults.value.filter(row => row.isCurrent);
      const rest = sourceResults.value.filter(row => !row.isCurrent && row.key !== item.key);
      const target = sourceResults.value.find(row => row.key === item.key);
      if (!target) return;
      if (where === "top") rest.unshift({ ...target, pinned: true });
      else rest.push({ ...target, pinned: false });
      sourceResults.value = [...current, ...rest];
    }

    function removeSourceResult(item) {
      if (item.isCurrent) return;
      sourceResults.value = sourceResults.value.filter(row => row.key !== item.key);
    }

    function selectSource(item) {
      if (!item || item.isCurrent) return;
      if (!item.id) {
        toast.warning(tt("Không tìm thấy nguồn này"));
        return;
      }
      closeSheet();
      router.push({ name: "discoveryBook", params: { id: item.id } });
    }

    async function addToShelf() {
      if (!book.value || adding.value) return;
      adding.value = true;
      try {
        const result = await addExploreBook(book.value.id);
        if (!alive) return;
        book.value = { ...book.value, reader: result && result.reader ? result.reader : book.value.reader };
        toast.success(result && result.added ? tt("Đã thêm vào giá sách trên điện thoại") : tt("Truyện đã có trong giá sách"));
      } catch (err) {
        if (alive) toast.warning(err instanceof Error && err.name !== "AxiosError" ? err.message : tt("Chưa thêm được truyện. Hãy thử lại."));
      } finally {
        if (alive) adding.value = false;
      }
    }

    function readBook() {
      const current = book.value;
      if (!current) return;
      const reader = current.reader;
      const index = reader && reader.durChapterIndex != null ? Number(reader.durChapterIndex) : NaN;
      if (Number.isFinite(index) && index >= 0) {
        router.push({ name: "discoveryReader", params: { id: current.id }, query: { chapter: String(index) } });
      } else {
        router.push({ name: "discoveryReader", params: { id: current.id } });
      }
    }

    function openChapter(index) {
      const current = book.value;
      if (!current) return;
      sheet.value = "";
      router.push({ name: "discoveryReader", params: { id: current.id }, query: { chapter: String(index) } });
    }

    function goBack() {
      if (window.history.length > 1) router.back();
      else router.push("/discovery");
    }

    function openSources() {
      router.push("/discovery");
    }

    function openChangeSources() {
      sheet.value = "sources";
      menuOpen.value = false;
      if (!sourceLoaded.value && !sourceLoading.value) searchChangeSources(false);
    }

    function openShelf() {
      router.push("/");
    }

    async function shareBook() {
      const current = book.value;
      if (!current) return;
      const url = window.location.href;
      try {
        if (navigator.share) {
          await navigator.share({ title: current.name || "", url });
        } else if (navigator.clipboard) {
          await navigator.clipboard.writeText(url);
          toast.success(tt("Đã sao chép liên kết"));
        }
      } catch (err) {
        if (err && err.name !== "AbortError") toast.info(tt("Không chia sẻ được liên kết"));
      }
    }

    function editBook() {
      toast.info(tt("Tính năng chỉnh sửa có trên ứng dụng APK"));
    }

    function closeSheet() {
      sourceGen++;
      sheet.value = "";
      sourceMenu.value = "";
      sourceCardMenu.value = "";
    }

    function totalChapters() {
      const data = book.value || {};
      return Number(chapters.value.length || data.totalChapterNum || 0);
    }

    function currentChapterTitle() {
      const reader = book.value && book.value.reader;
      if (reader && reader.durChapterTitle) return reader.durChapterTitle;
      const first = chapters.value[0];
      return first && first.title ? first.title : "";
    }

    function latestChapterTitle() {
      const data = book.value || {};
      if (data.latestChapterTitle) return data.latestChapterTitle;
      const last = chapters.value[chapters.value.length - 1];
      return last && last.title ? last.title : "";
    }

    function readingStatus() {
      const reader = book.value && book.value.reader;
      if (!reader) return tt("Chưa đọc");
      const idx = Number(reader.durChapterIndex || 0);
      const pos = Number(reader.durChapterPos || 0);
      if (idx === 0 && pos === 0) return tt("Chưa đọc");
      return tt("Đọc đến chương") + " " + (idx + 1);
    }

    function tagList() {
      const data = book.value || {};
      const result = [];
      const push = value => {
        const text = String(value || "").trim();
        if (text && !result.includes(text)) result.push(text);
      };
      const total = totalChapters();
      if (data.wordCount) push(data.wordCount);
      else if (total > 0) push(total + " " + tt("chương"));
      String(data.kind || "").split(/[,;/\uFF0C\uFF1B]+/).forEach(part => push(part));
      return result;
    }

    function filteredChapters() {
      const keyword = chapterQuery.value.trim().toLocaleLowerCase();
      if (!keyword) return chapters.value;
      return chapters.value.filter(item => String(item.title || "").toLocaleLowerCase().includes(keyword));
    }

    function topButton(path, label, onClick, extra) {
      return h("button", {
        type: "button",
        class: "detail-top-btn " + (extra || ""),
        "aria-label": label,
        title: label,
        onClick: event => {
          event.stopPropagation();
          onClick(event);
        }
      }, [icon(path)]);
    }

    function actionCard(path, label, onClick) {
      return h("button", { type: "button", class: "detail-action-card", onClick }, [
        h("span", { class: "detail-action-icon" }, [icon(path)]),
        h("span", { class: "detail-action-label" }, label)
      ]);
    }

    function renderMenu() {
      if (!menuOpen.value) return false;
      return h("div", { class: "detail-menu", onClick: event => event.stopPropagation() }, [
        h("button", {
          type: "button",
          class: "detail-menu-item",
          onClick: () => {
            menuOpen.value = false;
            load();
          }
        }, tt("Tải lại")),
        h("button", {
          type: "button",
          class: "detail-menu-item",
          onClick: () => {
            menuOpen.value = false;
            openSources();
          }
        }, tt("Danh sách Khám phá")),
        h("button", {
          type: "button",
          class: "detail-menu-item",
          onClick: () => {
            menuOpen.value = false;
            openShelf();
          }
        }, tt("Giá sách"))
      ]);
    }

    function renderChaptersSheet() {
      const list = filteredChapters();
      const currentIndex = book.value && book.value.reader ? Number(book.value.reader.durChapterIndex || -1) : -1;
      return [
        h("div", { class: "detail-sheet-head" }, [
          h("h2", null, tt("Danh sách chương")),
          h("span", { class: "muted" }, list.length + " " + tt("chương"))
        ]),
        h("label", { class: "discover-sheet-search" }, [
          icon(P.search),
          h("input", {
            type: "search",
            class: "discover-sheet-input",
            value: chapterQuery.value,
            placeholder: tt("Tìm chương"),
            onInput: event => { chapterQuery.value = event.target.value; }
          })
        ]),
        chaptersLoading.value && !chapters.value.length
          ? h("p", { class: "muted discover-sheet-empty" }, tt("Đang tải mục lục..."))
          : list.length
            ? h("div", { class: "detail-chapter-list" }, list.map(item => h("button", {
                key: item.id,
                type: "button",
                class: "detail-chapter-item" + (Number(item.id) === currentIndex ? " active" : ""),
                onClick: () => openChapter(Number(item.id))
              }, [
                h("span", { class: "detail-chapter-name" }, item.title || "")
              ])))
            : h("p", { class: "muted discover-sheet-empty" }, tt("Không tìm thấy chương"))
      ];
    }

    function formatReadDuration(ms) {
      const total = Math.max(0, Math.floor(Number(ms) || 0));
      const days = Math.floor(total / 86400000);
      const hours = Math.floor((total % 86400000) / 3600000);
      const minutes = Math.floor((total % 3600000) / 60000);
      const seconds = Math.floor((total % 60000) / 1000);
      const parts = [];
      if (days > 0) parts.push(days + " " + tt("ngày"));
      if (hours > 0) parts.push(hours + " " + tt("giờ"));
      if (minutes > 0) parts.push(minutes + " " + tt("phút"));
      if (seconds > 0) parts.push(seconds + " " + tt("giây"));
      return parts.length ? parts.join(" ") : "0 " + tt("giây");
    }

    function readStatsKeys() {
      const current = book.value || {};
      const keys = [];
      if (activeId.value) keys.push("discovery:" + activeId.value);
      if (current.bookUrl) keys.push("shelf:" + current.bookUrl);
      return keys;
    }

    function loadReadStats() {
      let totalMs = 0;
      const dayMap = {};
      readStatsKeys().forEach(key => {
        try {
          const raw = JSON.parse(localStorage.getItem("legado.readStats.v1:" + key) || "null");
          if (!raw || typeof raw !== "object") return;
          totalMs += Number(raw.totalMs || 0);
          const days = raw.days && typeof raw.days === "object" ? raw.days : {};
          Object.keys(days).forEach(day => {
            const sessions = Array.isArray(days[day]) ? days[day] : [];
            if (!dayMap[day]) dayMap[day] = [];
            sessions.forEach(session => {
              if (session && Number(session.ms || 0) > 0) dayMap[day].push(session);
            });
          });
        } catch (err) {}
      });
      const days = Object.keys(dayMap).sort((a, b) => b.localeCompare(a)).map(day => {
        const parts = String(day).split("-");
        const label = parts.length === 3 ? parts[2] + "/" + parts[1] + "/" + parts[0] : day;
        return {
          day,
          label,
          sessions: dayMap[day].slice().sort((a, b) => Number(b.end || 0) - Number(a.end || 0))
        };
      }).filter(item => item.sessions.length);
      return { totalMs, days };
    }

    function formatClock(ms) {
      try {
        const date = new Date(Number(ms) || 0);
        const hh = String(date.getHours()).padStart(2, "0");
        const mm = String(date.getMinutes()).padStart(2, "0");
        return hh + ":" + mm;
      } catch (err) {
        return "";
      }
    }

    function renderStatsSheet() {
      const stats = loadReadStats();
      return [
        h("div", { class: "detail-sheet-head detail-sheet-head-center" }, [h("h2", null, tt("Thống kê đọc"))]),
        h("div", { class: "detail-stats-card" }, [
          h("span", { class: "detail-stats-icon", "aria-hidden": "true" }, [icon(P.stats)]),
          h("div", { class: "detail-stats-text" }, [
            h("span", { class: "detail-stats-label" }, tt("Tổng thời gian đọc")),
            h("strong", { class: "detail-stats-value" }, formatReadDuration(stats.totalMs))
          ])
        ]),
        stats.days.length
          ? h("div", { class: "detail-stats-timeline" }, stats.days.map(day => h("section", { key: day.day, class: "detail-stats-day" }, [
              h("h3", { class: "detail-stats-day-title" }, day.label),
              ...day.sessions.map((session, index) => h("div", { key: day.day + "-" + index, class: "detail-stats-session" }, [
                h("span", { class: "detail-stats-dot", "aria-hidden": "true" }),
                h("div", { class: "detail-stats-session-text" }, [
                  h("strong", null, formatClock(session.end)),
                  h("span", null, formatReadDuration(session.ms))
                ])
              ]))
            ])))
          : h("div", { class: "detail-stats-empty" }, [
              h("div", { class: "detail-stats-face", "aria-hidden": "true" }, "(\u2022\u203f\u2022)\u0648"),
              h("p", null, tt("Trống"))
            ])
      ];
    }

    function sheetToolButton(path, label, onClick) {
      return h("button", {
        type: "button",
        class: "detail-source-tool",
        "aria-label": label,
        title: label,
        onClick: event => {
          event.stopPropagation();
          onClick(event);
        }
      }, [icon(path)]);
    }

    function sourceMenuRow(label, active, onClick, extra) {
      return h("button", {
        type: "button",
        class: "detail-source-menu-item" + (extra ? " " + extra : ""),
        role: "menuitemcheckbox",
        "aria-checked": active ? "true" : "false",
        onClick: event => {
          event.stopPropagation();
          onClick(event);
        }
      }, [
        h("span", { class: "detail-source-menu-check" + (active ? " active" : "") }, [active ? icon(P.check) : false]),
        h("span", null, label)
      ]);
    }

    function renderSourceSettingsRows() {
      return [
        sourceMenuRow(tt("Kiểm tra tác giả"), sourceSettings.value.checkAuthor, () => toggleSourceSetting("checkAuthor")),
        sourceMenuRow(tt("Tải thông tin chi tiết"), sourceSettings.value.loadInfo, () => toggleSourceSetting("loadInfo")),
        sourceMenuRow(tt("Tải mục lục"), sourceSettings.value.loadToc, () => toggleSourceSetting("loadToc")),
        sourceMenuRow(tt("Hiển thị thêm thông tin"), sourceSettings.value.loadWordCount, () => toggleSourceSetting("loadWordCount"))
      ];
    }

    function renderSourceCard(item) {
      const pinned = item.pinned || item.isCurrent;
      const menuKey = item.key;
      return h("div", {
        key: item.key,
        class: "detail-source-card" + (item.isCurrent ? " current" : "") + (pinned && !item.isCurrent ? " pinned" : ""),
        role: "button",
        tabindex: 0,
        onClick: () => selectSource(item),
        onKeydown: event => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            selectSource(item);
          }
        }
      }, [
        h("button", {
          type: "button",
          class: "detail-source-pin" + (pinned ? " active" : ""),
          "aria-label": tt("Ghim nguồn"),
          title: tt("Ghim nguồn"),
          onClick: event => {
            event.stopPropagation();
            toggleSourcePin(item);
          }
        }, [icon(P.pin)]),
        h("div", { class: "detail-source-info" }, [
          h("strong", { class: "detail-source-name" }, item.sourceName || tt("Không rõ nguồn")),
          h("span", { class: "detail-source-author" }, item.author || ""),
          h("span", { class: "detail-source-latest" }, item.latestChapterTitle || tt("Chưa có chương mới")),
          sourceSettings.value.loadWordCount && item.wordCount ? h("span", { class: "detail-source-extra" }, item.wordCount) : false
        ]),
        h("div", { class: "detail-source-card-actions" }, [
          h("button", {
            type: "button",
            class: "detail-source-more",
            "aria-label": tt("Tùy chọn nguồn"),
            title: tt("Tùy chọn nguồn"),
            onClick: event => {
              event.stopPropagation();
              sourceMenu.value = "";
              sourceCardMenu.value = sourceCardMenu.value === menuKey ? "" : menuKey;
            }
          }, [icon(P.more)]),
          sourceCardMenu.value === menuKey
            ? h("div", { class: "detail-source-card-menu", role: "menu", onClick: event => event.stopPropagation() }, [
                sourceMenuRow(tt("Lên đầu"), false, () => { sourceCardMenu.value = ""; moveSourceTo(item, "top"); }),
                sourceMenuRow(tt("Xuống cuối"), false, () => { sourceCardMenu.value = ""; moveSourceTo(item, "bottom"); }),
                sourceMenuRow(tt("Sửa"), false, () => { sourceCardMenu.value = ""; toast.info(tt("Chỉnh sửa nguồn có trên ứng dụng APK")); }),
                sourceMenuRow(tt("Vô hiệu hóa"), false, () => { sourceCardMenu.value = ""; removeSourceResult(item); }),
                sourceMenuRow(tt("Xóa"), false, () => { sourceCardMenu.value = ""; removeSourceResult(item); }, "danger")
              ])
            : false
        ])
      ]);
    }

    function renderSourcesSheet() {
      const list = filteredSourceResults();
      const progress = sourceProgress.value;
      const percent = progress.total ? Math.round((progress.done / progress.total) * 100) : 0;
      return [
        h("div", { class: "detail-source-toolbar-wrap", onClick: event => event.stopPropagation() }, [
          h("div", { class: "detail-source-toolbar" }, [
            h("div", { class: "detail-source-tools" }, [
              sheetToolButton(P.more, tt("Tùy chọn"), () => {
                sourceCardMenu.value = "";
                sourceMenu.value = sourceMenu.value === "more" ? "" : "more";
              }),
              sheetToolButton(P.settings, tt("Cài đặt"), () => {
                sourceCardMenu.value = "";
                sourceMenu.value = sourceMenu.value === "settings" ? "" : "settings";
              })
            ]),
            h("h2", { class: "detail-sheet-title" }, tt("Đổi nguồn")),
            h("div", { class: "detail-source-tools end" }, [
              sheetToolButton(P.refresh, tt("Tải lại"), () => {
                sourceMenu.value = "";
                sourceGen++;
                searchChangeSources(true);
              }),
              sheetToolButton(P.filter, tt("Lọc"), () => {
                sourceMenu.value = "";
                if (sourceFilterInput) sourceFilterInput.focus();
              })
            ])
          ]),
          sourceMenu.value === "more"
            ? h("div", { class: "detail-source-popover", role: "menu" }, [
                ...renderSourceSettingsRows(),
                h("button", {
                  type: "button",
                  class: "detail-source-menu-item",
                  onClick: event => {
                    event.stopPropagation();
                    sourceMenu.value = "";
                    toast.info(tt("Quản lý nguồn sách có trên ứng dụng APK"));
                  }
                }, [h("span", { class: "detail-source-menu-check" }), h("span", null, tt("Quản lý nguồn sách"))])
              ])
            : false,
          sourceMenu.value === "settings"
            ? h("div", { class: "detail-source-popover setting", role: "menu" }, [
                h("p", { class: "detail-source-popover-title" }, tt("Tùy chọn đổi nguồn")),
                ...renderSourceSettingsRows()
              ])
            : false
        ]),
        h("input", {
          type: "search",
          class: "detail-source-filter",
          value: sourceQuery.value,
          placeholder: tt("Lọc"),
          "aria-label": tt("Lọc nguồn"),
          ref: el => { sourceFilterInput = el; },
          onInput: event => {
            sourceQuery.value = event.target.value;
            sourceCardMenu.value = "";
          }
        }),
        sourceError.value ? h("p", { class: "detail-source-error", role: "alert" }, sourceError.value) : false,
        sourceLoading.value
          ? h("div", { class: "detail-source-progress" }, [
              h("div", { class: "detail-source-progress-bar", "aria-hidden": "true" }, [h("span", { style: { width: percent + "%" } })]),
              h("p", { class: "muted" }, progress.done + " / " + progress.total)
            ])
          : false,
        list.length
          ? h("div", { class: "detail-source-list" }, list.map(renderSourceCard))
          : sourceLoading.value
            ? false
            : h("div", { class: "detail-source-empty" }, [
                h("div", { class: "detail-stats-face", "aria-hidden": "true" }, "(\u2022\u203f\u2022)\u0648"),
                h("p", null, tt("Không tìm thấy nguồn"))
              ])
      ];
    }

    function renderSheet() {
      if (!sheet.value) return false;
      const isChapters = sheet.value === "chapters";
      const isSources = sheet.value === "sources";
      const sheetLabel = isChapters ? tt("Danh sách chương") : isSources ? tt("Đổi nguồn") : tt("Thống kê đọc");
      return h("div", { class: "discover-sheet-backdrop", onClick: closeSheet }, [
        h("div", {
          class: "discover-sheet detail-sheet" + (isSources ? " detail-source-sheet" : ""),
          role: "dialog",
          "aria-modal": "true",
          "aria-label": sheetLabel,
          onClick: event => {
            event.stopPropagation();
            if (sourceMenu.value) sourceMenu.value = "";
            if (sourceCardMenu.value) sourceCardMenu.value = "";
          }
        }, [
          h("div", { class: "discover-sheet-handle", "aria-hidden": "true" }),
          isChapters ? renderChaptersSheet() : isSources ? renderSourcesSheet() : renderStatsSheet()
        ])
      ]);
    }

    function renderError() {
      return h("main", { class: "discovery-page detail-page" }, [
        h("div", { class: "empty-state detail-empty", role: "alert" }, [
          h("p", null, error.value),
          h("button", { type: "button", class: "primary", onClick: load }, tt("Thử lại")),
          h("button", { type: "button", onClick: openSources }, tt("Về Khám phá"))
        ])
      ]);
    }

    function renderLoading() {
      return h("main", { class: "discovery-page detail-page" }, [
        h("p", { class: "muted detail-status", role: "status" }, tt("Đang tải thông tin truyện..."))
      ]);
    }

    function renderBook() {
      const data = book.value;
      const cover = data.hasCover && !coverFailed.value ? coverUrl(data.id) : "";
      const tags = tagList();
      const total = totalChapters();
      const currentTitle = currentChapterTitle();
      const latest = latestChapterTitle();
      const reader = data.reader;
      const shelfLabel = reader ? tt("Đã có trong Giá sách") : (adding.value ? tt("Đang thêm...") : tt("Thêm vào Giá sách"));
      const heroStyle = cover ? { backgroundImage: `url("${cover}")` } : null;
      const coverNode = h("div", { class: "detail-cover-box" }, [
        cover
          ? h("img", {
              src: cover,
              alt: "",
              onError: () => { coverFailed.value = true; }
            })
          : h("span", { class: "detail-cover-empty", "aria-hidden": "true" }, [icon(P.book)])
      ]);
      return h("main", { class: "discovery-page detail-page", onClick: () => { if (menuOpen.value) menuOpen.value = false; } }, [
        h("section", { class: "detail-hero" }, [
          h("div", { class: "detail-hero-bg" + (cover ? "" : " empty"), style: heroStyle || undefined, "aria-hidden": "true" }),
          h("div", { class: "detail-hero-scrim", "aria-hidden": "true" }),
          h("header", { class: "detail-topbar" }, [
            topButton(P.back, tt("Quay lại"), goBack, "detail-top-back"),
            h("div", { class: "detail-top-actions" }, [
              topButton(P.edit, tt("Chỉnh sửa"), editBook),
              topButton(P.share, tt("Chia sẻ"), shareBook),
              topButton(P.more, tt("Tùy chọn"), () => { menuOpen.value = !menuOpen.value; })
            ]),
            renderMenu()
          ]),
          h("div", { class: "detail-hero-body" }, [
            coverNode,
            h("div", { class: "detail-hero-info" }, [
              h("h1", null, data.name || tt("Không rõ tên truyện")),
              h("p", { class: "detail-author" }, data.author || tt("Chưa rõ tác giả")),
              data.sourceName ? h("p", { class: "detail-source" }, data.sourceName) : false
            ])
          ])
        ]),
        tags.length
          ? h("div", { class: "detail-tags", "aria-label": tt("Thể loại") }, tags.map(tag => h("span", { key: tag, class: "detail-tag" }, tag)))
          : false,
        h("div", { class: "detail-action-grid" }, [
          actionCard(reader ? P.bookmark : P.bookmarkAdd, shelfLabel, () => { if (!reader) addToShelf(); else openShelf(); }),
          actionCard(P.chapters, tt("Chương"), () => {
            sheet.value = "chapters";
            if (!chapters.value.length && !chaptersLoading.value) loadChapters();
          }),
          actionCard(P.swap, tt("Đổi nguồn"), openChangeSources),
          actionCard(P.stats, tt("Thống kê đọc"), () => { sheet.value = "stats"; })
        ]),
        h("section", { class: "detail-progress" }, [
          currentTitle ? h("h2", null, tt("Chương") + ": " + currentTitle) : false,
          latest ? h("p", { class: "detail-latest" }, tt("Mới nhất") + ": " + latest) : false,
          h("p", { class: "detail-count" }, [
            h("strong", null, tt("Tổng") + " " + (total > 0 ? String(total) : "...") + " " + tt("chương")),
            h("span", { class: "detail-count-sep", "aria-hidden": "true" }, "|"),
            h("span", { class: "detail-count-status" }, readingStatus())
          ])
        ]),
        h("section", { class: "detail-intro" }, data.intro || tt("Nguồn chưa cung cấp giới thiệu.")),
        h("button", { type: "button", class: "detail-read-fab", onClick: readBook }, [
          icon(P.book, "detail-fab-icon"),
          h("span", null, tt("Đọc"))
        ]),
        renderSheet()
      ]);
    }

    onMounted(() => {
      if (guard()) {
        router.replace("/");
        return;
      }
      loadSourceSettings();
      removeRouteHook = router.afterEach(to => {
        if (!to || to.name !== "discoveryBook") return;
        const nextId = String(to.params && to.params.id || "");
        if (!nextId || nextId === activeId.value) return;
        activeId.value = nextId;
        sourceGen++;
        sheet.value = "";
        sourceMenu.value = "";
        sourceCardMenu.value = "";
        sourceResults.value = [];
        sourceQuery.value = "";
        sourceLoaded.value = false;
        sourceError.value = "";
        sourceLoading.value = false;
        menuOpen.value = false;
        chapters.value = [];
        chapterQuery.value = "";
        book.value = null;
        load();
      });
      load();
    });

    onBeforeUnmount(() => {
      alive = false;
      sourceGen++;
      if (typeof removeRouteHook === "function") removeRouteHook();
    });

    return () => {
      if (loading.value && !book.value) return renderLoading();
      if (error.value && !book.value) return renderError();
      if (!book.value) return renderLoading();
      return renderBook();
    };
  }
});

export default DetailBook;
