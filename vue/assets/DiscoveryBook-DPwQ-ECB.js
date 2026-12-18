import { g as guard, t as tt } from "./index-BXNDThpy.js";
import { c as coverUrl, d as getBookInfo, e as addExploreBook, f as getChapterList, o as saveProgressSession } from "./discovery-6xBu_wlg.js";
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
  chapters: "M3 13h2v-2H3v2zm0 4h2v-2H3v2zm0-8h2V7H3v2zm4 4h14v-2H7v2zm0 4h14v-2H7v2zM7 7v2h14V7H7z",
  swap: "M6.99 11L3 15l3.99 4v-3H14v-2H6.99v-3zM21 9l-3.99-4v3H10v2h7.01v3L21 9z",
  stats: "M3 17h4V9H3v8zm6 0h4V5h-4v12zm6 0h4v-6h-4v6zm4 2H3v2h16v-2z",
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
    let alive = true;

    const bookId = () => String(route.params.id || "");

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
      sheet.value = "";
    }

    function totalChapters() {
      const data = book.value || {};
      return Number(chapters.value.length || data.totalChapterNum || 0);
    }

    function currentChapterTitle() {
      const reader = book.value && book.value.reader;
      return reader && reader.durChapterTitle ? reader.durChapterTitle : "";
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
                h("span", { class: "detail-chapter-num" }, String(Number(item.id) + 1)),
                h("span", { class: "detail-chapter-name" }, item.title || "")
              ])))
            : h("p", { class: "muted discover-sheet-empty" }, tt("Không tìm thấy chương"))
      ];
    }

    function renderStatsSheet() {
      const total = totalChapters();
      const reader = book.value && book.value.reader;
      const index = reader ? Number(reader.durChapterIndex || 0) : 0;
      const percent = total > 0 && reader ? Math.min(100, Math.max(0, Math.round(((index + 1) / total) * 100))) : 0;
      const rows = [
        [tt("Tổng số chương"), total > 0 ? String(total) : tt("Chưa rõ")],
        [tt("Chương hiện tại"), currentChapterTitle() || "--"],
        [tt("Mới nhất"), (book.value && book.value.latestChapterTitle) || "--"],
        [tt("Trạng thái"), readingStatus()],
        [tt("Tiến độ đọc"), percent + "%"]
      ];
      return [
        h("div", { class: "detail-sheet-head" }, [h("h2", null, tt("Thống kê đọc"))]),
        h("div", { class: "detail-stats-list" }, rows.map(row => h("div", { class: "detail-stats-row" }, [
          h("span", { class: "muted" }, row[0]),
          h("strong", null, row[1])
        ])))
      ];
    }

    function renderSheet() {
      if (!sheet.value) return false;
      const isChapters = sheet.value === "chapters";
      return h("div", { class: "discover-sheet-backdrop", onClick: closeSheet }, [
        h("div", {
          class: "discover-sheet detail-sheet",
          role: "dialog",
          "aria-modal": "true",
          "aria-label": isChapters ? tt("Danh sách chương") : tt("Thống kê đọc"),
          onClick: event => event.stopPropagation()
        }, [
          h("div", { class: "discover-sheet-handle", "aria-hidden": "true" }),
          isChapters ? renderChaptersSheet() : renderStatsSheet()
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
      const latest = data.latestChapterTitle || "";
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
          actionCard(reader ? P.bookmark : P.bookmark, shelfLabel, () => { if (!reader) addToShelf(); else openShelf(); }),
          actionCard(P.chapters, tt("Chương"), () => {
            sheet.value = "chapters";
            if (!chapters.value.length && !chaptersLoading.value) loadChapters();
          }),
          actionCard(P.swap, tt("Đổi nguồn"), openSources),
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
      load();
    });

    onBeforeUnmount(() => {
      alive = false;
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
