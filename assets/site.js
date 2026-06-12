/* ============================================================
   G&H Detailing — shared behaviour
   ============================================================ */
(function () {
  "use strict";

  /* ---------- Mobile nav ---------- */
  function initNav() {
    var nav = document.querySelector(".nav");
    if (!nav) return;
    var toggle = nav.querySelector(".nav-toggle");
    if (toggle) {
      toggle.addEventListener("click", function () {
        nav.classList.toggle("open");
        toggle.setAttribute("aria-expanded", nav.classList.contains("open"));
      });
    }
    nav.querySelectorAll(".nav-links a").forEach(function (a) {
      a.addEventListener("click", function () { nav.classList.remove("open"); });
    });
  }

  /* ---------- Scroll reveal ---------- */
  function initReveal() {
    var els = document.querySelectorAll(".reveal");
    if (!els.length || !("IntersectionObserver" in window)) {
      els.forEach(function (e) { e.classList.add("in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    els.forEach(function (e) { io.observe(e); });
  }

  /* ---------- Before / After sliders ---------- */
  function setPos(ba, pct) {
    pct = Math.max(2, Math.min(98, pct));
    ba.style.setProperty("--pos", pct + "%");
  }
  function initSliders(scope) {
    (scope || document).querySelectorAll(".ba").forEach(function (ba) {
      if (ba.dataset.baInit) return;
      ba.dataset.baInit = "1";
      setPos(ba, parseFloat(ba.dataset.start || "50"));
      var dragging = false;
      function fromEvent(e) {
        var rect = ba.getBoundingClientRect();
        var x = e.clientX - rect.left;
        setPos(ba, (x / rect.width) * 100);
      }
      function down(e) {
        if (e.target.closest(".ba-expand")) return;
        dragging = true;
        ba.setPointerCapture(e.pointerId);
        fromEvent(e);
      }
      function move(e) { if (dragging) fromEvent(e); }
      function up(e) { dragging = false; try { ba.releasePointerCapture(e.pointerId); } catch(err) {} }
      ba.addEventListener("pointerdown", down);
      ba.addEventListener("pointermove", move);
      ba.addEventListener("pointerup", up);
      ba.addEventListener("pointercancel", up);
      // keyboard
      ba.setAttribute("tabindex", "0");
      ba.addEventListener("keydown", function (e) {
        var cur = parseFloat(getComputedStyle(ba).getPropertyValue("--pos")) || 50;
        if (e.key === "ArrowLeft") { setPos(ba, cur - 4); e.preventDefault(); }
        if (e.key === "ArrowRight") { setPos(ba, cur + 4); e.preventDefault(); }
      });
    });
  }

  /* ---------- Gallery filter ---------- */
  function initFilter() {
    var chips = document.querySelectorAll("[data-filter]");
    if (!chips.length) return;
    var items = document.querySelectorAll("[data-cat]");
    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        chips.forEach(function (c) { c.classList.remove("active"); });
        chip.classList.add("active");
        var f = chip.dataset.filter;
        items.forEach(function (it) {
          var show = f === "all" || it.dataset.cat.split(" ").indexOf(f) > -1;
          it.style.display = show ? "" : "none";
        });
      });
    });
  }

  /* ---------- Lightbox ---------- */
  function initLightbox() {
    var lb = document.getElementById("lightbox");
    if (!lb) return;
    var inner = lb.querySelector(".lightbox-inner");
    function open(html) {
      inner.innerHTML = html;
      lb.classList.add("open");
      document.body.style.overflow = "hidden";
      initSliders(inner);
    }
    document.querySelectorAll("[data-expand]").forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        var tile = btn.closest(".gtile");
        if (!tile) return;
        open(tile.innerHTML);
      });
      btn.addEventListener("pointerdown", function (e) { e.stopPropagation(); });
    });
    function close() { lb.classList.remove("open"); document.body.style.overflow = ""; inner.innerHTML = ""; }
    lb.addEventListener("click", function (e) { if (e.target === lb) close(); });
    lb.querySelector(".lightbox-close").addEventListener("click", close);
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && lb.classList.contains("open")) close(); });
  }

  /* ---------- Contact form ---------- */
  function initForm() {
    var form = document.getElementById("contactForm");
    if (!form) return;
    var success = document.getElementById("formSuccess");

    function validateField(f) {
      var input = f.querySelector("input,select,textarea");
      if (!input || !input.required) return true;
      var ok = input.value.trim() !== "";
      if (ok && input.type === "email") ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim());
      f.classList.toggle("invalid", !ok);
      return ok;
    }
    form.querySelectorAll(".field").forEach(function (f) {
      var input = f.querySelector("input,select,textarea");
      if (!input) return;
      input.addEventListener("blur", function () { if (f.classList.contains("invalid")) validateField(f); });
      input.addEventListener("input", function () { if (f.classList.contains("invalid")) validateField(f); });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = true, first = null;
      form.querySelectorAll(".field").forEach(function (f) {
        if (!validateField(f)) { ok = false; if (!first) first = f; }
      });
      if (!ok) { if (first) first.querySelector("input,select,textarea").focus(); return; }
      var btn = form.querySelector("[type=submit]");
      btn.disabled = true; btn.textContent = "Sending…";
      // TODO: Replace setTimeout with a real fetch() POST to your Google Apps Script endpoint:
      // fetch("YOUR_APPS_SCRIPT_URL", { method: "POST", body: new FormData(form) })
      //   .then(function() { showSuccess(); })
      //   .catch(function() { btn.disabled = false; btn.textContent = "Send Request"; });
      setTimeout(function () {
        form.style.display = "none";
        if (success) success.classList.add("show");
        window.scrollTo({ top: form.getBoundingClientRect().top + window.scrollY - 120, behavior: "smooth" });
      }, 700);
    });

    // Pre-select service from ?service=
    var params = new URLSearchParams(location.search);
    var svc = params.get("service");
    if (svc) {
      var sel = form.querySelector("#service");
      if (sel) { Array.from(sel.options).forEach(function (o) { if (o.value.toLowerCase() === svc.toLowerCase()) sel.value = o.value; }); }
    }
  }

  /* ---------- Tweaks ---------- */
  var TW = { theme: "dark", font: "oswald", hero: "split" };
  function readTweaks() {
    try {
      TW.theme = localStorage.getItem("ghTheme") || TW.theme;
      TW.font = localStorage.getItem("ghFont") || TW.font;
      TW.hero = localStorage.getItem("ghHero") || TW.hero;
    } catch (e) {}
  }
  function applyTheme() { document.documentElement.setAttribute("data-theme", TW.theme); }
  function applyFont() { document.documentElement.setAttribute("data-font", TW.font); }
  function applyHero() {
    var variants = document.querySelectorAll(".hero-variant");
    if (!variants.length) return;
    variants.forEach(function (v) { v.classList.toggle("show", v.dataset.hero === TW.hero); });
  }
  function persist(key, val) {
    try { localStorage.setItem(key, val); } catch (e) {}
    var edits = {};
    if (key === "ghTheme") edits.theme = val;
    if (key === "ghFont") edits.font = val;
    if (key === "ghHero") edits.hero = val;
    try { window.parent.postMessage({ type: "__edit_mode_set_keys", edits: edits }, "*"); } catch (e) {}
  }

  function buildPanel() {
    var hasHero = document.querySelectorAll(".hero-variant").length > 0;
    var panel = document.createElement("div");
    panel.id = "tweaks";
    panel.innerHTML =
      '<div class="tw-head"><b>Tweaks</b><button class="tw-close" aria-label="Close">✕</button></div>' +
      '<div class="tw-body">' +
        '<div class="tw-group" data-tw="theme"><span>Theme</span><div class="tw-seg">' +
          '<button data-val="dark">Dark</button><button data-val="light">Light</button></div></div>' +
        (hasHero ? '<div class="tw-group" data-tw="hero"><span>Hero layout</span><div class="tw-list">' +
          '<button data-val="split">Split editorial <em class="smp">01</em></button>' +
          '<button data-val="centered">Centered statement <em class="smp">02</em></button>' +
          '<button data-val="showcase">Showcase first <em class="smp">03</em></button>' +
          '</div></div>' : '') +
        '<div class="tw-group" data-tw="font"><span>Typography</span><div class="tw-list">' +
          '<button data-val="oswald">Oswald <em class="smp" style="font-family:Oswald">Aa</em></button>' +
          '<button data-val="anton">Anton <em class="smp" style="font-family:Anton">Aa</em></button>' +
          '<button data-val="archivo">Archivo <em class="smp" style="font-family:Archivo;font-weight:800">Aa</em></button>' +
          '</div></div>' +
      '</div>';
    document.body.appendChild(panel);

    function sync() {
      panel.querySelectorAll('[data-tw=theme] button').forEach(function (b) { b.classList.toggle("on", b.dataset.val === TW.theme); });
      panel.querySelectorAll('[data-tw=font] button').forEach(function (b) { b.classList.toggle("on", b.dataset.val === TW.font); });
      panel.querySelectorAll('[data-tw=hero] button').forEach(function (b) { b.classList.toggle("on", b.dataset.val === TW.hero); });
    }
    panel.querySelectorAll('[data-tw=theme] button').forEach(function (b) {
      b.addEventListener("click", function () { TW.theme = b.dataset.val; applyTheme(); persist("ghTheme", TW.theme); sync(); });
    });
    panel.querySelectorAll('[data-tw=font] button').forEach(function (b) {
      b.addEventListener("click", function () { TW.font = b.dataset.val; applyFont(); persist("ghFont", TW.font); sync(); });
    });
    panel.querySelectorAll('[data-tw=hero] button').forEach(function (b) {
      b.addEventListener("click", function () { TW.hero = b.dataset.val; applyHero(); persist("ghHero", TW.hero); sync(); });
    });
    panel.querySelector(".tw-close").addEventListener("click", function () {
      panel.classList.remove("show");
      try { window.parent.postMessage({ type: "__edit_mode_dismissed" }, "*"); } catch (e) {}
    });
    sync();
    return panel;
  }

  function initTweaks() {
    var panel = buildPanel();
    window.addEventListener("message", function (e) {
      var t = e.data && e.data.type;
      if (t === "__activate_edit_mode") panel.classList.add("show");
      if (t === "__deactivate_edit_mode") panel.classList.remove("show");
    });
    try { window.parent.postMessage({ type: "__edit_mode_available" }, "*"); } catch (e) {}
  }

  /* ---------- Boot ---------- */
  function boot() {
    readTweaks();
    applyTheme(); applyFont(); applyHero();
    initNav(); initReveal(); initSliders(document); initFilter(); initLightbox(); initForm(); initTweaks();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
