import{d as G,o as u,b as h,e as o,F as Q,f as Y,z as le,$ as A,n as D,u as e,t as n,g as b,r as y,w as j,aj as re,m as ie,j as w,h as N,k as ce,i as K,x as ue,v as q,A as F,y as de,c as V,ak as he,C as H,s as pe,af as me}from"./vendor-BCnaHJBO.js";
import{t,i as ge,A as E,_ as Z,u as ve,j as _e,g as fe,l as ye,k as ke,m as Ce,n as X,v as be,a as http}from"./index-BXNDThpy.js";
import{l as layoutRef}from"./ViewToggle.vue_vue_type_script_setup_true_lang-ZkCQ3GIc.js";
import{u as Te}from"./loading-7civxPp4.js";

const icon = (paths, cls) => o("svg", { viewBox: "0 0 24 24", width: "24", height: "24", fill: "currentColor", "aria-hidden": "true", class: cls || null }, paths.map(d => o("path", { d })));
const IconSearch = () => icon(["M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"]);
const IconMore = () => icon(["M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"]);
const IconList = () => icon(["M3 13h2v-2H3v2zm0 4h2v-2H3v2zm0-8h2V7H3v2zm4 4h14v-2H7v2zm0 4h14v-2H7v2zM7 7v2h14V7H7z"]);
const IconGrid = () => icon(["M3 3h8v8H3zm10 0h8v8h-8zM3 13h8v8H3zm10 0h8v8h-8z"]);
const IconWifi = () => icon(["M12 21l3.6-3.6c-1-.9-2.2-1.4-3.6-1.4s-2.6.5-3.6 1.4L12 21zm0-6c2.2 0 4.2.9 5.7 2.3l2.1-2.1C17.6 13.2 14.9 12 12 12s-5.6 1.2-7.8 3.2l2.1 2.1C7.8 15.9 9.8 15 12 15zm0-6c3.6 0 6.9 1.5 9.2 3.9l2.1-2.1C20.2 7.6 16.3 6 12 6S3.8 7.6.7 10.8l2.1 2.1C5.1 10.5 8.4 9 12 9z"]);
const IconImport = () => icon(["M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-3 10h-3v3h-2v-3H8v-2h3V8h2v3h3v2z"]);
const IconRefresh = () => icon(["M17.65 6.35C16.2 4.9 14.21 4 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08c-.82 2.33-3.04 4-5.65 4-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z"]);
const IconLayout = () => icon(["M3 3h8v8H3zm10 0h8v8h-8zM3 13h8v8H3zm10 0h8v8h-8z"]);
const IconGroups = () => icon(["M3 5h18v2H3zm0 6h18v2H3zm0 6h18v2H3z"]);
const IconLink = () => icon(["M3.9 12c0-1.71 1.39-3.1 3.1-3.1h4V7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h4v-1.9H7c-1.71 0-3.1-1.39-3.1-3.1zM8 13h8v-2H8v2zm9-6h-4v1.9h4c1.71 0 3.1 1.39 3.1 3.1s-1.39 3.1-3.1 3.1h-4V17h4c2.76 0 5-2.24 5-5s-2.24-5-5-5z"]);
const IconSelect = () => icon(["M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a.996.996 0 0 0 0-1.41l-2.34-2.34a.996.996 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"]);
const IconShelf = () => icon(["M18 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM6 4h5v8l-2.5-1.5L6 12V4z"]);
const IconClose = () => icon(["M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"]);
const IconDelete = () => icon(["M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"]);
const IconEdit = () => icon(["M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a.996.996 0 0 0 0-1.41l-2.34-2.34a.996.996 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"]);
const IconAdd = () => icon(["M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"]);
const IconBack = () => icon(["M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"]);

const GROUPS_KEY = "legado_shelf_groups_v1";
const SYSTEM_SHOW_KEY = "legado_shelf_system_show_v1";
const GROUP_ORDER_KEY = "legado_shelf_group_order_v1";
const DENSITY_KEY = "legado_shelf_density_v1";
const SYSTEM_LABELS = {
  "-1": "Tất cả",
  "-8": "Tiểu thuyết",
  "-7": "Truyện tranh",
  "-2": "Cục bộ",
  "-3": "Âm thanh",
  "-6": "Video",
  "-11": "Cập nhật thất bại",
  "-20": "Đang đọc",
  "-21": "Chưa đọc",
  "-22": "Đã xong",
  "-23": "Đã xong (Đang chương)",
  "-24": "Đã xong (Hoàn thành)",
  "-4": "Mạng chưa nhóm",
  "-5": "Cục bộ chưa nhóm"
};
const ALL_GROUPS = [
  { id: "-1", label: "Tất cả" },
  { id: "-8", label: "Tiểu thuyết" },
  { id: "-7", label: "Truyện tranh" },
  { id: "-22", label: "Đã đọc xong" }
];

function readVisibleGroups() {
  try {
    const raw = localStorage.getItem(GROUPS_KEY);
    if (raw) {
      const arr = JSON.parse(raw);
      if (Array.isArray(arr)) return new Set(arr.filter(id => id === "-8" || id === "-7" || id === "-22"));
    }
  } catch (error) {}
  return new Set(["-8", "-7", "-22"]);
}

function readSystemShow() {
  try {
    const raw = localStorage.getItem(SYSTEM_SHOW_KEY);
    if (raw) {
      const obj = JSON.parse(raw);
      if (obj && typeof obj === "object" && !Array.isArray(obj)) return obj;
    }
  } catch (error) {}
  return {};
}

function readGroupOrder() {
  try {
    const raw = localStorage.getItem(GROUP_ORDER_KEY);
    if (raw) {
      const arr = JSON.parse(raw);
      if (Array.isArray(arr)) return arr.filter(id => id !== undefined && id !== null).map(String);
    }
  } catch (error) {}
  return [];
}

const Component = G({
  __name: "BookShelf",
  setup() {
    const isWeb = !!fe();
    const router = me();
    const configStore = ve();
    const connStore = _e();
    const { connectType, newConnect } = re(connStore);
    const shelfWrapper = y();
    const { loadingWrapper } = Te(shelfWrapper, t("Đang tải thông tin sách"));
    const shelf = V(() => configStore.shelf || []);
    const ready = y(false);
    const failed = y(false);
    const searchOpen = y(false);
    const searchQuery = y("");
    const menuOpen = y(false);
    const activeTab = y("-1");
    const visibleGroups = y(readVisibleGroups());
    const systemShow = y(readSystemShow());
    const groupOrderLocal = y(readGroupOrder());
    const serverGroups = y([]);
    const draggingGroupId = y(null);
    const editingGroup = y(null);
    const editingName = y("");
    const groupEditError = y("");
    const density = y(localStorage.getItem(DENSITY_KEY) === "compact" ? "compact" : "normal");
    const modal = y("");
    const urlInput = y("");
    const busy = y("");
    const selectMode = y(false);
    const selected = y([]);
    const urlError = y("");
    const buttonBusy = y(false);
    let suppressGroupClickUntil = 0;
    let dragCleanup = null;

    const filteredBooks = V(() => {
      const keyword = searchQuery.value.trim().toLocaleLowerCase("vi");
      return shelf.value.filter(book => {
        if (!matchesTab(book, activeTab.value)) return false;
        if (!keyword) return true;
        return `${book.name || ""} ${book.author || ""}`.toLocaleLowerCase("vi").includes(keyword);
      });
    });
    const orderedServerGroups = V(() => applyGroupOrder(serverGroups.value));
    const tabs = V(() => {
      const list = orderedServerGroups.value;
      if (!list.length) {
        return ALL_GROUPS.filter(group => group.id === "-1" || visibleGroups.value.has(group.id))
          .map(group => ({ id: group.id, label: t(group.label) }));
      }
      const books = shelf.value;
      const result = [];
      for (const group of list) {
        const id = Number(group.groupId);
        if (!Number.isFinite(id)) continue;
        if (id !== -1 && !groupEffectiveShow(group)) continue;
        const count = books.filter(book => matchesGroupId(book, id)).length;
        if (id < 0 && id !== -1 && count === 0) continue;
        const rawLabel = id < 0 ? (SYSTEM_LABELS[String(id)] || group.groupName || String(id)) : (group.groupName || "");
        result.push({ id: String(id), label: t(rawLabel || String(id)) });
      }
      if (!result.some(item => item.id === "-1")) result.unshift({ id: "-1", label: t("Tất cả") });
      return result;
    });
    const userGroups = V(() => serverGroups.value.filter(group => Number(group.groupId) > 0)
      .slice().sort((a, b) => Number(a.order || 0) - Number(b.order || 0)));
    const currentLayout = V(() => layoutRef.value === "list" ? "list" : "grid");

    function applyGroupOrder(list) {
      const source = Array.isArray(list) ? list.slice() : [];
      const byServer = source.sort((a, b) => Number(a.order || 0) - Number(b.order || 0));
      const saved = groupOrderLocal.value;
      if (!Array.isArray(saved) || !saved.length) return byServer;
      const map = new Map();
      for (const group of byServer) {
        const id = String(Number(group.groupId));
        if (!map.has(id)) map.set(id, group);
      }
      const result = [];
      for (const rawId of saved) {
        const id = String(rawId);
        if (map.has(id)) {
          result.push(map.get(id));
          map.delete(id);
        }
      }
      for (const group of byServer) {
        const id = String(Number(group.groupId));
        if (map.has(id)) {
          result.push(group);
          map.delete(id);
        }
      }
      return result;
    }

    function currentGroupList() {
      if (serverGroups.value.length) return orderedServerGroups.value.slice();
      return applyGroupOrder(ALL_GROUPS.map(group => ({
        groupId: Number(group.id),
        groupName: group.label,
        show: group.id === "-1" ? true : visibleGroups.value.has(group.id)
      })));
    }

    function saveGroupOrderLocal(list) {
      const ids = list.map(group => String(Number(group.groupId)));
      groupOrderLocal.value = ids;
      try {
        localStorage.setItem(GROUP_ORDER_KEY, JSON.stringify(ids));
      } catch (error) {}
    }

    function groupSystemLabel(id) {
      return t(SYSTEM_LABELS[String(id)] || String(id));
    }

    function groupEffectiveShow(group) {
      const id = Number(group.groupId);
      if (id === -1) return true;
      if (id < 0) {
        if (!serverGroups.value.length) return visibleGroups.value.has(String(id));
        return Object.prototype.hasOwnProperty.call(systemShow.value, String(id))
          ? systemShow.value[String(id)] !== false
          : group.show !== false;
      }
      return group.show !== false;
    }

    function matchesGroupId(book, groupValue) {
      const id = Number(groupValue);
      const type = Number(book.type || 0);
      const total = Number(book.totalChapterNum || 0);
      const durIndex = Number(book.durChapterIndex || 0);
      const durPos = Number(book.durChapterPos || 0);
      const group = Number(book.group || 0);
      if (id === -1) return true;
      if (id === -8) return (type & 8) !== 0;
      if (id === -7) return (type & 64) !== 0;
      if (id === -2) return (type & 256) !== 0;
      if (id === -3) return (type & 32) !== 0;
      if (id === -6) return (type & 4) !== 0;
      if (id === -11) return (type & 16) !== 0;
      if (id === -20) return total > 0 && durIndex > 0 && durIndex < total - 1;
      if (id === -21) return durIndex === 0 && durPos === 0;
      if (id === -22) return total > 0 && durIndex >= total - 1;
      if (id === -23) return total > 0 && durIndex >= total - 1 && Boolean(book.canUpdate);
      if (id === -24) return total > 0 && durIndex >= total - 1 && !book.canUpdate;
      if (id === -4) return (type & 292) === 0 && (group & 2147483647) === 0;
      if (id === -5) return (type & 256) !== 0 && (group & 2147483647) === 0;
      if (id > 0) return (group & id) > 0;
      return true;
    }

    function matchesTab(book, tab) {
      return matchesGroupId(book, tab);
    }

    function ensureActiveTab() {
      const list = tabs.value;
      if (!list.some(group => group.id === activeTab.value)) {
        activeTab.value = list.length ? list[0].id : "-1";
      }
    }

    function toast(message, type) {
      try {
        const fn = (H && (H[type || "info"] || H.info)) || null;
        if (fn) fn.call(H, message);
        else console.log(message);
      } catch (error) {
        console.log(message);
      }
    }

    function coverUrl(book) {
      try {
        return E.getBookCoverUrl(book.bookUrl);
      } catch (error) {
        return "";
      }
    }

    function bookKindTags(book) {
      const raw = String(book.kind || "");
      const parts = raw.split(/[,;\uFF0C\uFF1B]+/).map(item => item.trim()).filter(Boolean);
      const tags = [];
      for (const part of parts) {
        if (!tags.includes(part)) tags.push(part);
        if (tags.length >= 5) break;
      }
      return tags;
    }

    function openBook(book) {
      if (selectMode.value) {
        toggleSelect(book.bookUrl);
        return;
      }
      const { bookUrl, name, author, durChapterIndex = 0, durChapterPos = 0 } = book;
      if (name !== t("Chưa có lịch sử đọc")) {
        sessionStorage.setItem("bookUrl", bookUrl);
        sessionStorage.setItem("bookName", name || "");
        sessionStorage.setItem("bookAuthor", author || "");
        sessionStorage.setItem("chapterIndex", String(durChapterIndex));
        sessionStorage.setItem("chapterPos", String(durChapterPos));
        sessionStorage.setItem("isSeachBook", "false");
        const recent = { name: name || "", author: author || "", bookUrl, chapterIndex: durChapterIndex, chapterPos: durChapterPos, isSeachBook: false };
        localStorage.setItem("readingRecent", JSON.stringify(recent));
        const path = !isWeb && (Number(book.type || 8) & 100) ? "/media" : "/chapter";
        router.push({ path, query: { bookUrl } });
      }
    }

    async function reload() {
      ready.value = false;
      failed.value = false;
      try {
        await configStore.loadWebConfig();
        await configStore.saveBookProgress();
        await configStore.loadBookShelf();
      } catch (error) {
        failed.value = true;
      } finally {
        ready.value = true;
      }
      try {
        const response = await http.get("getBookGroups");
        if (response.data && response.data.isSuccess && Array.isArray(response.data.data)) {
          serverGroups.value = response.data.data.filter(group => group && group.groupId !== undefined);
        } else {
          serverGroups.value = [];
        }
      } catch (error) {
        serverGroups.value = [];
      }
      ensureActiveTab();
    }

    function refreshShelf() {
      reload();
    }

    function promptConnect() {
      menuOpen.value = false;
      he.prompt(
        t("Nhập địa chỉ máy chủ (ví dụ: http://127.0.0.1:9527 hoặc địa chỉ truy cập từ xa)"),
        t("Thông báo"),
        {
          confirmButtonText: t("Xác nhận"),
          cancelButtonText: t("Hủy"),
          inputPlaceholder: ye,
          inputValidator: value => be(value),
          inputErrorMessage: t("Định dạng không hợp lệ"),
          beforeClose: (action, instance, done) => {
            if (action === "confirm") {
              connStore.setNewConnect(true);
              instance.confirmButtonLoading = true;
              instance.confirmButtonText = t("Đang kiểm tra…");
              const target = new URL(instance.inputValue).toString();
              E.getReadConfig(target)
                .then(config => {
                  connStore.setNewConnect(false);
                  try {
                    if (config) configStore.setConfig(config);
                  } catch (error) {}
                  instance.confirmButtonLoading = false;
                  ke(...Ce(target));
                  if (target === location.origin) localStorage.removeItem(X);
                  else localStorage.setItem(X, target);
                  configStore.loadBookShelf();
                  done();
                })
                .catch(error => {
                  connStore.setNewConnect(false);
                  instance.confirmButtonLoading = false;
                  instance.confirmButtonText = t("Xác nhận");
                  throw error;
                });
            } else {
              done();
            }
          }
        }
      );
    }

    function chooseImportFile() {
      menuOpen.value = false;
      const input = document.createElement("input");
      input.type = "file";
      input.accept = ".txt,.epub,.pdf,.mobi,.azw3,.umd,.zip,.rar";
      input.onchange = async () => {
        const file = input.files && input.files[0];
        if (!file) return;
        busy.value = `${t("Đang nhập")} ${file.name}`;
        try {
          const form = new FormData();
          form.append("fileData", file, file.name);
          const response = await http.post("addLocalBook", form, {
            params: { fileName: file.name },
            timeout: 180000
          });
          if (!response.data || !response.data.isSuccess) {
            throw new Error((response.data && response.data.errorMsg) || t("Nhập sách thất bại"));
          }
          toast(t("Đã nhập sách"));
          await reload();
        } catch (error) {
          toast(error instanceof Error ? error.message : t("Nhập sách thất bại"), "error");
        } finally {
          busy.value = "";
        }
      };
      input.click();
    }

    async function refreshAllChapters() {
      menuOpen.value = false;
      const books = shelf.value.slice();
      if (!books.length) {
        toast(t("Giá sách đang trống"));
        return;
      }
      buttonBusy.value = true;
      let ok = 0;
      let fail = 0;
      try {
        for (let index = 0; index < books.length; index++) {
          const book = books[index];
          busy.value = `${t("Đang cập nhật chương")} ${index + 1}/${books.length}: ${book.name || ""}`;
          try {
            const response = await http.get("refreshToc", { params: { url: book.bookUrl }, timeout: 120000 });
            if (response.data && response.data.isSuccess) ok++;
            else fail++;
          } catch (error) {
            fail++;
          }
        }
        toast(`${t("Đã cập nhật chương")}: ${ok}${fail ? `, ${t("Lỗi")}: ${fail}` : ""}`);
        await reload();
      } finally {
        busy.value = "";
        buttonBusy.value = false;
      }
    }

    function openModal(name) {
      menuOpen.value = false;
      modal.value = name;
      urlError.value = "";
      if (name === "groups") {
        editingGroup.value = null;
        groupEditError.value = "";
      }
      if (name === "url") urlInput.value = "";
    }

    function closeModal() {
      if (buttonBusy.value) return;
      modal.value = "";
    }

    function setLayout(value) {
      layoutRef.value = value;
    }

    function setDensity(value) {
      density.value = value;
      try {
        localStorage.setItem(DENSITY_KEY, value);
      } catch (error) {}
    }

    function toggleGroup(id) {
      const next = new Set(visibleGroups.value);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      visibleGroups.value = next;
      try {
        localStorage.setItem(GROUPS_KEY, JSON.stringify([...next]));
      } catch (error) {}
      if (!next.has(id) && activeTab.value === id) {
        activeTab.value = "-1";
        selected.value = [];
      }
    }

    function saveGroups() {
      try {
        localStorage.setItem(GROUPS_KEY, JSON.stringify([...visibleGroups.value]));
      } catch (error) {}
      if (activeTab.value !== "all" && !visibleGroups.value.has(activeTab.value)) activeTab.value = "all";
      modal.value = "";
      toast(t("Đã lưu"));
    }

    async function submitUrl() {
      const value = urlInput.value.trim();
      if (!/^https?:\/\/\S+$/i.test(value)) {
        urlError.value = t("Định dạng không hợp lệ");
        return;
      }
      urlError.value = "";
      buttonBusy.value = true;
      try {
        let name = value;
        try {
          const parsed = new URL(value);
          const last = parsed.pathname.split("/").filter(Boolean).pop();
          name = last ? decodeURIComponent(last) : parsed.hostname;
        } catch (error) {}
        const now = Date.now();
        const book = {
          bookUrl: value,
          name,
          author: "",
          origin: "web_url",
          originName: t("URL"),
          type: 8,
          group: 0,
          totalChapterNum: 0,
          durChapterIndex: 0,
          durChapterPos: 0,
          durChapterTitle: "",
          latestChapterTitle: "",
          durChapterTime: now,
          latestChapterTime: now,
          lastCheckTime: now,
          canUpdate: true
        };
        const response = await http.post("saveBook", book);
        if (!response.data || !response.data.isSuccess) {
          throw new Error((response.data && response.data.errorMsg) || t("Không thể thêm sách"));
        }
        modal.value = "";
        toast(t("Đã thêm sách"));
        await reload();
      } catch (error) {
        urlError.value = error instanceof Error ? error.message : t("Không thể thêm sách");
      } finally {
        buttonBusy.value = false;
      }
    }

    function toggleSelect(bookUrl) {
      if (selected.value.includes(bookUrl)) selected.value = selected.value.filter(item => item !== bookUrl);
      else selected.value = [...selected.value, bookUrl];
    }

    function clearGroupDrag() {
      if (dragCleanup) {
        try { dragCleanup(); } catch (error) {}
        dragCleanup = null;
      }
      draggingGroupId.value = null;
    }

    async function persistGroupOrder(list) {
      const updates = [];
      list.forEach((group, index) => {
        const id = Number(group.groupId);
        if (id > 0 && Number(group.order) !== index) {
          updates.push({ group, order: index });
        }
      });
      if (!updates.length) return;
      buttonBusy.value = true;
      let fail = 0;
      try {
        for (const item of updates) {
          try {
            const response = await http.post("saveBookGroup", { ...item.group, order: item.order });
            if (!response.data || !response.data.isSuccess) fail++;
          } catch (error) {
            fail++;
          }
        }
        if (fail) toast(t("Không lưu được nhóm"), "error");
        else toast(t("Đã lưu"));
        await reload();
      } finally {
        buttonBusy.value = false;
      }
    }

    function startGroupDrag(event, group, list) {
      if (buttonBusy.value || editingGroup.value) return;
      if (event.button !== undefined && event.button !== 0) return;
      if (!event.isPrimary && event.pointerType !== "mouse") return;
      const target = event.target;
      if (target && target.closest && target.closest(".shelf-group-switch")) return;
      const pointerId = event.pointerId;
      const startX = event.clientX;
      const startY = event.clientY;
      const id = String(Number(group.groupId));
      let started = false;
      let timer = null;
      let grid = null;
      let lastMoveEvent = null;
      let rafId = 0;
      let scrollDir = 0;
      let changed = false;
      const cleanup = () => {
        if (timer) clearTimeout(timer);
        timer = null;
        window.removeEventListener("pointermove", onMove, true);
        window.removeEventListener("pointerup", onEnd, true);
        window.removeEventListener("pointercancel", onEnd, true);
        window.removeEventListener("touchmove", onTouchMove, { capture: true });
        if (rafId) cancelAnimationFrame(rafId);
        rafId = 0;
        try {
          if (event.target && event.target.releasePointerCapture && event.target.hasPointerCapture && event.target.hasPointerCapture(pointerId)) {
            event.target.releasePointerCapture(pointerId);
          }
        } catch (error) {}
      };
      const reorderAt = (x, y) => {
        if (!grid) return;
        const cards = Array.from(grid.querySelectorAll(".shelf-group-card"));
        let overId = null;
        const el = document.elementFromPoint(x, y);
        const overCard = el && el.closest ? el.closest(".shelf-group-card") : null;
        if (overCard && overCard.dataset && overCard.dataset.groupId) overId = String(overCard.dataset.groupId);
        if (!overId || overId === id) return;
        const current = currentGroupList();
        const from = current.findIndex(item => String(Number(item.groupId)) === id);
        const to = current.findIndex(item => String(Number(item.groupId)) === overId);
        if (from < 0 || to < 0 || from === to) return;
        const next = current.slice();
        const moved = next.splice(from, 1)[0];
        next.splice(to, 0, moved);
        saveGroupOrderLocal(next);
        changed = true;
      };
      const onTouchMove = e => {
        if (started) e.preventDefault();
      };
      const autoScroll = () => {
        rafId = 0;
        if (!started || !grid || !scrollDir || !lastMoveEvent) return;
        grid.scrollTop += scrollDir * 8;
        rafId = requestAnimationFrame(autoScroll);
      };
      const onMove = e => {
        if (e.pointerId !== undefined && pointerId !== undefined && e.pointerId !== pointerId) return;
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;
        if (!started) {
          if (Math.hypot(dx, dy) > 8) cleanup();
          return;
        }
        e.preventDefault();
        lastMoveEvent = e;
        reorderAt(e.clientX, e.clientY);
        if (grid) {
          const rect = grid.getBoundingClientRect();
          scrollDir = e.clientY < rect.top + 32 ? -1 : e.clientY > rect.bottom - 32 ? 1 : 0;
          if (scrollDir && !rafId) rafId = requestAnimationFrame(autoScroll);
        }
      };
      const onEnd = e => {
        if (e.pointerId !== undefined && pointerId !== undefined && e.pointerId !== pointerId) return;
        if (!started) {
          cleanup();
          dragCleanup = null;
          return;
        }
        started = false;
        suppressGroupClickUntil = Date.now() + 350;
        if (changed) saveGroupOrderLocal(currentGroupList());
        clearGroupDrag();
        const finalList = currentGroupList();
        persistGroupOrder(finalList);
      };
      dragCleanup = cleanup;
      window.addEventListener("pointermove", onMove, true);
      window.addEventListener("pointerup", onEnd, true);
      window.addEventListener("pointercancel", onEnd, true);
      window.addEventListener("touchmove", onTouchMove, { capture: true, passive: false });
      timer = setTimeout(() => {
        timer = null;
        if (buttonBusy.value || editingGroup.value) {
          cleanup();
          dragCleanup = null;
          return;
        }
        started = true;
        grid = document.querySelector(".shelf-groups-grid");
        draggingGroupId.value = id;
        try { if (navigator.vibrate) navigator.vibrate(12); } catch (error) {}
        window.addEventListener("touchmove", onTouchMove, { capture: true, passive: false });
        reorderAt(startX, startY);
      }, 350);
    }

    async function persistServerGroup(group, okMessage, keepOpen) {
      buttonBusy.value = true;
      try {
        const response = await http.post("saveBookGroup", group);
        if (!response.data || !response.data.isSuccess) {
          throw new Error((response.data && response.data.errorMsg) || t("Không lưu được nhóm"));
        }
        if (!keepOpen) modal.value = "";
        await reload();
        toast(okMessage || t("Đã lưu"));
        return true;
      } catch (error) {
        toast(error instanceof Error ? error.message : t("Không lưu được nhóm"), "error");
        return false;
      } finally {
        buttonBusy.value = false;
      }
    }

    function openAddGroup() {
      if (buttonBusy.value) return;
      editingGroup.value = { groupId: 0, groupName: "", enableRefresh: true, show: true, bookSort: -1, isPrivate: false };
      editingName.value = "";
      groupEditError.value = "";
    }

    function openEditGroup(group) {
      if (Date.now() < suppressGroupClickUntil) return;
      if (buttonBusy.value || Number(group.groupId) <= 0) return;
      editingGroup.value = { ...group };
      editingName.value = group.groupName || "";
      groupEditError.value = "";
    }

    function closeEditGroup() {
      if (buttonBusy.value) return;
      editingGroup.value = null;
      groupEditError.value = "";
    }

    async function submitGroupEdit() {
      const group = editingGroup.value;
      if (!group || buttonBusy.value) return;
      const name = editingName.value.trim();
      if (!name) {
        groupEditError.value = t("Tên nhóm không được để trống");
        return;
      }
      const isNew = !(Number(group.groupId) > 0);
      const payload = isNew
        ? { groupId: 0, groupName: name, enableRefresh: true, show: true, bookSort: -1, isPrivate: false }
        : { ...group, groupName: name };
      const ok = await persistServerGroup(payload, isNew ? t("Đã thêm nhóm") : t("Đã lưu"), true);
      if (ok) {
        editingGroup.value = null;
        groupEditError.value = "";
      }
    }

    function toggleServerGroupShow(group) {
      persistServerGroup({ ...group, show: !(group.show !== false) }, t("Đã lưu"), true);
    }

    function toggleGroupCard(card) {
      if (buttonBusy.value || card.id === -1) return;
      if (card.id > 0) {
        toggleServerGroupShow(card.group);
        return;
      }
      const id = String(card.id);
      if (serverGroups.value.length) {
        const next = { ...systemShow.value, [id]: !card.shown };
        systemShow.value = next;
        try {
          localStorage.setItem(SYSTEM_SHOW_KEY, JSON.stringify(next));
        } catch (error) {}
        if (!next[id] && activeTab.value === id) {
          activeTab.value = "-1";
          selected.value = [];
        }
      } else {
        toggleGroup(id);
      }
    }

    async function deleteServerGroup(group) {
      if (!window.confirm(`${t("Xóa nhóm")} ${group.groupName || ""}?`)) return false;
      buttonBusy.value = true;
      try {
        const response = await http.post("deleteBookGroup", group);
        if (!response.data || !response.data.isSuccess) {
          throw new Error((response.data && response.data.errorMsg) || t("Không xóa được nhóm"));
        }
        await reload();
        toast(t("Đã xóa"));
        return true;
      } catch (error) {
        toast(error instanceof Error ? error.message : t("Không xóa được nhóm"), "error");
        return false;
      } finally {
        buttonBusy.value = false;
      }
    }

    async function deleteEditGroup() {
      const group = editingGroup.value;
      if (!group || Number(group.groupId) <= 0 || buttonBusy.value) return;
      const ok = await deleteServerGroup(group);
      if (ok) {
        editingGroup.value = null;
        groupEditError.value = "";
      }
    }

    async function moveSelectedTo(groupId) {
      const list = shelf.value.filter(book => selected.value.includes(book.bookUrl));
      if (!list.length) return;
      buttonBusy.value = true;
      let fail = 0;
      try {
        for (const book of list) {
          busy.value = `${t("Đang chuyển nhóm")}: ${book.name || ""}`;
          try {
            const response = await http.post("saveBook", { ...book, group: groupId });
            if (!response.data || !response.data.isSuccess) fail++;
          } catch (error) {
            fail++;
          }
        }
        modal.value = "";
        selected.value = [];
        await reload();
        toast(fail ? `${t("Lỗi")}: ${fail}` : t("Đã chuyển nhóm"));
      } finally {
        busy.value = "";
        buttonBusy.value = false;
      }
    }

    function enterSelectMode() {
      menuOpen.value = false;
      selectMode.value = true;
      selected.value = [];
    }

    function exitSelectMode() {
      selectMode.value = false;
      selected.value = [];
    }

    function selectAllVisible() {
      const urls = filteredBooks.value.map(book => book.bookUrl);
      if (selected.value.length === urls.length && urls.every(url => selected.value.includes(url))) selected.value = [];
      else selected.value = urls;
    }

    async function deleteBooks(list) {
      if (!list.length) return;
      if (!window.confirm(`${t("Xóa sách đã chọn")} (${list.length})?`)) return;
      buttonBusy.value = true;
      let fail = 0;
      try {
        for (const book of list) {
          busy.value = `${t("Đang xóa")}: ${book.name || ""}`;
          try {
            const response = await http.post("deleteBook", book);
            if (!response.data || !response.data.isSuccess) fail++;
          } catch (error) {
            fail++;
          }
        }
        selected.value = [];
        await reload();
        toast(fail ? `${t("Lỗi")}: ${fail}` : t("Đã xóa"));
      } finally {
        busy.value = "";
        buttonBusy.value = false;
      }
    }

    function deleteSelected() {
      const list = shelf.value.filter(book => selected.value.includes(book.bookUrl));
      deleteBooks(list);
    }

    ie(() => {
      document.title = t("Giá sách");
      loadingWrapper(reload());
    });

    function renderHeader() {
      return o("div", { class: "shelf-topbar" }, [
        o("div", { class: "shelf-title-wrap" }, [
          o("h1", null, t("Giá sách")),
          o("span", { class: "shelf-count" }, String(shelf.value.length))
        ]),
        o("div", { class: "shelf-actions" }, [
          o("button", {
            type: "button",
            class: le(["shelf-icon-btn", searchOpen.value ? "active" : ""]),
            "aria-label": t("Tìm trong giá sách"),
            title: t("Tìm trong giá sách"),
            onClick: () => { searchOpen.value = !searchOpen.value; menuOpen.value = false; }
          }, [IconSearch()]),
          o("button", {
            type: "button",
            class: le(["shelf-icon-btn", menuOpen.value ? "active" : ""]),
            "aria-label": t("Tùy chọn"),
            title: t("Tùy chọn"),
            onClick: event => { event.stopPropagation(); menuOpen.value = !menuOpen.value; searchOpen.value = false; }
          }, [IconMore()])
        ])
      ]);
    }

    function renderSearch() {
      return o("div", { class: le(["shelf-search-wrap", searchOpen.value ? "open" : ""]) }, [
        o("div", { class: "shelf-search-box" }, [
          IconSearch(),
          o("input", {
            type: "search",
            value: searchQuery.value,
            placeholder: t("Tìm tên sách, tác giả…"),
            "aria-label": t("Tìm trong giá sách"),
            onInput: event => { searchQuery.value = event.target.value; }
          }),
          searchQuery.value ? o("button", {
            type: "button",
            class: "shelf-search-clear",
            "aria-label": t("Xóa"),
            onClick: () => { searchQuery.value = ""; }
          }, [IconClose()]) : false
        ])
      ]);
    }

    function renderChips() {
      return o("div", { class: "shelf-chips-row" }, [
        o("div", { class: "shelf-chips", role: "tablist" }, tabs.value.map(group => o("button", {
          key: group.id,
          type: "button",
          role: "tab",
          class: le(["shelf-chip", activeTab.value === group.id ? "active" : ""]),
          "aria-selected": activeTab.value === group.id ? "true" : "false",
          onClick: () => { activeTab.value = group.id; selected.value = []; }
        }, t(group.label)))),
        o("button", {
          type: "button",
          class: "shelf-view-btn",
          "aria-label": currentLayout.value === "list" ? t("Hiển thị dạng lưới") : t("Hiển thị dạng danh sách"),
          title: currentLayout.value === "list" ? t("Lưới") : t("Danh sách"),
          onClick: () => setLayout(currentLayout.value === "list" ? "grid" : "list")
        }, [currentLayout.value === "list" ? IconGrid() : IconList()])
      ]);
    }

    function renderBookCard(book) {
      const selectedNow = selected.value.includes(book.bookUrl);
      const tags = bookKindTags(book);
      const latest = book.latestChapterTitle ? `${t("Mới nhất")}: ${book.latestChapterTitle}` : "";
      const progress = book.durChapterTitle
        ? `${ge(book.lastCheckTime)} · ${book.durChapterTitle}`
        : `${ge(book.lastCheckTime)}`;
      return o("article", {
        key: book.bookUrl,
        class: le(["shelf-book", selectedNow ? "selected" : ""]),
        onClick: () => openBook(book)
      }, [
        selectMode.value ? o("input", {
          type: "checkbox",
          class: "shelf-checkbox",
          checked: selectedNow,
          "aria-label": `${t("Chọn")} ${book.name || ""}`,
          onClick: event => event.stopPropagation(),
          onChange: () => toggleSelect(book.bookUrl)
        }) : false,
        o("div", { class: "shelf-cover" }, [
          coverUrl(book) ? o("img", {
            src: coverUrl(book),
            alt: "",
            loading: "lazy",
            onError: event => { event.target.style.visibility = "hidden"; }
          }) : false,
          o("span", { class: "shelf-cover-badge" }, (Number(book.type || 0) & 64) ? t("Truyện tranh") : t("Tiểu thuyết"))
        ]),
        o("div", { class: "shelf-info" }, [
          o("div", { class: "shelf-book-top" }, [
            o("h3", { class: "shelf-name" }, book.name || ""),
            o("span", { class: "shelf-count-badge" }, book.totalChapterNum ? String(book.totalChapterNum) : "")
          ]),
          o("div", { class: "shelf-author" }, book.author || ""),
          latest ? o("div", { class: "shelf-latest" }, latest) : false,
          o("div", { class: "shelf-meta" }, progress),
          tags.length ? o("div", { class: "shelf-tags" }, tags.map(tag => o("span", { key: tag, class: "shelf-tag" }, tag))) : false
        ])
      ]);
    }

    function renderSelectionBar() {
      if (!selectMode.value) return false;
      const allSelected = filteredBooks.value.length > 0 && filteredBooks.value.every(book => selected.value.includes(book.bookUrl));
      return o("div", { class: "shelf-selection-bar" }, [
        o("span", { class: "shelf-selection-count" }, `${t("Đã chọn")}: ${selected.value.length}`),
        o("button", { type: "button", class: "shelf-btn", onClick: selectAllVisible }, allSelected ? t("Bỏ chọn tất cả") : t("Chọn tất cả")),
        userGroups.value.length ? o("button", { type: "button", class: "shelf-btn", disabled: !selected.value.length || buttonBusy.value, onClick: () => { modal.value = "move"; } }, [IconGroups(), o("span", null, t("Nhóm"))]) : false,
        o("button", { type: "button", class: "shelf-btn danger", disabled: !selected.value.length || buttonBusy.value, onClick: deleteSelected }, [IconDelete(), o("span", null, t("Xóa"))]),
        o("button", { type: "button", class: "shelf-btn", onClick: exitSelectMode }, t("Xong"))
      ]);
    }

    function renderList() {
      if (!ready.value && !shelf.value.length) return o("div", { class: "shelf-empty" }, t("Đang mở thư viện…"));
      if (failed.value) {
        return o("div", { class: "shelf-empty" }, [
          o("h2", null, t("Chưa kết nối được với thư viện")),
          o("p", null, t("Kiểm tra dịch vụ Web trên điện thoại rồi thử lại.")),
          o("button", { type: "button", class: "shelf-btn primary", onClick: refreshShelf }, [IconRefresh(), o("span", null, t("Thử lại"))])
        ]);
      }
      if (!filteredBooks.value.length) {
        const hasShelf = shelf.value.length > 0;
        return o("div", { class: "shelf-empty" }, [
          o("h2", null, hasShelf ? t("Không tìm thấy sách") : t("Giá sách đang trống")),
          o("p", null, hasShelf ? t("Thử một tên sách hoặc tác giả khác.") : t("Thêm sách trong ứng dụng để đọc tại đây.")),
          !hasShelf ? o("button", { type: "button", class: "shelf-btn primary", onClick: () => router.push("/discovery") }, t("Khám phá")) : false
        ]);
      }
      return o("div", { class: "shelf-list", "data-layout": currentLayout.value }, filteredBooks.value.map(renderBookCard));
    }

    function renderMenu() {
      if (!menuOpen.value) return false;
      const items = [
        { label: "Sách từ xa", icon: IconWifi, run: promptConnect },
        { label: "Nhập sách", icon: IconImport, run: chooseImportFile },
        { label: "Cập nhật chương", icon: IconRefresh, run: refreshAllChapters },
        { label: "Cài đặt bố cục", icon: IconLayout, run: () => openModal("layout") },
        { label: "Quản lý nhóm", icon: IconGroups, run: () => openModal("groups") },
        { label: "Thêm URL", icon: IconLink, run: () => openModal("url") },
        { label: "Chế độ chọn", icon: IconSelect, run: enterSelectMode },
        { label: "Quản lý giá sách", icon: IconShelf, run: () => openModal("manage") }
      ];
      return o(Q, null, [
        o("div", { class: "shelf-menu-backdrop", onClick: () => { menuOpen.value = false; } }),
        o("div", { class: "shelf-menu", role: "menu", onClick: event => event.stopPropagation() },
          items.map(item => o("button", {
            key: item.label,
            type: "button",
            role: "menuitem",
            class: "shelf-menu-item",
            onClick: item.run
          }, [item.icon(), o("span", null, t(item.label))]))
        )
      ]);
    }

    function renderLayoutModal() {
      if (modal.value !== "layout") return false;
      return o("div", { class: "shelf-modal-backdrop", onClick: closeModal }, [
        o("div", { class: "shelf-modal", role: "dialog", "aria-modal": "true", onClick: event => event.stopPropagation() }, [
          o("h2", null, t("Cài đặt bố cục")),
          o("p", { class: "shelf-modal-label" }, t("Chế độ xem")),
          o("div", { class: "shelf-option-row" }, [
            o("button", { type: "button", class: le(["shelf-option", currentLayout.value === "list" ? "active" : ""]), onClick: () => setLayout("list") }, [IconList(), o("span", null, t("Danh sách"))]),
            o("button", { type: "button", class: le(["shelf-option", currentLayout.value === "grid" ? "active" : ""]), onClick: () => setLayout("grid") }, [IconGrid(), o("span", null, t("Lưới"))])
          ]),
          o("p", { class: "shelf-modal-label" }, t("Mật độ hiển thị")),
          o("div", { class: "shelf-option-row" }, [
            o("button", { type: "button", class: le(["shelf-option", density.value === "normal" ? "active" : ""]), onClick: () => setDensity("normal") }, t("Tiêu chuẩn")),
            o("button", { type: "button", class: le(["shelf-option", density.value === "compact" ? "active" : ""]), onClick: () => setDensity("compact") }, t("Gọn"))
          ]),
          o("div", { class: "shelf-modal-actions" }, [
            o("button", { type: "button", class: "shelf-btn primary", onClick: closeModal }, t("Xong"))
          ])
        ])
      ]);
    }

    function renderGroupsModal() {
      if (modal.value !== "groups") return false;
      const hasServer = serverGroups.value.length > 0;
      const list = currentGroupList();
      const editing = editingGroup.value;
      const editingId = editing ? Number(editing.groupId) : 0;
      return o("div", { class: "shelf-sheet-backdrop", onClick: closeModal }, [
        o("div", { class: "shelf-sheet shelf-groups-sheet", role: "dialog", "aria-modal": "true", onClick: event => event.stopPropagation() }, [
          o("div", { class: "shelf-sheet-handle", "aria-hidden": "true" }),
          o("div", { class: "shelf-sheet-header" }, [
            o("button", {
              type: "button",
              class: "shelf-sheet-icon-btn back",
              style: editing ? null : { display: "none" },
              "aria-label": t("Quay lại"),
              title: t("Quay lại"),
              disabled: buttonBusy.value,
              onClick: closeEditGroup
            }, [IconBack()]),
            o("h2", null, editing ? (editingId > 0 ? t("Sửa nhóm") : t("Thêm nhóm")) : t("Quản lý nhóm")),
            o("button", {
              type: "button",
              class: "shelf-sheet-icon-btn add",
              style: editing ? { display: "none" } : null,
              "aria-label": t("Thêm nhóm"),
              title: t("Thêm nhóm"),
              disabled: buttonBusy.value,
              onClick: openAddGroup
            }, [IconAdd()])
          ]),
          o("div", { class: "shelf-group-edit", style: editing ? null : { display: "none" } }, [
            o("label", { class: "shelf-group-edit-label" }, t("Tên nhóm")),
            o("input", {
              class: "shelf-input",
              type: "text",
              value: editingName.value,
              placeholder: t("Tên nhóm"),
              maxlength: 60,
              onInput: event => { editingName.value = event.target.value; groupEditError.value = ""; },
              onKeydown: event => { if (event.key === "Enter") { event.preventDefault(); submitGroupEdit(); } }
            }),
            o("p", { class: "shelf-error", style: groupEditError.value ? null : { display: "none" } }, groupEditError.value),
            o("div", { class: "shelf-group-edit-actions" }, [
              o("button", {
                type: "button",
                class: "shelf-btn danger",
                style: editingId > 0 ? null : { display: "none" },
                disabled: buttonBusy.value,
                onClick: deleteEditGroup
              }, [IconDelete(), o("span", null, t("Xóa nhóm"))]),
              o("button", { type: "button", class: "shelf-btn primary", disabled: buttonBusy.value, onClick: submitGroupEdit }, t("Lưu"))
            ])
          ]),
          o("div", { class: le(["shelf-groups-grid", draggingGroupId.value ? "dragging" : ""]), style: editing ? { display: "none" } : null }, list.map(group => {
            const id = Number(group.groupId);
            const isSystem = id < 0;
            const systemLabel = isSystem ? groupSystemLabel(id) : "";
            const title = isSystem ? (group.groupName || systemLabel) : (group.groupName || String(id));
            const subtitle = isSystem && group.groupName ? systemLabel : "";
            const shown = groupEffectiveShow(group);
            const dragging = draggingGroupId.value === String(id);
            return o("div", {
              key: String(id),
              class: le(["shelf-group-card", dragging ? "dragging" : ""]),
              "data-group-id": String(id),
              onPointerdown: event => startGroupDrag(event, group, list),
              onContextmenu: event => event.preventDefault()
            }, [
              o("div", { class: "shelf-group-card-main" }, [
                o("div", { class: "shelf-group-card-text" }, [
                  id > 0 ? o("button", { type: "button", class: "shelf-group-title-btn", disabled: buttonBusy.value, title: t("Sửa nhóm"), onClick: () => openEditGroup(group) }, [
                    o("strong", { class: "shelf-group-title" }, title),
                    o("span", { class: "shelf-group-edit-icon" }, [IconEdit()])
                  ]) : o("div", { class: "shelf-group-title-wrap" }, [
                    o("strong", { class: "shelf-group-title" }, title)
                  ]),
                  subtitle ? o("span", { class: "shelf-group-subtitle" }, subtitle) : false
                ]),
                o("button", {
                  type: "button",
                  role: "switch",
                  class: le(["shelf-group-switch", shown ? "on" : ""]),
                  "aria-checked": shown ? "true" : "false",
                  "aria-label": `${t("Hiển thị")} ${title}`,
                  disabled: buttonBusy.value || id === -1,
                  onClick: event => { event.stopPropagation(); toggleGroupCard({ id, group, shown }); }
                }, [o("span", { class: "shelf-group-switch-knob" })])
              ])
            ]);
          }))
        ])
      ]);
    }

    function renderMoveModal() {
      if (modal.value !== "move") return false;
      return o("div", { class: "shelf-modal-backdrop", onClick: closeModal }, [
        o("div", { class: "shelf-modal", role: "dialog", "aria-modal": "true", onClick: event => event.stopPropagation() }, [
          o("h2", null, t("Chuyển nhóm")),
          o("p", { class: "shelf-modal-hint" }, `${t("Đã chọn")}: ${selected.value.length}`),
          userGroups.value.length ? o("div", { class: "shelf-groups-list" }, [
            o("button", { type: "button", class: "shelf-option shelf-group-option", disabled: buttonBusy.value, onClick: () => moveSelectedTo(0) }, t("Bỏ nhóm")),
            userGroups.value.map(group => o("button", {
              key: String(group.groupId),
              type: "button",
              class: "shelf-option shelf-group-option",
              disabled: buttonBusy.value,
              onClick: () => moveSelectedTo(Number(group.groupId))
            }, group.groupName || String(group.groupId)))
          ]) : o("p", { class: "shelf-modal-hint" }, t("Chưa có nhóm. Hãy thêm nhóm trong Quản lý nhóm.")),
          o("div", { class: "shelf-modal-actions" }, [
            o("button", { type: "button", class: "shelf-btn", onClick: closeModal }, t("Hủy"))
          ])
        ])
      ]);
    }

    function renderUrlModal() {
      if (modal.value !== "url") return false;
      return o("div", { class: "shelf-modal-backdrop", onClick: closeModal }, [
        o("div", { class: "shelf-modal", role: "dialog", "aria-modal": "true", onClick: event => event.stopPropagation() }, [
          o("h2", null, t("Thêm URL")),
          o("p", { class: "shelf-modal-hint" }, t("Dán địa chỉ sách (http hoặc https).")),
          o("input", {
            type: "url",
            class: "shelf-input",
            value: urlInput.value,
            placeholder: "https://...",
            onInput: event => { urlInput.value = event.target.value; }
          }),
          urlError.value ? o("p", { class: "shelf-error", role: "alert" }, urlError.value) : false,
          o("div", { class: "shelf-modal-actions" }, [
            o("button", { type: "button", class: "shelf-btn", onClick: closeModal }, t("Hủy")),
            o("button", { type: "button", class: "shelf-btn primary", disabled: buttonBusy.value, onClick: submitUrl }, buttonBusy.value ? t("Đang lưu…") : t("Thêm"))
          ])
        ])
      ]);
    }

    function renderManageModal() {
      if (modal.value !== "manage") return false;
      return o("div", { class: "shelf-modal-backdrop", onClick: closeModal }, [
        o("div", { class: "shelf-modal shelf-modal-wide", role: "dialog", "aria-modal": "true", onClick: event => event.stopPropagation() }, [
          o("h2", null, t("Quản lý giá sách")),
          shelf.value.length ? o("div", { class: "shelf-manage-list" }, shelf.value.map(book => o("div", { key: book.bookUrl, class: "shelf-modal-row shelf-manage-row" }, [
            o("div", { class: "shelf-manage-info" }, [
              o("strong", null, book.name || ""),
              o("span", { class: "shelf-manage-author" }, book.author || "")
            ]),
            o("button", {
              type: "button",
              class: "shelf-btn danger shelf-icon-text-btn",
              disabled: buttonBusy.value,
              onClick: () => deleteBooks([book])
            }, [IconDelete(), o("span", null, t("Xóa"))])
          ]))) : o("p", { class: "shelf-modal-hint" }, t("Giá sách đang trống")),
          o("div", { class: "shelf-modal-actions" }, [
            o("button", { type: "button", class: "shelf-btn primary", onClick: closeModal }, t("Xong"))
          ])
        ])
      ]);
    }

    return () => {
      const mainClass = ["shelf-page", density.value === "compact" ? "shelf-compact" : ""];
      return o("main", { class: le(mainClass), ref: shelfWrapper }, [
        renderHeader(),
        renderSearch(),
        renderChips(),
        renderSelectionBar(),
        busy.value ? o("div", { class: "shelf-busy", role: "status" }, busy.value) : false,
        renderList(),
        renderMenu(),
        renderLayoutModal(),
        renderGroupsModal(),
        renderUrlModal(),
        renderManageModal(),
        renderMoveModal()
      ].filter(Boolean));
    };
  }
});

export default Component;
