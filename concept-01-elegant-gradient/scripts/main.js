/* StartupHealer · new website design (client preview) — shared interactions for both concepts.
 * Front-end only: nothing leaves the browser. Integration points for the real website (to be confirmed):
 *   submitConsultation(data) / submitContact(data) → email, CRM or Google Sheet
 *   Login → the real account system */
(function () {
  "use strict";
  var d = document, body = d.body, root = d.documentElement, isStatic = root.classList.contains("static");
  var $ = function (s, r) { return (r || d).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || d).querySelectorAll(s)); };
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  function submitConsultation(data) { console.info("[design preview] consultation — not sent", data); return Promise.resolve(); }
  function submitContact(data) { console.info("[design preview] contact — not sent", data); return Promise.resolve(); }

  /* toast for placeholders (phone, WhatsApp, forgot password, sample articles …) */
  var toastEl = $(".toast"), toastT;
  function toast(msg) { if (!toastEl) return; toastEl.textContent = msg; toastEl.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(function () { toastEl.classList.remove("show"); }, 3200); }
  d.addEventListener("click", function (e) { var a = e.target.closest("[data-placeholder]"); if (a) { e.preventDefault(); toast(a.getAttribute("data-placeholder")); } });

  /* header dropdowns: hover on desktop, click/keyboard everywhere */
  var dds = $$("[data-dd]");
  function closeDD(except) { dds.forEach(function (x) { if (x !== except) { x.classList.remove("open"); $(".dd-btn", x).setAttribute("aria-expanded", "false"); } }); }
  dds.forEach(function (dd) {
    var btn = $(".dd-btn", dd), t;
    function open() { clearTimeout(t); closeDD(dd); dd.classList.add("open"); btn.setAttribute("aria-expanded", "true"); }
    function close() { t = setTimeout(function () { dd.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); }, 140); }
    dd.addEventListener("mouseenter", open); dd.addEventListener("mouseleave", close);
    btn.addEventListener("click", function (e) { e.preventDefault(); if (dd.classList.contains("open")) { dd.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); } else open(); });
  });
  d.addEventListener("click", function (e) { if (!e.target.closest("[data-dd]")) closeDD(); });

  var hd = $("[data-header]");
  function onScroll() { if (hd) hd.classList.toggle("scrolled", window.scrollY > 8); }
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

  /* mobile drawer */
  var burger = $(".burger"), drawer = $("#drawer");
  function setDrawer(open) {
    body.classList.toggle("dr-open", open);
    if (burger) burger.setAttribute("aria-expanded", String(open));
    if (drawer) drawer.setAttribute("aria-hidden", String(!open));
    if (open && drawer) { var f = $("a,button", drawer); if (f) f.focus(); }
  }
  if (burger) burger.addEventListener("click", function () { setDrawer(!body.classList.contains("dr-open")); });
  $$("[data-close-drawer]").forEach(function (x) { x.addEventListener("click", function () { setDrawer(false); }); });
  $$(".dr-tog").forEach(function (b) { b.addEventListener("click", function () { var sub = d.getElementById(b.getAttribute("aria-controls")), on = b.getAttribute("aria-expanded") !== "true"; b.setAttribute("aria-expanded", String(on)); sub.classList.toggle("open", on); }); });
  $$(".drawer a").forEach(function (a) { a.addEventListener("click", function () { setDrawer(false); }); });

  /* popups: ONE consultation popup (every [data-consult]) + the login popup ([data-login]) */
  var cModal = $("#consult-modal"), lModal = $("#login-modal"), current = null, lastFocus = null;
  function resetForm(form) { form.reset(); form.classList.remove("has-err"); $$(".bad", form).forEach(function (x) { x.classList.remove("bad"); }); }
  function openModal(m, service) {
    if (current) closeModal(true);
    setDrawer(false); closeDD(); lastFocus = d.activeElement;
    m.classList.remove("done");
    var form = $("form", m); resetForm(form);
    if (service && form.elements.service) {
      var sel = form.elements.service;
      for (var i = 0; i < sel.options.length; i++) if (sel.options[i].text === service) { sel.selectedIndex = i; break; }
    }
    m.classList.add("open"); m.setAttribute("aria-hidden", "false"); body.style.overflow = "hidden"; current = m;
    setTimeout(function () { var f = $("input", m); if (f) f.focus(); }, 60);
  }
  function closeModal(silent) {
    if (!current) return;
    current.classList.remove("open"); current.setAttribute("aria-hidden", "true"); body.style.overflow = ""; current = null;
    if (!silent && lastFocus) lastFocus.focus();
  }
  d.addEventListener("click", function (e) {
    var c = e.target.closest("[data-consult]"); if (c) { e.preventDefault(); openModal(cModal, c.getAttribute("data-service")); return; }
    var l = e.target.closest("[data-login]"); if (l) { e.preventDefault(); openModal(lModal); return; }
    if (e.target.closest("[data-md-close]")) closeModal();
  });
  d.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { if (current) return closeModal(); if (body.classList.contains("dr-open")) setDrawer(false); closeDD(); }
    if (e.key === "Tab" && current) {
      var f = $$("a[href],button,input,select,textarea", current).filter(function (x) { return x.offsetParent !== null; });
      if (!f.length) return;
      if (e.shiftKey && d.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && d.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });

  /* validation */
  var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  function digits(v) { var n = String(v).replace(/\D/g, ""); if (n.length === 12 && n.indexOf("91") === 0) n = n.slice(2); if (n.length === 11 && n[0] === "0") n = n.slice(1); return n; }
  function validField(el) {
    if (el.type === "checkbox") return !el.required || el.checked;
    var v = el.value.trim();
    if (el.required && !v) return false;
    if (v && el.type === "email") return EMAIL.test(v);
    if (v && el.hasAttribute("data-phone")) return /^\d{10}$/.test(digits(v));
    return true;
  }
  function validate(form) {
    var ok = true;
    $$("input,select,textarea", form).forEach(function (el) {
      if (!el.name) return;
      var good = validField(el), wrap = el.closest(".fld"); if (wrap) wrap.classList.toggle("bad", !good);
      if (!good) ok = false;
    });
    form.classList.toggle("has-err", !ok);
    if (!ok) { var b = $(".bad input,.bad select,.bad textarea", form); if (b) b.focus(); }
    return ok;
  }
  $$("form[data-form]").forEach(function (form) {
    function clear(e) { var w = e.target.closest(".bad"); if (w && validField(e.target)) w.classList.remove("bad"); if (!$(".bad", form)) form.classList.remove("has-err"); }
    form.addEventListener("input", clear); form.addEventListener("change", clear);
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!validate(form)) return;
      var data = {}; new FormData(form).forEach(function (v, k) { data[k] = k === "phone" ? digits(v) : v; });
      var kind = form.getAttribute("data-form");
      if (kind === "consult") submitConsultation(data).then(function () { cModal.classList.add("done"); });
      else if (kind === "contact") submitContact(data).then(function () { form.classList.add("sent"); form.reset(); });
      else if (kind === "login") toast("Design preview — login is not connected to an account system.");
    });
  });
  $$("[data-pw]").forEach(function (b) { b.addEventListener("click", function () { var i = b.parentNode.querySelector("input"), show = i.type === "password"; i.type = show ? "text" : "password"; b.setAttribute("aria-label", show ? "Hide password" : "Show password"); }); });

  /* contact.html?topic=partnership → preselect the topic ("Become a Partner") */
  var topic = (location.search.match(/[?&]topic=([^&]+)/) || [])[1], ts = $("#ct-topic");
  if (topic && ts) ts.value = decodeURIComponent(topic);

  /* FAQ accordion — smooth open/close (grid-rows animation in CSS), all closed by default */
  $$("[data-acc] .acc-b").forEach(function (b) {
    b.addEventListener("click", function () {
      var open = b.getAttribute("aria-expanded") !== "true";
      b.setAttribute("aria-expanded", String(open));
      b.closest(".acc-i").classList.toggle("open", open);
    });
  });

  /* Services page: sticky category tabs — highlight the category in view, keep the active tab visible */
  var tabs = $$("[data-tab]");
  if (tabs.length) {
    var secs = tabs.map(function (t) { return d.getElementById(t.getAttribute("data-tab")); });
    var nav = $(".cat-nav");
    var setActive = function () {
      var off = (hd ? hd.offsetHeight : 0) + (nav ? nav.offsetHeight : 0) + 40, idx = -1;
      secs.forEach(function (s, i) { if (s && s.getBoundingClientRect().top - off <= 0) idx = i; });
      var last = secs[secs.length - 1]; if (last && last.getBoundingClientRect().bottom - off < 0) idx = -1;
      tabs.forEach(function (t, i) {
        var on = i === idx; t.classList.toggle("on", on);
        if (on) { t.setAttribute("aria-current", "true"); var ul = t.closest("ul"); if (ul && ul.scrollWidth > ul.clientWidth) ul.scrollTo({ left: t.offsetLeft - 16, behavior: reduce ? "auto" : "smooth" }); }
        else t.removeAttribute("aria-current");
      });
      if (nav) nav.classList.toggle("stuck", nav.getBoundingClientRect().top <= (hd ? hd.offsetHeight : 0) + 1);
    };
    window.addEventListener("scroll", setActive, { passive: true }); window.addEventListener("resize", setActive); setActive();
  }

  /* scroll reveal + counters */
  function fmt(el, v) { el.textContent = v.toFixed(+el.getAttribute("data-dec") || 0) + (el.getAttribute("data-suffix") || ""); }
  function count(el) {
    var to = parseFloat(el.getAttribute("data-count")); if (isStatic || reduce) return fmt(el, to);
    var t0 = null; (function step(t) { if (!t0) t0 = t; var k = Math.min(1, (t - t0) / 1400); fmt(el, to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); })(performance.now());
  }
  var rv = $$(".rv"), cn = $$("[data-count]");
  if (isStatic || reduce || !("IntersectionObserver" in window)) {
    rv.forEach(function (x) { x.classList.add("in"); });
  } else {
    cn.forEach(function (x) { fmt(x, 0); });
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (!en.isIntersecting) return; var t = en.target; io.unobserve(t); if (t.hasAttribute("data-count")) count(t); else t.classList.add("in"); });
    }, { rootMargin: "0px 0px -6% 0px", threshold: 0.06 });
    rv.concat(cn).forEach(function (x) { io.observe(x); });
  }
})();
