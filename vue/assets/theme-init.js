// Apply the local palette before Vue or authentication starts (CSP-safe external script).
(() => {
  const colors = { eink: '#ffffff', light: '#f5f7f8', dark: '#13191e', oled: '#000000', paper: '#ece4d5', gray: '#dfe3e5' }
  let mode = 'system'
  try { mode = localStorage.getItem('legado_ui_theme_v1') || mode } catch {}
  try {
    const layout = localStorage.getItem('legado_ui_layout_v1')
    const accent = localStorage.getItem('legado_ui_accent_v1')
    document.documentElement.dataset.layout = ['standard', 'flat', 'compact'].includes(layout) ? layout : 'standard'
    document.documentElement.dataset.accent = ['theme', 'moss', 'ink', 'amber'].includes(accent) ? accent : 'theme'
  } catch {}
  if (!(mode in colors)) mode = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  document.documentElement.dataset.theme = mode
  document.documentElement.style.backgroundColor = colors[mode]
  document.documentElement.style.colorScheme = mode === 'dark' || mode === 'oled' ? 'dark' : 'light'
})()

// Ensure JSON request bodies are decoded as UTF-8 by the Android HTTP server.
;(() => {
  const fixType = value => {
    if (typeof value !== "string") return value;
    if (/^application\/json(?:\s*;|$)/i.test(value) && !/charset=/i.test(value)) return "application/json; charset=utf-8";
    return value;
  };
  const xhrProto = window.XMLHttpRequest && XMLHttpRequest.prototype;
  if (xhrProto && xhrProto.setRequestHeader && !xhrProto.__legadoUtf8) {
    const original = xhrProto.setRequestHeader;
    xhrProto.setRequestHeader = function (name, value) {
      if (String(name).toLowerCase() === "content-type") value = fixType(value);
      return original.call(this, name, value);
    };
    xhrProto.__legadoUtf8 = true;
  }
  if (window.fetch && !window.fetch.__legadoUtf8) {
    const originalFetch = window.fetch;
    const patchHeaders = headers => {
      if (!headers) return headers;
      if (typeof Headers !== "undefined" && headers instanceof Headers) {
        const current = headers.get("Content-Type");
        const next = fixType(current);
        if (next !== current) headers.set("Content-Type", next);
        return headers;
      }
      if (Array.isArray(headers)) {
        return headers.map(pair => String(pair[0]).toLowerCase() === "content-type" ? [pair[0], fixType(pair[1])] : pair);
      }
      if (typeof headers === "object") {
        const copy = {};
        for (const key of Object.keys(headers)) {
          copy[key] = String(key).toLowerCase() === "content-type" ? fixType(headers[key]) : headers[key];
        }
        return copy;
      }
      return headers;
    };
    const wrappedFetch = function (input, init) {
      if (init && init.headers) init = Object.assign({}, init, { headers: patchHeaders(init.headers) });
      return originalFetch.call(this, input, init);
    };
    wrappedFetch.__legadoUtf8 = true;
    window.fetch = wrappedFetch;
  }
})();
