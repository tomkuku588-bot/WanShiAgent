(function () {
  var storageKey = "wanshi-agent-language";
  var root = document.documentElement;
  var switches = Array.prototype.slice.call(document.querySelectorAll("[data-lang-switch]"));

  function resolveLanguage(value) {
    return value === "en" ? "en" : "zh";
  }

  function applyLanguage(language) {
    var nextLanguage = resolveLanguage(language);
    root.setAttribute("data-lang", nextLanguage);
    root.setAttribute("lang", nextLanguage === "en" ? "en" : "zh-CN");
    switches.forEach(function (button) {
      button.setAttribute("aria-pressed", String(button.getAttribute("data-lang-switch") === nextLanguage));
    });
  }

  function getInitialLanguage() {
    try {
      var saved = window.localStorage.getItem(storageKey);
      if (saved) {
        return saved;
      }
    } catch (error) {
      return "zh";
    }

    return "zh";
  }

  switches.forEach(function (button) {
    button.addEventListener("click", function () {
      var language = resolveLanguage(button.getAttribute("data-lang-switch"));
      try {
        window.localStorage.setItem(storageKey, language);
      } catch (error) {
        // Language switching still works for this page when storage is unavailable.
      }
      applyLanguage(language);
    });
  });

  applyLanguage(getInitialLanguage());
}());
