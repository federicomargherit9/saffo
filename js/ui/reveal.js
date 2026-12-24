/* Scorrimento e transizioni:
   - barra di avanzamento della lettura;
   - comparse degli elementi [data-reveal] (soglia ~15%, una sola volta);
   - sequenza illustrativa tra Frammento 132 e Frammento 98a-b (una sola volta);
   - navigazione a puntini sincronizzata con IntersectionObserver. */
window.Saffo = window.Saffo || {};

Saffo.reveal = (function () {
  "use strict";

  function init() {
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    /* Barra di avanzamento della lettura */
    var bar = document.getElementById("progress-bar");
    var ticking = false;
    function updateBar() {
      ticking = false;
      if (!bar) return;
      var doc = document.documentElement;
      var max = doc.scrollHeight - window.innerHeight;
      var p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      bar.style.transform = "scaleX(" + p.toFixed(4) + ")";
    }
    window.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; window.requestAnimationFrame(updateBar); }
    }, { passive: true });
    window.addEventListener("resize", updateBar);
    updateBar();

    /* Comparsa degli elementi allo scorrimento: una sola volta, soglia ~15% */
    var items = document.querySelectorAll("[data-reveal]");
    if (!("IntersectionObserver" in window) || reduce) {
      items.forEach(function (n) { n.classList.add("is-in"); });
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            en.target.classList.add("is-in");
            io.unobserve(en.target);
          }
        });
      }, { threshold: 0.15, rootMargin: "0px 0px -6% 0px" });
      items.forEach(function (n) { io.observe(n); });
    }

    /* Transizione speciale 132 → 98a-b: fiori → petali → ghirlanda.
       Parte una sola volta, quando il confine entra nella parte bassa dello
       schermo; non blocca né lo scroll né la lettura. */
    var shift = document.getElementById("frag-shift");
    var frag98 = document.getElementById("frammento-98");
    if (shift) {
      if (!("IntersectionObserver" in window) || reduce) {
        shift.classList.add("is-done");
        if (frag98) frag98.classList.add("is-shift");
      } else {
        var startShift = function () {
          if (shift.classList.contains("is-play")) return;
          shift.classList.add("is-play");
          if (frag98) frag98.classList.add("is-shift");
          window.setTimeout(function () { shift.classList.add("is-done"); }, 3000);
        };
        var sio = new IntersectionObserver(function (entries) {
          entries.forEach(function (en) {
            /* Parte quando il confine entra nella fascia bassa dello schermo
               (o subito se la pagina è già oltre, es. con un collegamento diretto). */
            if (en.isIntersecting || en.boundingClientRect.top < window.innerHeight * 0.84) {
              sio.unobserve(shift);
              startShift();
            }
          });
        }, { rootMargin: "0px 0px -16% 0px", threshold: 0 });
        sio.observe(shift);
      }
    }

    /* Navigazione a puntini: il pallino della sezione attiva si illumina in oro */
    var dots = Array.prototype.slice.call(document.querySelectorAll(".dot-nav a"));
    var sections = dots.map(function (a) {
      var target = document.querySelector(a.getAttribute("href"));
      return target ? { id: target.id, el: target, dot: a } : null;
    }).filter(Boolean);

    if (dots.length && sections.length) {
      var visible = {};
      var currentHref = null;

      function setCurrent(href) {
        if (href === currentHref) return;
        currentHref = href;
        dots.forEach(function (a) {
          var on = a.getAttribute("href") === href;
          a.classList.toggle("is-current", on);
          if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
        });
      }

      function pickActive() {
        /* Vince l'ultima sezione (in ordine di pagina) che attraversa la fascia
           centrale: così #saffoai, interna a #videopodcast, ha la precedenza. */
        var inBand = null;
        sections.forEach(function (s) { if (visible[s.id]) inBand = s; });
        if (!inBand) {
          var line = window.innerHeight * 0.5;
          var bestDist = Infinity;
          sections.forEach(function (s) {
            var r = s.el.getBoundingClientRect();
            if (r.top <= line && r.bottom >= line) {
              var dist = line - r.top;
              if (dist < bestDist) { bestDist = dist; inBand = s; }
            }
          });
        }
        if (inBand) setCurrent("#" + inBand.id);
      }

      if ("IntersectionObserver" in window) {
        var spy = new IntersectionObserver(function (entries) {
          entries.forEach(function (en) { visible[en.target.id] = en.isIntersecting; });
          pickActive();
        }, { rootMargin: "-45% 0px -50% 0px", threshold: 0 });
        sections.forEach(function (s) { spy.observe(s.el); });
      }
    }

    /* Invito allo scorrimento nell'apertura */
    var cue = document.getElementById("scroll-cue");
    var bio = document.getElementById("chi-era");
    if (cue && bio) {
      cue.addEventListener("click", function () {
        try { bio.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" }); }
        catch (e) { bio.scrollIntoView(); }
      });
    }
  }

  return { init: init };
})();
