/* Sezione videopodcast: inserisce il player in base a js/config.js.
   - video.src   → player HTML5 (play, pausa, volume, schermo intero nativi)
   - embedUrl    → iframe incorporato
   - nessuno dei due → segnaposto onesto e chiaro */
window.Saffo = window.Saffo || {};

Saffo.video = (function () {
  "use strict";

  function init() {
    var cfg = (Saffo.config && Saffo.config.video) || {};
    var frame = document.getElementById("video-frame");
    var slot = document.getElementById("video-slot");
    var fsBtn = document.getElementById("video-fullscreen");
    var placeholder = document.getElementById("video-placeholder");
    if (!frame || !slot) return;

    var videoEl = null;
    var hasMedia = false;

    function showPlaceholder() {
      if (placeholder) placeholder.hidden = false;
      if (fsBtn) fsBtn.hidden = true;
    }

    if (cfg.embedUrl) {
      hasMedia = true;
      if (placeholder) placeholder.hidden = true;
      var iframe = document.createElement("iframe");
      iframe.className = "video-frame__media";
      iframe.src = cfg.embedUrl;
      iframe.title = cfg.title || "Videopodcast";
      iframe.setAttribute("allow", "autoplay; fullscreen; picture-in-picture; encrypted-media");
      iframe.setAttribute("allowfullscreen", "");
      iframe.setAttribute("loading", "lazy");
      slot.innerHTML = "";
      slot.classList.add("has-media");
      slot.appendChild(iframe);
      if (fsBtn) fsBtn.hidden = true;
    } else if (cfg.src) {
      hasMedia = true;
      if (placeholder) placeholder.hidden = true;
      videoEl = document.createElement("video");
      videoEl.className = "video-frame__media";
      videoEl.controls = true;
      videoEl.preload = "metadata";
      videoEl.playsInline = true;
      videoEl.setAttribute("playsinline", "");
      videoEl.setAttribute("controlslist", "nodownload");
      if (cfg.poster) videoEl.poster = cfg.poster;
      if (cfg.title) videoEl.setAttribute("aria-label", cfg.title);
      var source = document.createElement("source");
      source.src = cfg.src;
      source.type = cfg.type || "video/mp4";
      videoEl.appendChild(source);
      videoEl.appendChild(document.createTextNode("Il tuo browser non supporta la riproduzione di video HTML5."));
      slot.innerHTML = "";
      slot.classList.add("has-media");
      slot.appendChild(videoEl);

      videoEl.addEventListener("error", function () {
        slot.innerHTML =
          '<div class="video-frame__error" role="status">' +
            "<p>Non è stato possibile caricare il videopodcast.</p>" +
            '<p class="video-frame__error-small">Controlla il percorso indicato in <code>js/config.js</code> (video.src).</p>' +
          "</div>";
      }, true);

      if (fsBtn) {
        var canFs = !!(frame.requestFullscreen || frame.webkitRequestFullscreen);
        fsBtn.hidden = !canFs;
        fsBtn.addEventListener("click", function () {
          var doc = document;
          var fsEl = doc.fullscreenElement || doc.webkitFullscreenElement;
          if (fsEl) {
            (doc.exitFullscreen || doc.webkitExitFullscreen).call(doc);
          } else if (frame.requestFullscreen) {
            frame.requestFullscreen().catch(function () {});
          } else if (frame.webkitRequestFullscreen) {
            frame.webkitRequestFullscreen();
          }
        });
        ["fullscreenchange", "webkitfullscreenchange"].forEach(function (ev) {
          document.addEventListener(ev, function () {
            var active = !!(document.fullscreenElement || document.webkitFullscreenElement);
            fsBtn.setAttribute("aria-pressed", active ? "true" : "false");
            fsBtn.querySelector(".video-fs__label").textContent = active ? "Esci da schermo intero" : "Schermo intero";
          });
        });
      }
    } else {
      showPlaceholder();
    }

    if (!hasMedia) {
      /* Nessun file configurato: il segnaposto resta visibile. */
      return;
    }
  }

  return { init: init };
})();
