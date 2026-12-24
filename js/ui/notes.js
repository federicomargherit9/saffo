/* Popup delle note (stile Wikipedia): una sola nota alla volta.
   - Si apre da un termine con nota, dal numero del verso, oppure dalle parole
     sottolineate nella contestualizzazione (che si aprono anche col passaggio
     del cursore).
   - Non ha pulsante di chiusura: si chiude spostando il cursore fuori dalla
     nota, con un clic fuori, con Esc o toccando altrove.
   - Su schermo piccolo diventa un pannello in basso. */
window.Saffo = window.Saffo || {};

Saffo.notes = (function () {
  "use strict";

  var registry = {};
  var pop, titleEl, bodyEl;
  var isOpen = false;
  var triggerEl = null;
  var hideTimer = null;
  var closeTimer = null;
  var zoneIn = false;

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  /* Avvolge le sequenze di caratteri greci in uno span con il font dedicato. */
  function greekify(text) {
    return esc(text).replace(/[\u0370-\u03FF\u1F00-\u1FFF\u0300-\u036F]+(?:[\u2019'\u1FBD])?/g, function (m) {
      return '<span class="gk" lang="grc">' + m + "</span>";
    });
  }

  function clearCloseTimer() {
    if (closeTimer) { window.clearTimeout(closeTimer); closeTimer = null; }
  }

  function scheduleClose() {
    clearCloseTimer();
    closeTimer = window.setTimeout(function () {
      closeTimer = null;
      if (!isOpen || zoneIn) return;
      close(false);
    }, 240);
  }

  /* --- Uscita del cursore dalla zona «termine + nota» (solo mouse) --- */
  function onTriggerEnter(e) {
    if (e.pointerType !== "mouse") return;
    zoneIn = true;
    clearCloseTimer();
  }
  function onTriggerLeave(e) {
    if (e.pointerType !== "mouse") return;
    if (e.relatedTarget && pop && pop.contains(e.relatedTarget)) { zoneIn = true; return; }
    zoneIn = false;
    scheduleClose();
  }
  function onPopEnter(e) {
    if (e.pointerType !== "mouse") return;
    zoneIn = true;
    clearCloseTimer();
  }
  function onPopLeave(e) {
    if (e.pointerType !== "mouse") return;
    if (e.relatedTarget && triggerEl && triggerEl.contains(e.relatedTarget)) { zoneIn = true; return; }
    zoneIn = false;
    scheduleClose();
  }

  function bindTrigger(el) {
    if (triggerEl && triggerEl._saffoNoteBound) {
      triggerEl.removeEventListener("pointerenter", onTriggerEnter);
      triggerEl.removeEventListener("pointerleave", onTriggerLeave);
      triggerEl._saffoNoteBound = false;
    }
    triggerEl = el || null;
    if (triggerEl) {
      triggerEl.addEventListener("pointerenter", onTriggerEnter);
      triggerEl.addEventListener("pointerleave", onTriggerLeave);
      triggerEl._saffoNoteBound = true;
    }
  }

  function ensure() {
    if (pop) return;
    pop = document.createElement("aside");
    pop.id = "note-pop";
    pop.className = "note-pop";
    pop.hidden = true;
    pop.tabIndex = -1;
    pop.setAttribute("role", "dialog");
    pop.setAttribute("aria-modal", "false");
    pop.setAttribute("aria-labelledby", "note-pop-title");
    pop.innerHTML =
      '<span class="note-pop__arrow" aria-hidden="true"></span>' +
      '<header class="note-pop__head">' +
        '<span class="note-pop__mark" aria-hidden="true">✳</span>' +
        '<span class="note-pop__title" id="note-pop-title">Nota filologica</span>' +
      "</header>" +
      '<div class="note-pop__body"></div>';
    document.body.appendChild(pop);
    titleEl = pop.querySelector(".note-pop__title");
    bodyEl = pop.querySelector(".note-pop__body");

    pop.addEventListener("pointerenter", onPopEnter);
    pop.addEventListener("pointerleave", onPopLeave);

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && isOpen) {
        var hadFocus = pop.contains(document.activeElement);
        close(hadFocus);
      }
    });

    document.addEventListener("pointerdown", function (e) {
      if (!isOpen) return;
      var t = e.target;
      if (pop.contains(t)) return;
      if (t.closest && t.closest("[data-note-ref], .tok, .w, .verse__num--note")) return;
      close(false);
    });

    window.addEventListener("resize", function () {
      if (isOpen) place(triggerEl);
    });
    window.addEventListener("scroll", function () {
      if (isOpen && triggerEl && window.innerWidth > 680) place(triggerEl);
    }, { passive: true });
  }

  /* Posiziona il popup vicino al termine (desktop). Su mobile il CSS lo fissa in basso. */
  function place(anchor) {
    if (!anchor || window.innerWidth <= 680) {
      pop.style.left = "";
      pop.style.top = "";
      return;
    }
    var r = anchor.getBoundingClientRect();
    var w = pop.offsetWidth;
    var h = pop.offsetHeight;
    var vw = window.innerWidth;
    var vh = window.innerHeight;
    var gap = 12;
    var left = r.left + r.width / 2 - w / 2;
    left = Math.max(gap, Math.min(left, vw - w - gap));
    var below = r.bottom + gap;
    var top;
    if (below + h <= vh - gap) {
      top = below;
      pop.dataset.side = "bottom";
    } else {
      top = r.top - h - gap;
      pop.dataset.side = "top";
      if (top < gap) {
        top = Math.max(gap, Math.min(below, vh - h - gap));
        pop.dataset.side = "center";
      }
    }
    pop.style.left = Math.round(left) + "px";
    pop.style.top = Math.round(top) + "px";
    var arrowX = Math.round(r.left + r.width / 2 - left);
    pop.style.setProperty("--arrow-x", arrowX + "px");
  }

  function render(list) {
    var html = "";
    list.forEach(function (n) {
      html +=
        '<div class="note-block">' +
          (n.kicker ? '<p class="note-block__kicker">' + esc(n.kicker) + "</p>" : "") +
          '<p class="note-block__text">' + greekify(n.text) + "</p>" +
        "</div>";
    });
    bodyEl.innerHTML = html;
  }

  /* Apre una nota a partire da un riferimento registrato (es. "c1"). */
  function openRef(ref, anchor, opts) {
    var def = registry[ref];
    if (!def) return;
    openList([def], anchor, opts);
  }

  /* Apre una lista di note (oggetti {kicker, text}). */
  function openList(list, anchor, opts) {
    ensure();
    opts = opts || {};
    clearCloseTimer();
    clearTimeout(hideTimer);
    render(list);
    titleEl.textContent = opts.heading || "Nota filologica";
    bindTrigger(anchor || null);
    isOpen = true;
    zoneIn = true;
    pop.hidden = false;
    place(triggerEl);
    window.requestAnimationFrame(function () {
      if (!isOpen) return;
      pop.classList.add("is-open");
      place(triggerEl);
    });
    if (opts.keyboard) {
      try { pop.focus({ preventScroll: true }); } catch (e) { pop.focus(); }
    }
  }

  function close(returnFocus) {
    if (!isOpen) return;
    isOpen = false;
    clearCloseTimer();
    pop.classList.remove("is-open");
    var trig = triggerEl;
    var focusInside = pop.contains(document.activeElement);
    if (returnFocus && trig && focusInside) {
      try { trig.focus({ preventScroll: true }); } catch (e) { trig.focus(); }
    }
    hideTimer = window.setTimeout(function () {
      if (!isOpen) pop.hidden = true;
    }, 200);
  }

  function init(defs) {
    Object.keys(defs || {}).forEach(function (k) { registry[k] = defs[k]; });
    ensure();

    var hoverOpen = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    document.querySelectorAll("[data-note-ref]").forEach(function (el) {
      var heading = el.getAttribute("data-note-title") || "Nota filologica";
      el.addEventListener("click", function (e) {
        /* Se è già aperta (per esempio col passaggio del cursore) resta aperta. */
        if (isOpen && triggerEl === el) return;
        openRef(el.getAttribute("data-note-ref"), el, { keyboard: e.detail === 0, heading: heading });
      });
      if (hoverOpen) {
        el.addEventListener("pointerenter", function (e) {
          if (e.pointerType !== "mouse") return;
          if (isOpen && triggerEl === el) return;
          openRef(el.getAttribute("data-note-ref"), el, { heading: heading });
        });
      }
    });
  }

  return {
    init: init,
    openRef: openRef,
    openList: openList,
    close: close,
    isOpen: function () { return isOpen; }
  };
})();
