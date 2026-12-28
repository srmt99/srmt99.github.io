// Mobile nav toggle + footer year. Defensive: pages may differ.
(function () {
  // Floating navbar: past 100px of scroll the header slab fades out
  // and the controls spread to the viewport edges; near the top the
  // contained bar returns.
  var header = document.querySelector(".site-header");
  if (header) {
    var updateHeader = function () {
      header.classList.toggle("is-floating", window.scrollY > 100);
    };
    window.addEventListener("scroll", updateHeader, { passive: true });
    updateHeader();
  }

  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  var yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Day/night toggle. No saved choice and no data-theme attribute means
  // "follow the OS" (handled in CSS); clicking sets an explicit theme.
  var themeToggle = document.getElementById("theme-toggle");
  var darkQuery = window.matchMedia("(prefers-color-scheme: dark)");

  function effectiveTheme() {
    var explicit = document.documentElement.dataset.theme;
    if (explicit === "dark" || explicit === "light") return explicit;
    return darkQuery.matches ? "dark" : "light";
  }

  function syncThemeToggle() {
    if (!themeToggle) return;
    themeToggle.setAttribute("aria-checked", String(effectiveTheme() === "dark"));
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      var next = effectiveTheme() === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = next;
      try {
        localStorage.setItem("srmt-theme", next);
      } catch (e) { /* preference just won't persist */ }
      syncThemeToggle();
    });
  }

  if (darkQuery.addEventListener) {
    darkQuery.addEventListener("change", function () {
      if (!document.documentElement.dataset.theme) syncThemeToggle();
    });
  }
  syncThemeToggle();

  // Current-role duration labels (data-present-start): whole months
  // (YYYY-MM-DD) to today so current-role durations stay up to date.
  document.querySelectorAll("[data-present-start]").forEach(function (el) {
    var start = new Date(el.getAttribute("data-present-start") + "T00:00:00");
    if (isNaN(start)) return;
    var now = new Date();
    var months = (now.getFullYear() - start.getFullYear()) * 12 + (now.getMonth() - start.getMonth());
    if (now.getDate() < start.getDate()) months--;
    if (months < 0) months = 0;
    el.textContent = months + "mo";
  });
})();
