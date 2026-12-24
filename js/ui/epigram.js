/* Post-it rosa dell'epigramma: si apre solo cliccando (o toccando) il titolo,
   oppure con Invio/Spazio da tastiera; si chiude con ×, Esc o clic fuori.
   Le parole sono collegate in entrambe le direzioni: greco ↔ italiano. */
window.Saffo = window.Saffo || {};

Saffo.epigram = (function () {
  "use strict";

  var wrapper, trigger, note, closeBtn, greekEl, italEl;
  var openState = false, active = null;

  function eachPart(parts, kind) {
    var frag = document.createDocumentFragment();
    parts.forEach(function (p) {
      if (p.k == null) {
        var span = document.createElement("span");
        span.className = "plain";
        span.textContent = p.t;
        frag.appendChild(span);
        return;
      }
      if (kind === "el") {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "tok tok--postit";
        b.dataset.k = String(p.k);
        b.setAttribute("aria-pressed", "false");
        b.lang = "grc";
        b.textContent = p.t;
        frag.appendChild(b);
      } else {
        var s = document.createElement("span");
        s.className = "w";
        s.dataset.k = String(p.k);
        s.textContent = p.t;
        frag.appendChild(s);
      }
    });
    return frag;
  }

  function applySelection(k) {
    note.querySelectorAll(".tok--postit, .w").forEach(function (n) {
      n.classList.remove("is-on");
      if (n.hasAttribute("aria-pressed")) n.setAttribute("aria-pressed", "false");
    });
    active = k == null ? null : String(k);
    if (active == null) return;
    note.querySelectorAll('.tok--postit[data-k="' + active + '"]').forEach(function (t) {
      t.classList.add("is-on");
      t.setAttribute("aria-pressed", "true");
    });
    note.querySelectorAll('.w[data-k="' + active + '"]').forEach(function (t) {
      t.classList.add("is-on");
    });
  }

  function toggle(k) {
    var key = String(k);
    if (active === key) applySelection(null);
    else applySelection(key);
  }

  function open() {
    openState = true;
    note.classList.add("is-open");
    note.removeAttribute("inert");
    note.setAttribute("aria-hidden", "false");
    trigger.setAttribute("aria-expanded", "true");
  }

  function close() {
    openState = false;
    applySelection(null);
    note.classList.remove("is-open");
    note.setAttribute("inert", "");
    note.setAttribute("aria-hidden", "true");
    trigger.setAttribute("aria-expanded", "false");
  }

  function focusTrigger() {
    try { trigger.focus({ preventScroll: true }); } catch (e) { trigger.focus(); }
  }

  function init() {
    wrapper = document.getElementById("hero-title-wrap");
    trigger = document.getElementById("title-trigger");
    note = document.getElementById("epigram-note");
    closeBtn = document.getElementById("epigram-close");
    greekEl = document.getElementById("epigram-greek");
    italEl = document.getElementById("epigram-italian");
    if (!wrapper || !trigger || !note) return;

    var d = Saffo.data.epigram;
    greekEl.appendChild(eachPart(d.greek, "el"));
    italEl.appendChild(eachPart(d.italian, "it"));

    /* Apertura solo con clic/tap sul titolo o con Invio/Spazio (nessun hover). */
    trigger.addEventListener("click", function () {
      if (openState) close();
      else open();
    });

    if (closeBtn) {
      closeBtn.addEventListener("click", function () {
        close();
        focusTrigger();
      });
    }

    /* Parola greca: evidenzia il corrispettivo italiano. */
    greekEl.addEventListener("click", function (e) {
      var b = e.target.closest(".tok--postit");
      if (!b) return;
      toggle(b.dataset.k);
    });

    /* Parola italiana: evidenzia il corrispettivo greco. */
    italEl.addEventListener("click", function (e) {
      var w = e.target.closest(".w");
      if (!w) return;
      toggle(w.dataset.k);
    });

    document.addEventListener("pointerdown", function (e) {
      if (!openState) return;
      if (wrapper.contains(e.target)) return;
      close();
    });

    document.addEventListener("keydown", function (e) {
      if (e.key !== "Escape" || !openState) return;
      var inside = wrapper.contains(document.activeElement);
      close();
      if (inside) focusTrigger();
    });
  }

  return { init: init };
})();
