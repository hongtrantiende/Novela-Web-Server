import{d as _e,_ as be,o as u,b as i,u as e,e as o,j as O,t as l,h as se,k as ne,g as v,n as ke,F as H,f as W,r as f,I as xe,c as V,x as J,y as Ce,s as Te,m as Be,A as ge,af as Ke,z as le}from"./vendor-BCnaHJBO.js";
import{t,_ as $e,l as Y,g as Ue}from"./index-BXNDThpy.js";
import{l as layoutRef}from"./ViewToggle.vue_vue_type_script_setup_true_lang-ZkCQ3GIc.js";
import{g as loadBooksApi,a as loadSourcesApi,b as loadCategoriesApi,c as coverUrl}from"./discovery-6xBu_wlg.js";

const icon = (paths, cls) => o("svg", { viewBox: "0 0 24 24", width: "24", height: "24", fill: "currentColor", "aria-hidden": "true", class: cls || null }, paths.map(d => o("path", { d })));
const IconSearch = () => icon(["M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"]);
const IconSwap = () => icon(["M7 7h10v3l4-4-4-4v3H5v6h2V7zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4z"]);
const IconMore = () => icon(["M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"]);
const IconTranslate = () => icon(["M12.87 15.07l-2.54-2.51.03-.03c1.74-1.94 2.98-4.17 3.71-6.53H17V4h-7V2H8v2H1v1.99h11.17C11.5 7.92 10.44 9.75 9 11.35 8.07 10.32 7.3 9.19 6.69 8h-2c.73 1.63 1.73 3.17 2.98 4.56l-5.09 5.02L4 19l5-5 3.11 3.11.76-2.04zM18.5 10h-2L12 22h2l1.12-3h4.75L21 22h2l-4.5-12zm-2.62 7l1.62-4.33L19.12 17h-3.24z"]);
const IconChevron = () => icon(["M9.29 6.71a1 1 0 0 0 0 1.41L13.17 12l-3.88 3.88a1 1 0 1 0 1.41 1.41l4.59-4.58a1 1 0 0 0 0-1.41L10.7 6.7a1 1 0 0 0-1.41.01z"], "discover-chevron");
const IconBack = () => icon(["M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"]);
const IconForward = () => icon(["M4 13h12.17l-5.59 5.59L12 20l8-8-8-8-1.41 1.41L16.17 11H4v2z"]);
const IconRefresh = () => icon(["M17.65 6.35C16.2 4.9 14.21 4 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08c-.82 2.33-3.04 4-5.65 4-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z"]);
const IconList = () => icon(["M3 13h2v-2H3v2zm0 4h2v-2H3v2zm0-8h2V7H3v2zm4 4h14v-2H7v2zm0 4h14v-2H7v2zM7 7v2h14V7H7z"]);
const IconBook = () => icon(["M18 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM6 4h5v8l-2.5-1.5L6 12V4z"]);
const IconGrid = () => icon(["M3 3h8v8H3zm10 0h8v8h-8zM3 13h8v8H3zm10 0h8v8h-8z"]);

const Component = _e({
  __name: "BookDiscovery",
  setup() {
    const router = Ke();
    const sources = f([]);
    const loadingSources = f(true);
    const sourcesError = f("");
    const selectedGroup = f("");
    const searchOpen = f(false);
    const sourceQuery = f("");
    const menuOpen = f(false);
    const viewMode = f("sources");
    const selectedSourceId = f("");
    const categories = f([]);
    const selectedCategoryId = f("");
    const queryInput = f("");
    const activeQuery = f("");
    const books = f([]);
    const page = f(1);
    const hasMore = f(false);
    const loadingBooks = f(false);
    const booksError = f("");
    const loadingCategories = f(false);
    const translateOn = f(localStorage.getItem("legadoTranslateChineseVietnamese") !== "false");
    const currentLayout = V(() => layoutRef.value === "list" ? "list" : "grid");
    let alive = true;

    const selectedSource = V(() => sources.value.find(item => item.id === selectedSourceId.value));
    const groupOptions = V(() => {
      const seen = new Set();
      const result = [{ value: "", label: t("Tất cả") }];
      for (const source of sources.value) {
        const raw = String(source.group || "");
        for (const part of raw.split(/[,;/\uFF0C\uFF1B]+/)) {
          const value = part.trim();
          if (value && !seen.has(value)) {
            seen.add(value);
            result.push({ value, label: value });
          }
        }
      }
      return result;
    });
    const filteredSources = V(() => {
      const keyword = sourceQuery.value.trim().toLocaleLowerCase();
      return sources.value.filter(source => {
        if (selectedGroup.value) {
          const groups = String(source.group || "").split(/[,;/\uFF0C\uFF1B]+/).map(item => item.trim());
          if (!groups.includes(selectedGroup.value)) return false;
        }
        if (!keyword) return true;
        return `${source.name} ${source.group || ""}`.toLocaleLowerCase().includes(keyword);
      });
    });
    const groupLabel = V(() => selectedGroup.value || t("Tất cả"));
    const availableCategories = V(() => categories.value.filter(item => item.available && item.id));

    async function loadSources() {
      loadingSources.value = true;
      sourcesError.value = "";
      try {
        const list = await loadSourcesApi();
        if (!alive) return;
        sources.value = Array.isArray(list) ? list : [];
      } catch (error) {
        if (!alive) return;
        sourcesError.value = error instanceof Error && error.name !== "AxiosError" ? error.message : t("Không tải được Khám phá. Hãy thử lại.");
      } finally {
        if (alive) loadingSources.value = false;
      }
    }

    async function loadCategories() {
      if (!selectedSourceId.value) return;
      loadingCategories.value = true;
      booksError.value = "";
      books.value = [];
      page.value = 1;
      hasMore.value = false;
      try {
        const list = await loadCategoriesApi(selectedSourceId.value);
        if (!alive) return;
        categories.value = Array.isArray(list) ? list : [];
        const first = categories.value.find(item => item.available && item.id);
        selectedCategoryId.value = first ? first.id : "";
        if (first) await loadBooks(1);
      } catch (error) {
        if (!alive) return;
        booksError.value = error instanceof Error && error.name !== "AxiosError" ? error.message : t("Không tải được Khám phá. Hãy thử lại.");
      } finally {
        if (alive) loadingCategories.value = false;
      }
    }

    async function loadBooks(nextPage) {
      if (!selectedSourceId.value) return;
      const targetPage = nextPage || 1;
      loadingBooks.value = true;
      booksError.value = "";
      try {
        const result = await loadBooksApi({
          sourceId: selectedSourceId.value,
          categoryId: activeQuery.value ? undefined : selectedCategoryId.value || undefined,
          query: activeQuery.value || undefined,
          page: targetPage,
          limit: 30
        });
        if (!alive) return;
        books.value = result && Array.isArray(result.books) ? result.books : [];
        page.value = result && result.page ? result.page : targetPage;
        hasMore.value = Boolean(result && result.hasMore);
      } catch (error) {
        if (!alive) return;
        booksError.value = error instanceof Error && error.name !== "AxiosError" ? error.message : t("Không tải được Khám phá. Hãy thử lại.");
      } finally {
        if (alive) loadingBooks.value = false;
      }
    }

    function openSource(source) {
      selectedSourceId.value = source.id;
      viewMode.value = "content";
      queryInput.value = "";
      activeQuery.value = "";
      searchOpen.value = false;
      menuOpen.value = false;
      loadCategories();
    }

    function backToSources() {
      viewMode.value = "sources";
      searchOpen.value = false;
      menuOpen.value = false;
    }

    function toggleTranslate() {
      translateOn.value = !translateOn.value;
      try {
        localStorage.setItem("legadoTranslateChineseVietnamese", String(translateOn.value));
      } catch (error) {}
      location.reload();
    }

    function submitSearch() {
      if (viewMode.value !== "content") return;
      activeQuery.value = queryInput.value.trim();
      if (!activeQuery.value && !selectedCategoryId.value && availableCategories.value.length) {
        selectedCategoryId.value = availableCategories.value[0].id;
      }
      loadBooks(1);
    }

    function chooseCategory(event) {
      selectedCategoryId.value = event.target.value;
      activeQuery.value = "";
      queryInput.value = "";
      loadBooks(1);
    }

    function toggleLayout() {
      layoutRef.value = currentLayout.value === "grid" ? "list" : "grid";
    }

    function toggleSearch() {
      searchOpen.value = !searchOpen.value;
      if (!searchOpen.value) {
        menuOpen.value = false;
      }
    }

    function openBook(book) {
      router.push({ name: "discoveryBook", params: { id: book.id } });
    }

    const closeMenu = () => { menuOpen.value = false; };
    Be(() => {
      document.title = t("Khám phá");
      if (Ue()) {
        router.replace("/");
        return;
      }
      loadSources();
      document.addEventListener("click", closeMenu);
    });
    be(() => {
      alive = false;
      document.removeEventListener("click", closeMenu);
    });

    function actionButton(label, iconFn, active, handler, extraClass) {
      return o("button", {
        type: "button",
        class: le(["discover-icon-button", extraClass || "", active ? "active" : ""]),
        "aria-label": label,
        "aria-pressed": active ? "true" : null,
        title: label,
        onClick: event => {
          event.stopPropagation();
          handler(event);
        }
      }, [iconFn()]);
    }

    function textButton(label, iconFn, attrs) {
      return o("button", {
        type: "button",
        class: le(["discover-btn", attrs && attrs.class ? attrs.class : ""]),
        ...attrs,
        onClick: attrs && attrs.onClick
      }, [iconFn(), o("span", null, label)]);
    }

    function renderSearchBar() {
      const isContent = viewMode.value === "content";
      return o("div", { class: le(["discover-searchbar-wrap", searchOpen.value ? "open" : ""]) }, [
        o("form", {
          class: "discover-searchbar",
          onSubmit: event => {
            event.preventDefault();
            if (isContent) submitSearch();
          }
        }, [
          o("input", {
            type: "search",
            value: isContent ? queryInput.value : sourceQuery.value,
            placeholder: isContent ? t("Tên truyện hoặc tác giả…") : t("Tìm nguồn…"),
            onInput: event => {
              if (isContent) queryInput.value = event.target.value;
              else sourceQuery.value = event.target.value;
            }
          }),
          isContent ? o("button", { type: "submit", class: "primary discover-btn" }, [
            IconSearch(),
            o("span", null, t("Tìm truyện"))
          ]) : false
        ])
      ]);
    }

    function renderMenu() {
      return o("div", {
        class: le(["discover-menu", menuOpen.value ? "open" : ""]),
        role: "menu",
        onClick: event => event.stopPropagation()
      }, groupOptions.value.map(option => o("button", {
        key: option.value || "all",
        type: "button",
        role: "menuitem",
        class: le(["discover-menu-item", selectedGroup.value === option.value ? "active" : ""]),
        onClick: () => {
          selectedGroup.value = option.value;
          menuOpen.value = false;
        }
      }, option.label)));
    }

    function renderSourceList() {
      if (loadingSources.value) {
        return o("p", { class: "muted discover-status" }, t("Đang tải nguồn Khám phá…"));
      }
      if (sourcesError.value) {
        return o("div", { class: "empty-state", role: "alert" }, [
          o("p", null, sourcesError.value),
          textButton(t("Thử lại"), IconRefresh, { onClick: loadSources })
        ]);
      }
      if (!filteredSources.value.length) {
        return o("div", { class: "empty-state" }, [
          o("p", null, t("Không có nguồn Khám phá.")),
          textButton(t("Làm mới nguồn"), IconRefresh, { onClick: loadSources })
        ]);
      }
      return o("section", { class: "discover-source-list", "aria-label": t("Chọn nguồn truyện") },
        filteredSources.value.map(source => o("button", {
          key: source.id,
          type: "button",
          class: "discover-source-row",
          onClick: () => openSource(source)
        }, [
          o("span", { class: "discover-source-name" }, source.name),
          IconChevron()
        ]))
      );
    }

    function renderBookCard(book) {
      const link = Te("router-link");
      return J(link, {
        key: book.id,
        class: "discovery-book",
        to: { name: "discoveryBook", params: { id: book.id } },
        "aria-label": `${t("Xem")} ${book.name}`
      }, {
        default: Ce(() => [
          o("div", { class: "cover-placeholder" }, [
            book.hasCover ? o("img", {
              src: coverUrl(book.id),
              alt: "",
              loading: "lazy",
              onError: event => { event.target.style.visibility = "hidden"; }
            }) : o("span", { "aria-hidden": "true" }, "▤")
          ]),
          o("div", { class: "book-description" }, [
            o("h3", null, book.name),
            o("p", { class: "muted" }, book.author || t("Chưa rõ tác giả")),
            o("p", { class: "muted book-meta" }, [book.kind, book.wordCount].filter(Boolean).join(" · ")),
            book.intro ? o("p", { class: "book-intro" }, book.intro) : false,
            o("div", { class: "book-footer" }, [
              book.reader ? o("span", { class: "shelf-badge" }, t("Đã có trong giá sách")) :
                book.latestChapterTitle ? o("p", { class: "muted" }, `${t("Mới nhất")}: ${book.latestChapterTitle}`) : false
            ])
          ])
        ]),
        _: 1
      });
    }

    function renderContent() {
      const source = selectedSource.value;
      const top = o("div", { class: "discover-content-top" }, [
        o("label", { class: "category-dropdown" }, [
          o("span", { class: "category-title discover-label" }, [IconList(), o("span", null, t("Thể loại"))]),
          o("select", {
            value: selectedCategoryId.value,
            disabled: !availableCategories.value.length || loadingBooks.value,
            onChange: chooseCategory
          }, availableCategories.value.map(item => o("option", { key: item.id, value: item.id }, item.title)))
        ]),
        source && !source.canSearch ? o("span", { class: "muted" }, t("Nguồn chưa hỗ trợ tìm kiếm.")) : false
      ]);
      const list = loadingCategories.value
        ? o("p", { class: "muted discover-status" }, t("Đang tải danh mục…"))
        : loadingBooks.value
          ? o("p", { class: "muted discover-status" }, t("Đang tải truyện…"))
          : booksError.value
            ? o("div", { class: "empty-state", role: "alert" }, [
                o("p", null, booksError.value),
                textButton(t("Thử lại"), IconRefresh, { onClick: () => loadBooks(page.value) }),
                textButton(t("Tải lại danh mục"), IconList, { onClick: loadCategories })
              ])
            : books.value.length
              ? o("div", { class: "discovery-grid", "data-layout": currentLayout.value }, books.value.map(renderBookCard))
              : o("p", { class: "muted discover-status" }, activeQuery.value
                  ? t("Chưa tìm thấy truyện. Thử từ khóa khác.")
                  : t("Nguồn chưa có truyện trong danh mục này."));
      const pagination = books.value.length && !loadingBooks.value ? o("div", { class: "pagination", "aria-label": t("Phân trang") }, [
        textButton(t("Trang trước"), IconBack, { disabled: page.value <= 1, onClick: () => loadBooks(page.value - 1) }),
        o("span", null, `${t("Trang")} ${page.value}`),
        textButton(t("Trang sau"), IconForward, { disabled: !hasMore.value, onClick: () => loadBooks(page.value + 1) })
      ]) : false;
      return o("section", { class: "discover-content", "aria-label": t("Danh sách truyện") }, [
        o("div", { class: "results-heading" }, [
          o("h2", null, activeQuery.value ? `${t("Kết quả cho")} “${activeQuery.value}”` : t("Truyện trong nguồn")),
          activeQuery.value ? textButton(t("Xem danh mục"), IconBook, {
            onClick: () => {
              activeQuery.value = "";
              queryInput.value = "";
              loadBooks(1);
            }
          }) : false
        ]),
        top,
        list,
        pagination
      ]);
    }

    return () => o("main", { class: "discovery-page" }, [
      o("div", { class: "discover-topbar-wrap" }, [
        o("header", { class: "discovery-heading discover-topbar" }, [
          o("div", { class: "discover-title" }, [
            o("h1", null, t("Khám phá")),
            o("p", { class: "muted discover-subtitle" },
              viewMode.value === "content" && selectedSource.value ? selectedSource.value.name : groupLabel.value)
          ]),
          o("div", { class: "discover-actions" }, [
            actionButton(t("Tìm kiếm"), IconSearch, searchOpen.value, toggleSearch),
            actionButton(t("Dịch Trung → Việt"), IconTranslate, translateOn.value, toggleTranslate),
            actionButton(currentLayout.value === "grid" ? t("Hiển thị dạng danh sách") : t("Hiển thị dạng lưới"), currentLayout.value === "grid" ? IconList : IconGrid, false, toggleLayout, "discover-layout"),
            actionButton(viewMode.value === "sources" ? t("Nội dung nguồn") : t("Danh sách nguồn"), IconSwap, viewMode.value === "content", () => {
              if (viewMode.value === "sources") {
                if (selectedSource.value) {
                  viewMode.value = "content";
                  loadCategories();
                } else if (filteredSources.value.length) {
                  openSource(filteredSources.value[0]);
                }
              } else {
                backToSources();
              }
            }),
            actionButton(t("Tùy chọn nhóm"), IconMore, menuOpen.value, event => {
              event.stopPropagation();
              menuOpen.value = !menuOpen.value;
            }, "discover-more")
          ])
        ]),
        renderMenu()
      ]),
      renderSearchBar(),
      o("div", { class: "discover-view", key: viewMode.value }, [
        viewMode.value === "sources" ? renderSourceList() : renderContent()
      ])
    ]);
  }
});

export default Component;
