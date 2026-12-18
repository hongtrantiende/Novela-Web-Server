(function () {
  var KEY = "remoteUrl";
  var DEFAULT_SERVER = "http://192.168.5.35:1122/";

  function normalize(value) {
    try {
      var url = new URL(String(value || "").trim());
      if (url.protocol !== "http:" && url.protocol !== "https:") return null;
      if (!url.pathname.endsWith("/")) url.pathname += "/";
      return url.toString();
    } catch (e) {
      return null;
    }
  }

  function isLocalHost(hostname) {
    if (!hostname) return true;
    if (hostname === "localhost" || hostname === "127.0.0.1" || hostname === "[::1]") return true;
    if (/^10\./.test(hostname) || /^192\.168\./.test(hostname)) return true;
    return /^172\.(1[6-9]|2\d|3[01])\./.test(hostname);
  }

  function readQueryServer() {
    try {
      var params = new URLSearchParams(location.search);
      return normalize(params.get("server") || params.get("url"));
    } catch (e) {
      return null;
    }
  }

  function currentServer() {
    try {
      return localStorage.getItem(KEY) || (isLocalHost(location.hostname) ? location.origin + "/" : DEFAULT_SERVER);
    } catch (e) {
      return DEFAULT_SERVER;
    }
  }

  try {
    var queryServer = readQueryServer();
    if (queryServer) localStorage.setItem(KEY, queryServer);
    else if (!localStorage.getItem(KEY) && !isLocalHost(location.hostname)) localStorage.setItem(KEY, DEFAULT_SERVER);
  } catch (e) {}

  function injectSetting() {
    var pop = document.querySelector(".service-settings-popover");
    if (!pop || pop.querySelector(".server-address-setting")) return;

    var section = document.createElement("section");
    section.className = "settings-group server-address-setting";
    section.style.cssText = "display:block;min-width:0;margin:0 0 8px;padding:8px 10px;border:var(--border-ui);border-radius:var(--radius-control);";

    var title = document.createElement("h3");
    title.textContent = "Máy chủ";
    title.style.cssText = "color:var(--muted);font-size:12px;font-weight:650;margin:0 0 4px;";
    section.appendChild(title);

    var label = document.createElement("label");
    label.style.cssText = "display:block;font-size:13px;color:var(--ink);";
    var caption = document.createElement("span");
    caption.textContent = "Địa chỉ máy chủ";
    caption.style.cssText = "display:block;margin-bottom:4px;";
    label.appendChild(caption);

    var input = document.createElement("input");
    input.type = "url";
    input.value = currentServer();
    input.placeholder = DEFAULT_SERVER;
    input.spellcheck = false;
    input.autocomplete = "off";
    input.style.cssText = "box-sizing:border-box;width:100%;min-width:0;height:36px;padding:6px 8px;border:var(--border-ui);border-radius:8px;background:var(--page);color:var(--ink);font:inherit;";
    label.appendChild(input);
    section.appendChild(label);

    var row = document.createElement("div");
    row.style.cssText = "display:flex;align-items:center;gap:8px;margin-top:8px;";

    var button = document.createElement("button");
    button.type = "button";
    button.textContent = "Lưu và kết nối";
    button.style.cssText = "flex:1;min-height:34px;padding:6px 10px;border:0;border-radius:8px;background:var(--accent);color:var(--surface);font:inherit;font-weight:600;cursor:pointer;";
    row.appendChild(button);

    var status = document.createElement("span");
    status.style.cssText = "font-size:12px;color:#c0392b;";
    row.appendChild(status);
    section.appendChild(row);

    function save() {
      var value = normalize(input.value);
      if (!value) {
        status.textContent = "Địa chỉ không hợp lệ";
        return;
      }
      try {
        if (value === location.origin + "/" && isLocalHost(location.hostname)) localStorage.removeItem(KEY);
        else localStorage.setItem(KEY, value);
      } catch (e) {}
      location.reload();
    }

    button.addEventListener("click", save);
    input.addEventListener("keydown", function (event) {
      if (event.key === "Enter") {
        event.preventDefault();
        save();
      }
    });

    var firstSection = pop.querySelector("section");
    if (firstSection && firstSection.parentNode) {
      firstSection.parentNode.insertBefore(section, firstSection);
    } else {
      pop.appendChild(section);
    }
  }

  function start() {
    injectSetting();
    var observer = new MutationObserver(injectSetting);
    observer.observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
