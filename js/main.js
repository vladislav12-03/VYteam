(function () {
  "use strict";
  var KEY = "vyteam-lang";
  var T = window.TRANSLATIONS;
  var root = document.documentElement;
  var buttons = document.querySelectorAll("[data-lang]");
  var nodes = document.querySelectorAll("[data-i18n]");
  var desc = document.querySelector('meta[name="description"]');
  var lang = "en";

  try {
    var saved = localStorage.getItem(KEY);
    if (saved && T[saved]) lang = saved;
  } catch (e) { /* storage unavailable */ }

  function render(l) {
    var d = T[l];
    nodes.forEach(function (n) {
      var v = d[n.getAttribute("data-i18n")];
      if (v !== undefined) n.textContent = v;
    });
    buttons.forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === l));
    });
    root.lang = l;
    document.title = d.docTitle;
    if (desc) desc.setAttribute("content", d.docDesc);
  }

  function setLang(l, animate) {
    if (!T[l]) return;
    lang = l;
    try { localStorage.setItem(KEY, l); } catch (e) {}
    if (!animate) { render(l); return; }
    root.classList.add("switching");
    setTimeout(function () {
      render(l);
      root.classList.remove("switching");
    }, 160);
  }

  buttons.forEach(function (b) {
    b.addEventListener("click", function () {
      var l = b.getAttribute("data-lang");
      if (l !== lang) setLang(l, true);
    });
  });

  render(lang);
})();
