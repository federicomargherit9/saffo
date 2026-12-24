/* Avvio dell'esperienza: collega dati e interfacce. */
(function () {
  "use strict";

  function safe(name, fn) {
    try { fn(); } catch (err) {
      if (window.console && console.error) console.error("[Saffo] " + name + ":", err);
    }
  }

  function boot() {
    var d = Saffo.data || {};
    var notesDefs = {};
    ["fragment132", "fragment98"].forEach(function (key) {
      if (!d[key]) return;
      Object.keys(d[key].contextNotes || {}).forEach(function (k) { notesDefs[k] = d[key].contextNotes[k]; });
    });
    safe("notes", function () { Saffo.notes.init(notesDefs); });
    safe("epigramma", function () { Saffo.epigram.init(); });

    ["fragment132", "fragment98"].forEach(function (key) {
      safe("interlinear:" + key, function () {
        var data = d[key];
        if (!data) return;
        var root = document.getElementById("edition-" + (key === "fragment132" ? "132" : "98"));
        if (!root) return;
        Saffo.interlinear.mount({ root: root, data: data });
      });
    });

    safe("petali", function () { Saffo.petals.init(); });
    safe("video", function () { Saffo.video.init(); });
    safe("saffoAI", function () { Saffo.saffoAI.init(); });
    safe("reveal", function () { Saffo.reveal.init(); });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
