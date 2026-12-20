// Runs before the page draws, so visitors see their theme straight away
// instead of a flash of light mode. Dark is the default; only a theme picked
// with the toggle (stored under "theme-preference") changes it.
(function () {
  var theme = "dark";
  try {
    if (localStorage.getItem("theme-preference") === "light") theme = "light";
  } catch (e) {
    // storage unavailable; keep the default
  }
  document.documentElement.setAttribute("data-theme", theme);
})();
