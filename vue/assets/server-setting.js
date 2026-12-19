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

  function applySystemLanguage() {
    try {
      var sys = String((navigator.language || navigator.userLanguage || "vi")).toLowerCase();
      var lang = sys.indexOf("zh") === 0 ? "zh" : sys.indexOf("en") === 0 ? "en" : "vi";
      localStorage.setItem("legado_ui_language_v1", lang);
    } catch (e) {}
  }

  applySystemLanguage();
})();
