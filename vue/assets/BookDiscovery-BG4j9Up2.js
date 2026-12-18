import{d as _e,_ as be,o as u,b as i,u as e,e as o,j as O,t as l,h as se,k as ne,g as v,n as ke,F as H,f as W,r as f,I as xe,c as V,x as J,y as Ce,s as Te,m as Be,A as ge,af as Ke,z as le}from"./vendor-BCnaHJBO.js";
import{t,_ as $e,l as Y,g as Ue}from"./index-BXNDThpy.js";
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
const IconCheck = () => icon(["M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"]);
const IconFilter = () => icon(["M10 18h4v-2h-4v2zM3 6v2h18V6H3zm3 7h12v-2H6v2z"]);

function computeKindRows(items, maxSpan) {
  const rows = [];
  let currentRow = [];
  let currentSpan = 0;
  const fillTail = () => {
    if (!currentRow.length) return;
    const remain = maxSpan - currentSpan;
    if (remain <= 0) return;
    const allSame = currentRow.every(cell => cell.span === currentRow[0].span);
    if (allSame && currentRow.length > 1) {
      const addEach = Math.floor(remain / currentRow.length);
      let extra = remain % currentRow.length;
      for (const cell of currentRow) {
        cell.span += addEach + (extra > 0 ? 1 : 0);
        if (extra > 0) extra -= 1;
      }
    } else {
      currentRow[currentRow.length - 1].span += remain;
    }
    currentSpan += remain;
  };
  for (const item of items) {
    const style = item.style || {};
    const wrapBefore = Boolean(style.wrapBefore);
    const basis = typeof style.basisPercent === "number" ? style.basisPercent : -1;
    const flexGrow = Number(style.flexGrow) || 0;
    let span;
    if (wrapBefore || basis >= 1) span = maxSpan;
    else if (basis > 0) span = Math.min(maxSpan, Math.max(1, Math.round(maxSpan * basis)));
    else if (flexGrow > 0) span = 3;
    else span = 2;
    if ((wrapBefore && currentRow.length) || currentSpan + span > maxSpan) {
      fillTail();
      rows.push(currentRow);
      currentRow = [];
      currentSpan = 0;
    }
    currentRow.push({ item, span });
    currentSpan += span;
    if (currentSpan >= maxSpan) {
      rows.push(currentRow);
      currentRow = [];
      currentSpan = 0;
    }
  }
  if (currentRow.length) {
    fillTail();
    rows.push(currentRow);
  }
  return rows;
}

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
    const contentFromShow = f(false);
    const selectedSourceId = f("");
    const expandedSourceId = f("");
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
    const sheet = f("");
    const sheetQuery = f("");
    const translateOn = f(localStorage.getItem("legadoTranslateChineseVietnamese") !== "false");
    const exploreLayout = f(localStorage.getItem("legadoExploreLayout") === "list" ? "list" : "grid");
    const gridCount = f((() => {
      const saved = parseInt(localStorage.getItem("legadoExploreGridCount") || "3", 10);
      return Number.isFinite(saved) ? Math.min(10, Math.max(1, saved)) : 3;
    })());
    let alive = true;

    const selectedSource = V(() => sources.value.find(item => item.id === selectedSourceId.value));
    const selectedCategory = V(() => categories.value.find(item => item.id === selectedCategoryId.value));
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
    const filteredSheetSources = V(() => {
      const keyword = sheetQuery.value.trim().toLocaleLowerCase();
      if (!keyword) return sources.value;
      return sources.value.filter(source => `${source.name || ""} ${source.group || ""}`.toLocaleLowerCase().includes(keyword));
    });
    const groupLabel = V(() => selectedGroup.value || t("Tất cả"));
    const availableCategories = V(() => categories.value.filter(item => item.available && item.id));
    const filteredSheetCategories = V(() => {
      const keyword = sheetQuery.value.trim().toLocaleLowerCase();
      const list = categories.value.filter(item => item && item.id);
      if (!keyword) return list;
      return list.filter(item => {
        const title = String(item.title || "").toLocaleLowerCase();
        const type = String(item.type || "").toLocaleLowerCase();
        return title.includes(keyword) || type.includes(keyword);
      });
    });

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

    async function loadCategories(autoBooks) {
      if (!selectedSourceId.value) return;
      const loadFirst = autoBooks !== false;
      loadingCategories.value = true;
      booksError.value = "";
      books.value = [];
      categories.value = [];
      selectedCategoryId.value = "";
      page.value = 1;
      hasMore.value = false;
      let firstId = "";
      try {
        const list = await loadCategoriesApi(selectedSourceId.value);
        if (!alive) return;
        categories.value = Array.isArray(list) ? list : [];
        if (loadFirst) {
          const first = categories.value.find(item => item.available && item.id);
          selectedCategoryId.value = first ? first.id : "";
          firstId = selectedCategoryId.value;
        }
      } catch (error) {
        if (!alive) return;
        booksError.value = error instanceof Error && error.name !== "AxiosError" ? error.message : t("Không tải được Khám phá. Hãy thử lại.");
      } finally {
        if (alive) loadingCategories.value = false;
      }
      if (alive && firstId) await loadBooks(1);
    }

    async function loadBooks(targetPage) {
      if (!selectedSourceId.value) return;
      const nextPage = targetPage || 1;
      loadingBooks.value = true;
      booksError.value = "";
      try {
        const result = await loadBooksApi({
          sourceId: selectedSourceId.value,
          categoryId: activeQuery.value ? undefined : selectedCategoryId.value || undefined,
          query: activeQuery.value || undefined,
          page: nextPage,
          limit: 30
        });
        if (!alive) return;
        const list = result && Array.isArray(result.books) ? result.books : [];
        books.value = nextPage > 1 ? books.value.concat(list) : list;
        page.value = result && result.page ? result.page : nextPage;
        hasMore.value = Boolean(result && result.hasMore);
      } catch (error) {
        if (!alive) return;
        booksError.value = error instanceof Error && error.name !== "AxiosError" ? error.message : t("Không tải được Khám phá. Hãy thử lại.");
      } finally {
        if (alive) loadingBooks.value = false;
      }
    }

    function openSource(source, mode) {
      if (!source) return;
      const asContent = mode === "content";
      selectedSourceId.value = source.id;
      contentFromShow.value = false;
      viewMode.value = asContent ? "content" : "categories";
      queryInput.value = "";
      activeQuery.value = "";
      searchOpen.value = false;
      menuOpen.value = false;
      sheet.value = "";
      sheetQuery.value = "";
      categories.value = [];
      selectedCategoryId.value = "";
      books.value = [];
      page.value = 1;
      hasMore.value = false;
      booksError.value = "";
      loadCategories(asContent);
    }

    function toggleSourceInline(source) {
      if (expandedSourceId.value === source.id) {
        expandedSourceId.value = "";
        return;
      }
      expandedSourceId.value = source.id;
      selectedSourceId.value = source.id;
      queryInput.value = "";
      activeQuery.value = "";
      searchOpen.value = false;
      menuOpen.value = false;
      sheet.value = "";
      sheetQuery.value = "";
      categories.value = [];
      selectedCategoryId.value = "";
      books.value = [];
      page.value = 1;
      hasMore.value = false;
      booksError.value = "";
      loadCategories(false);
    }

    function chooseCategoryShow(item) {
      selectedCategoryId.value = item.id;
      activeQuery.value = "";
      queryInput.value = "";
      contentFromShow.value = true;
      viewMode.value = "content";
      books.value = [];
      booksError.value = "";
      page.value = 1;
      hasMore.value = false;
      loadBooks(1);
      try {
        window.scrollTo(0, 0);
      } catch (error) {}
    }

    function backToSources() {
      contentFromShow.value = false;
      expandedSourceId.value = "";
      viewMode.value = "sources";
      searchOpen.value = false;
      menuOpen.value = false;
      sheet.value = "";
      sheetQuery.value = "";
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
      loadBooks(1);
    }

    function chooseCategory(item) {
      selectedCategoryId.value = item.id;
      activeQuery.value = "";
      queryInput.value = "";
      loadBooks(1);
    }

    function toggleLayout() {
      exploreLayout.value = exploreLayout.value === "grid" ? "list" : "grid";
      try {
        localStorage.setItem("legadoExploreLayout", exploreLayout.value);
      } catch (error) {}
    }

    function setGridCount(value) {
      const next = Math.min(10, Math.max(1, value));
      gridCount.value = next;
      try {
        localStorage.setItem("legadoExploreGridCount", String(next));
      } catch (error) {}
    }

    function toggleSearch() {
      searchOpen.value = !searchOpen.value;
      if (!searchOpen.value) {
        menuOpen.value = false;
      }
    }

    function openSheet(name) {
      menuOpen.value = false;
      sheetQuery.value = "";
      sheet.value = name;
    }

    function closeSheet() {
      sheet.value = "";
      sheetQuery.value = "";
    }

    function openBook(book) {
      router.push({ name: "discoveryBook", params: { id: book.id } });
    }

    const closeMenu = () => { menuOpen.value = false; };
    function onScroll() {
      if (viewMode.value !== "content" || loadingBooks.value || loadingCategories.value) return;
      if (!hasMore.value || booksError.value || !books.value.length) return;
      const doc = document.documentElement;
      if (window.innerHeight + window.scrollY >= doc.scrollHeight - 260) {
        loadBooks(page.value + 1);
      }
    }
    Be(() => {
      document.title = t("Khám phá");
      if (Ue()) {
        router.replace("/");
        return;
      }
      loadSources();
      document.addEventListener("click", closeMenu);
      window.addEventListener("scroll", onScroll, { passive: true });
    });
    be(() => {
      alive = false;
      document.removeEventListener("click", closeMenu);
      window.removeEventListener("scroll", onScroll);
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
      if (viewMode.value === "categories" || contentFromShow.value) return false;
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
        filteredSources.value.map(source => {
          const expanded = expandedSourceId.value === source.id;
          return o("div", { key: source.id, class: le(["discover-source-item", expanded ? "expanded" : ""]) }, [
            o("button", {
              type: "button",
              class: le(["discover-source-row", expanded ? "expanded" : ""]),
              "aria-expanded": expanded ? "true" : "false",
              onClick: () => toggleSourceInline(source)
            }, [
              o("span", { class: "discover-source-name" }, source.name),
              IconChevron()
            ]),
            expanded ? renderInlineCategories() : false
          ]);
        })
      );
    }

    function renderInlineCategories() {
      if (loadingCategories.value) {
        return o("div", { class: "discover-source-categories" }, [
          o("p", { class: "muted discover-inline-status" }, t("Đang tải danh mục…"))
        ]);
      }
      if (booksError.value) {
        return o("div", { class: "discover-source-categories", role: "alert" }, [
          o("p", { class: "muted discover-inline-status" }, booksError.value),
          textButton(t("Thử lại"), IconRefresh, { onClick: () => loadCategories(false) })
        ]);
      }
      const items = categories.value.filter(item => item && (item.id || item.title));
      const rows = computeKindRows(items, 6);
      if (!rows.length) {
        return o("div", { class: "discover-source-categories" }, [
          textButton(t("Thử lại"), IconRefresh, { onClick: () => loadCategories(false) })
        ]);
      }
      return o("div", { class: "discover-source-categories" }, [
        o("div", { class: "discover-kind-rows explore-kind-rows" }, rows.map((row, rowIndex) => o("div", { key: "row" + rowIndex, class: "discover-kind-row explore-kind-row" },
          row.map((cell, cellIndex) => {
            const item = cell.item;
            const active = item.id === selectedCategoryId.value && !activeQuery.value;
            const attrs = {
              key: item.id || ("kind" + rowIndex + "-" + cellIndex),
              type: "button",
              class: le(["discover-kind-chip", "explore-kind-chip", active ? "active" : "", item.available ? "" : "static"]),
              style: { gridColumn: `span ${cell.span}` },
              title: item.title || ""
            };
            if (item.available && item.id) {
              attrs.onClick = () => chooseCategoryShow(item);
            } else {
              attrs.disabled = true;
            }
            return o("button", attrs, item.title || "");
          })
        )))
      ]);
    }

    function renderCategories() {
      const source = selectedSource.value;
      const sourceName = source ? source.name : t("Chọn nguồn khám phá");
      const card = o("button", {
        type: "button",
        class: "explore-source-card",
        "aria-label": t("Chọn nguồn khám phá"),
        onClick: event => {
          event.stopPropagation();
          openSheet("sources");
        }
      }, [
        o("span", { class: "explore-source-card-name" }, sourceName),
        IconChevron()
      ]);
      if (loadingCategories.value) {
        return o("section", { class: "explore-show explore-categories" }, [
          card,
          o("p", { class: "muted discover-status" }, t("Đang tải danh mục…"))
        ]);
      }
      if (booksError.value) {
        return o("section", { class: "explore-show explore-categories" }, [
          card,
          o("div", { class: "empty-state", role: "alert" }, [
            o("p", null, booksError.value),
            textButton(t("Thử lại"), IconRefresh, { onClick: () => loadCategories(false) })
          ])
        ]);
      }
      const items = categories.value.filter(item => item && (item.id || item.title));
      const rows = computeKindRows(items, 6);
      if (!rows.length) {
        return o("section", { class: "explore-show explore-categories" }, [
          card,
          o("div", { class: "empty-state" }, [
            o("p", null, t("Nguồn sách chưa có danh mục khám phá")),
            textButton(t("Thử lại"), IconRefresh, { onClick: () => loadCategories(false) })
          ])
        ]);
      }
      return o("section", { class: "explore-show explore-categories", "aria-label": t("Danh mục khám phá") }, [
        card,
        o("div", { class: "discover-kind-rows explore-kind-rows" }, rows.map((row, rowIndex) => o("div", { key: "row" + rowIndex, class: "discover-kind-row explore-kind-row" },
          row.map((cell, cellIndex) => {
            const item = cell.item;
            const attrs = {
              key: item.id || ("kind" + rowIndex + "-" + cellIndex),
              type: "button",
              class: le(["discover-kind-chip", "explore-kind-chip", item.available ? "" : "static"]),
              style: { gridColumn: `span ${cell.span}` },
              title: item.title || ""
            };
            if (item.available && item.id) {
              attrs.onClick = () => chooseCategoryShow(item);
            } else {
              attrs.disabled = true;
            }
            return o("button", attrs, item.title || "");
          })
        )))
      ]);
    }

    function renderBookCard(book) {
      const link = Te("router-link");
      const isGrid = exploreLayout.value === "grid";
      const cover = o("div", { class: "cover-placeholder" }, [
        book.hasCover ? o("img", {
          src: coverUrl(book.id),
          alt: "",
          loading: "lazy",
          onError: event => { event.target.style.visibility = "hidden"; }
        }) : o("span", { "aria-hidden": "true" }, "▤"),
        book.reader ? o("span", { class: "discover-shelf-mark", "aria-label": t("Đã có trong giá sách"), title: t("Đã có trong giá sách") }, [IconCheck()]) : false
      ]);
      const tagParts = [book.kind, book.wordCount]
        .filter(Boolean)
        .join(",")
        .split(/[,;\uFF0C\uFF1B]+/)
        .map(item => item.trim())
        .filter(Boolean);
      const tags = [...new Set(tagParts)].slice(0, 5);
      const description = isGrid
        ? o("div", { class: "book-description" }, [o("h3", null, book.name)])
        : o("div", { class: "book-description" }, [
            o("h3", null, book.name),
            o("p", { class: "muted" }, book.author || t("Chưa rõ tác giả")),
            book.latestChapterTitle
              ? o("p", { class: "muted book-meta" }, `${t("Mới nhất")}: ${book.latestChapterTitle}`)
              : false,
            book.intro ? o("p", { class: "book-intro" }, book.intro) : false,
            tags.length
              ? o("div", { class: "discover-book-tags" }, tags.map((tag, index) => o("span", { key: tag + index, class: "discover-book-tag" }, tag)))
              : false,
            book.reader ? o("div", { class: "book-footer" }, [o("span", { class: "shelf-badge" }, t("Đã có trong giá sách"))]) : false
          ]);
      return J(link, {
        key: book.id,
        class: "discovery-book",
        to: { name: "discoveryBook", params: { id: book.id } },
        "aria-label": `${t("Xem")} ${book.name}`
      }, {
        default: Ce(() => [cover, description]),
        _: 1
      });
    }

    function renderCategoryTabs() {
      if (loadingCategories.value) return false;
      if (!availableCategories.value.length) return false;
      return o("div", { class: "discover-tabs-row" }, [
        o("div", { class: "discover-tabs", role: "tablist", "aria-label": t("Danh mục") },
          availableCategories.value.map(item => o("button", {
            key: item.id,
            type: "button",
            role: "tab",
            "aria-selected": selectedCategoryId.value === item.id && !activeQuery.value ? "true" : "false",
            class: le(["discover-tab", selectedCategoryId.value === item.id && !activeQuery.value ? "active" : ""]),
            onClick: () => chooseCategory(item)
          }, item.title))
        ),
        o("button", {
          type: "button",
          class: "discover-tab-more",
          "aria-label": t("Chọn hoặc tìm danh mục"),
          title: t("Chọn hoặc tìm danh mục"),
          onClick: event => {
            event.stopPropagation();
            openSheet("categories");
          }
        }, [IconList()])
      ]);
    }

    function renderContent() {
      const source = selectedSource.value;
      const list = loadingCategories.value
        ? o("p", { class: "muted discover-status" }, t("Đang tải danh mục…"))
        : loadingBooks.value && !books.value.length
          ? o("p", { class: "muted discover-status" }, t("Đang tải truyện…"))
          : booksError.value && !books.value.length
            ? o("div", { class: "empty-state", role: "alert" }, [
                o("p", null, booksError.value),
                textButton(t("Thử lại"), IconRefresh, { onClick: () => loadBooks(1) }),
                textButton(t("Tải lại danh mục"), IconList, { onClick: loadCategories })
              ])
            : !availableCategories.value.length && !activeQuery.value
              ? o("div", { class: "empty-state" }, [
                  o("p", null, t("Nguồn sách chưa có danh mục khám phá")),
                  textButton(t("Thử lại"), IconRefresh, { onClick: loadCategories })
                ])
              : books.value.length
                ? o("div", {
                    class: "discovery-grid",
                    "data-layout": exploreLayout.value,
                    style: { "--grid-count": String(gridCount.value) }
                  }, books.value.map(renderBookCard))
                : o("p", { class: "muted discover-status" }, activeQuery.value
                    ? t("Chưa tìm thấy truyện. Thử từ khóa khác.")
                    : t("Nguồn chưa có truyện trong danh mục này."));
      const footer = books.value.length
        ? booksError.value
          ? o("div", { class: "empty-state discover-footer-error", role: "alert" }, [
              o("p", null, booksError.value),
              textButton(t("Thử lại"), IconRefresh, { onClick: () => loadBooks(page.value + 1) })
            ])
          : loadingBooks.value
            ? o("p", { class: "muted discover-status" }, t("Đang tải thêm…"))
            : hasMore.value
              ? o("div", { class: "discover-loadmore" }, [
                  textButton(t("Tải thêm"), IconForward, { onClick: () => loadBooks(page.value + 1) })
                ])
              : false
        : false;
      const isShow = contentFromShow.value;
      return o("section", { class: le(["discover-content", isShow ? "explore-show-content" : ""]), "aria-label": t("Danh sách truyện") }, [
        isShow
          ? o("h1", { class: "explore-show-title" }, selectedCategory.value && selectedCategory.value.title ? selectedCategory.value.title : "")
          : renderCategoryTabs(),
        isShow ? false : (activeQuery.value ? o("div", { class: "results-heading" }, [
          o("h2", null, `${t("Kết quả cho")} “${activeQuery.value}”`),
          textButton(t("Xem danh mục"), IconBook, {
            onClick: () => {
              activeQuery.value = "";
              queryInput.value = "";
              loadBooks(1);
            }
          })
        ]) : (source && !source.canSearch && searchOpen.value
          ? o("div", { class: "results-heading" }, [o("span", { class: "muted" }, t("Nguồn chưa hỗ trợ tìm kiếm."))])
          : false)),
        list,
        footer
      ]);
    }

    function renderSourceSheet() {
      const isGrid = exploreLayout.value === "grid";
      return [
        o("div", { class: "discover-layout-card" }, [
          o("button", { type: "button", class: "discover-layout-main", onClick: toggleLayout }, [
            o("span", { class: "discover-layout-icon" }, [isGrid ? IconGrid() : IconList()]),
            o("span", { class: "discover-layout-text" }, [
              o("strong", null, t("Kiểu bố cục")),
              o("span", { class: "muted" }, isGrid ? t("Lưới") : t("Danh sách"))
            ]),
            IconChevron()
          ]),
          isGrid ? o("div", { class: "discover-stepper" }, [
            o("button", { type: "button", class: "discover-stepper-btn", "aria-label": t("Giảm số cột"), disabled: gridCount.value <= 1, onClick: () => setGridCount(gridCount.value - 1) }, "-"),
            o("span", { class: "discover-stepper-value" }, String(gridCount.value)),
            o("button", { type: "button", class: "discover-stepper-btn", "aria-label": t("Tăng số cột"), disabled: gridCount.value >= 10, onClick: () => setGridCount(gridCount.value + 1) }, "+")
          ]) : false
        ]),
        o("label", { class: "discover-sheet-search" }, [
          IconSearch(),
          o("input", {
            type: "search",
            class: "discover-sheet-input",
            value: sheetQuery.value,
            placeholder: t("Chọn nguồn khám phá"),
            onInput: event => { sheetQuery.value = event.target.value; }
          })
        ]),
        o("div", { class: "discover-sheet-list" },
          filteredSheetSources.value.length
            ? filteredSheetSources.value.map(source => o("button", {
                key: source.id,
                type: "button",
                class: le(["discover-sheet-item", source.id === selectedSourceId.value ? "active" : ""]),
                onClick: () => openSource(source, viewMode.value === "content" && !contentFromShow.value ? "content" : "categories")
              }, source.name))
            : o("p", { class: "muted discover-sheet-empty" }, t("Không có nguồn Khám phá."))
        )
      ];
    }

    function renderCategorySheet() {
      const rows = computeKindRows(filteredSheetCategories.value, 6);
      return [
        o("label", { class: "discover-sheet-search" }, [
          IconSearch(),
          o("input", {
            type: "search",
            class: "discover-sheet-input",
            value: sheetQuery.value,
            placeholder: t("Chọn hoặc tìm danh mục"),
            onInput: event => { sheetQuery.value = event.target.value; }
          })
        ]),
        rows.length
          ? o("div", { class: "discover-kind-rows" }, rows.map((row, rowIndex) => o("div", { key: "row" + rowIndex, class: "discover-kind-row" },
              row.map((cell, cellIndex) => {
                const item = cell.item;
                const active = item.id === selectedCategoryId.value && !activeQuery.value;
                const attrs = {
                  key: item.id || ("kind" + rowIndex + "-" + cellIndex),
                  type: "button",
                  class: le(["discover-kind-chip", active ? "active" : "", item.available ? "" : "static"]),
                  style: { gridColumn: `span ${cell.span}` },
                  title: item.title || ""
                };
                if (item.available) {
                  attrs.onClick = () => {
                    if (contentFromShow.value || viewMode.value === "categories") chooseCategoryShow(item);
                    else chooseCategory(item);
                    closeSheet();
                  };
                } else {
                  attrs.disabled = true;
                }
                return o("button", attrs, item.title || "");
              })
            )))
          : o("p", { class: "muted discover-sheet-empty" }, t("Không tìm thấy danh mục"))
      ];
    }

    function renderSheet() {
      if (!sheet.value) return false;
      const isSources = sheet.value === "sources";
      return o("div", { class: "discover-sheet-backdrop", onClick: closeSheet }, [
        o("div", {
          class: "discover-sheet",
          role: "dialog",
          "aria-modal": "true",
          "aria-label": isSources ? t("Chọn nguồn khám phá") : t("Chọn hoặc tìm danh mục"),
          onClick: event => event.stopPropagation()
        }, [
          o("div", { class: "discover-sheet-handle", "aria-hidden": "true" }),
          isSources ? renderSourceSheet() : renderCategorySheet()
        ])
      ]);
    }

    function renderTopbar() {
      const isSources = viewMode.value === "sources";
      const isCategories = viewMode.value === "categories";
      const isShow = viewMode.value === "content" && contentFromShow.value;
      if (isShow) {
        return o("header", { class: "discovery-heading discover-topbar explore-show-topbar" }, [
          o("div", { class: "explore-show-head" }, [
            actionButton(t("Quay lại danh mục"), IconBack, false, () => {
              contentFromShow.value = false;
              viewMode.value = "sources";
              try {
                window.scrollTo(0, 0);
              } catch (error) {}
            })
          ]),
          o("div", { class: "discover-actions" }, [
            actionButton(exploreLayout.value === "grid" ? t("Hiển thị dạng danh sách") : t("Hiển thị dạng lưới"),
              exploreLayout.value === "grid" ? IconList : IconGrid, false, toggleLayout, "discover-layout"),
            actionButton(t("Bộ lọc danh mục"), IconFilter, false, () => openSheet("categories")),
            o("span", { class: "explore-badge", "aria-label": t("Đang lọc 1 danh mục") }, "1")
          ])
        ]);
      }
      return o("header", { class: "discovery-heading discover-topbar" }, [
        o("div", { class: "explore-show-head" }, [
          isCategories
            ? actionButton(t("Quay lại danh sách nguồn"), IconBack, false, backToSources)
            : false,
          o("div", { class: "discover-title" }, [
            o("h1", null, t("Khám phá")),
            o("p", { class: "muted discover-subtitle" },
              viewMode.value === "content" && selectedSource.value ? selectedSource.value.name : groupLabel.value)
          ])
        ]),
        o("div", { class: "discover-actions" }, [
          isSources
            ? actionButton(t("Tìm kiếm"), IconSearch, searchOpen.value, toggleSearch)
            : false,
          actionButton(t("Dịch Trung → Việt"), IconTranslate, translateOn.value, toggleTranslate),
          viewMode.value === "content" && !contentFromShow.value
            ? actionButton(t("Tìm kiếm"), IconSearch, searchOpen.value, toggleSearch)
            : false,
          viewMode.value === "content"
            ? actionButton(exploreLayout.value === "grid" ? t("Hiển thị dạng danh sách") : t("Hiển thị dạng lưới"),
                exploreLayout.value === "grid" ? IconList : IconGrid, false, toggleLayout, "discover-layout")
            : false,
          isSources
            ? actionButton(t("Nội dung nguồn"), IconSwap, false, () => {
                if (selectedSource.value) {
                  contentFromShow.value = false;
                  viewMode.value = "content";
                  loadCategories(true);
                } else if (filteredSources.value.length) {
                  openSource(filteredSources.value[0], "content");
                }
              })
            : actionButton(isCategories ? t("Nội dung nguồn") : t("Danh sách nguồn"), IconSwap, !isCategories, () => {
                if (isCategories) {
                  if (selectedSource.value) openSource(selectedSource.value, "content");
                  else backToSources();
                } else {
                  backToSources();
                }
              }),
          isSources
            ? actionButton(t("Tùy chọn nhóm"), IconMore, menuOpen.value, event => {
                event.stopPropagation();
                menuOpen.value = !menuOpen.value;
              }, "discover-more")
            : actionButton(t("Chọn nguồn"), IconMore, false, event => {
                event.stopPropagation();
                openSheet("sources");
              }, "discover-more")
        ])
      ]);
    }

    return () => o("main", { class: "discovery-page" }, [
      o("div", { class: "discover-topbar-wrap" }, [
        renderTopbar(),
        renderMenu()
      ]),
      renderSearchBar(),
      o("div", { class: "discover-view", key: viewMode.value + (contentFromShow.value ? "-show" : "") }, [
        viewMode.value === "sources" ? renderSourceList() : (viewMode.value === "categories" ? renderCategories() : renderContent())
      ]),
      renderSheet()
    ]);
  }
});

export default Component;
