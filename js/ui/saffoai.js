/* SaffoAI — riassunto simulato del videopodcast.
   Nessuna IA e nessuna chiamata di rete: sceglie uno dei tre testi in
   js/config.js (saffoAI.summaries). Prima c'è una breve fase di «pensiero»
   (2–3 s) con scritte a rotazione e secondi che scorrono; poi il testo viene
   scritto un po' alla volta. */
window.Saffo = window.Saffo || {};

Saffo.saffoAI = (function () {
  "use strict";

  var btn, panel, statusEl, outputEl, caretEl, copyBtn, liveEl, progressEl;
  var state = "idle"; /* idle | generating | done */
  var lastIndex = -1;
  var currentText = "";
  var timer = null;
  var thinkTick = null;
  var thinkSwitch = null;
  var thinkTimeout = null;
  var copyTimer = null;

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function rand(a, b) { return a + Math.random() * (b - a); }

  function tokenize(text) {
    return text.match(/\S+\s*/g) || [text];
  }

  function groupTokens(tokens) {
    var groups = [];
    var i = 0;
    while (i < tokens.length) {
      var n = Math.random() < 0.32 ? 2 : 1; /* 1–2 parole per volta */
      if (Math.random() < 0.08) n = 3;
      groups.push(tokens.slice(i, i + n).join(""));
      i += n;
    }
    return groups;
  }

  function pickSummary() {
    var list = (Saffo.config && Saffo.config.saffoAI && Saffo.config.saffoAI.summaries) || [];
    if (!list.length) return "";
    if (list.length === 1) return list[0];
    var idx = Math.floor(Math.random() * list.length);
    if (idx === lastIndex) idx = (idx + 1 + Math.floor(Math.random() * (list.length - 1))) % list.length;
    lastIndex = idx;
    return list[idx];
  }

  function setStatus(text) {
    if (statusEl) statusEl.textContent = text;
  }

  function stopThinking() {
    if (thinkTick) { window.clearInterval(thinkTick); thinkTick = null; }
    if (thinkSwitch) { window.clearTimeout(thinkSwitch); thinkSwitch = null; }
    if (thinkTimeout) { window.clearTimeout(thinkTimeout); thinkTimeout = null; }
  }

  function resetCopyButton() {
    window.clearTimeout(copyTimer);
    if (!copyBtn) return;
    copyBtn.classList.remove("is-copied");
    copyBtn.innerHTML = '<span class="copy-ico" aria-hidden="true">⧉</span><span>Copia riassunto</span>';
    copyBtn.disabled = false;
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).catch(function () { return legacyCopy(text); });
    }
    return Promise.resolve(legacyCopy(text));
  }

  function legacyCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.top = "-1000px";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    if (!ok) throw new Error("copy failed");
  }

  function finish(text) {
    stopThinking();
    if (timer) { window.clearInterval(timer); window.clearTimeout(timer); timer = null; }
    outputEl.innerHTML = esc(text);
    caretEl.hidden = true;
    progressEl.style.transform = "scaleX(1)";
    state = "done";
    btn.classList.remove("is-busy");
    btn.removeAttribute("aria-busy");
    panel.classList.remove("is-thinking");
    panel.classList.add("is-done");
    setStatus("Riassunto completato");
    copyBtn.hidden = false;
    resetCopyButton();
    if (liveEl) liveEl.textContent = "Riassunto completato. Puoi copiarlo con il pulsante Copia riassunto.";
  }

  /* Scrittura progressiva del riassunto, dopo la fase di «pensiero». */
  function beginWriting(cfg, text) {
    if (state !== "generating") return;
    outputEl.innerHTML = "";
    caretEl.hidden = false;
    setStatus("SaffoAI sta scrivendo…");
    if (liveEl) liveEl.textContent = "SaffoAI sta scrivendo il riassunto.";

    var groups = groupTokens(tokenize(text));
    var duration = rand(cfg.durationMin || 3500, cfg.durationMax || 4500);
    var interval = Math.max(20, Math.round((duration - 160) / groups.length));
    var idx = 0;
    var startedAt = 0;

    function step() {
      if (state !== "generating") {
        if (timer) { window.clearInterval(timer); timer = null; }
        return;
      }
      if (!startedAt) startedAt = Date.now();
      var chunk = groups[idx++];
      outputEl.insertAdjacentText("beforeend", chunk);
      var done = idx / groups.length;
      progressEl.style.transform = "scaleX(" + Math.min(1, done) + ")";
      if (idx >= groups.length) {
        window.clearInterval(timer);
        timer = null;
        var remaining = Math.max(0, duration - (Date.now() - startedAt));
        if (remaining > 30) {
          timer = window.setTimeout(function () { finish(text); }, remaining);
        } else {
          finish(text);
        }
      }
    }

    timer = window.setInterval(step, interval);
  }

  function start() {
    if (state === "generating") return;
    var cfg = (Saffo.config && Saffo.config.saffoAI) || {};
    var text = pickSummary();
    if (!text) return;
    currentText = text;
    state = "generating";
    stopThinking();
    if (timer) { window.clearInterval(timer); window.clearTimeout(timer); timer = null; }
    resetCopyButton();
    copyBtn.hidden = true;

    btn.classList.add("is-busy");
    btn.setAttribute("aria-busy", "true");
    btn.setAttribute("aria-expanded", "true");
    panel.hidden = false;
    panel.classList.remove("is-done");
    panel.classList.add("is-thinking");
    /* riavvia la transizione di apertura */
    panel.classList.remove("is-open");
    void panel.offsetWidth;
    panel.classList.add("is-open");

    outputEl.innerHTML = "";
    caretEl.hidden = true;
    progressEl.style.transform = "scaleX(0)";
    setStatus("SaffoAI sta pensando…");
    if (liveEl) liveEl.textContent = "SaffoAI sta pensando.";

    if (window.innerWidth < 720) {
      window.setTimeout(function () {
        try { panel.scrollIntoView({ behavior: "smooth", block: "nearest" }); } catch (e) {}
      }, 80);
    }

    /* --- Fase 1: «pensiero» di 2–3 secondi --- */
    var terms = (cfg.thinkingTerms && cfg.thinkingTerms.length) ? cfg.thinkingTerms.slice() : ["Pensando", "Elucubrando", "Sondando"];
    var thinkMs = Math.round(rand(cfg.thinkingMin || 2000, cfg.thinkingMax || 3000));
    var thinkWrap = document.createElement("span");
    thinkWrap.className = "saffoai__thinking";
    thinkWrap.setAttribute("aria-hidden", "true");
    var thinkWord = document.createElement("span");
    thinkWord.className = "saffoai__thinking-word";
    var thinkTime = document.createElement("span");
    thinkTime.className = "saffoai__thinking-time";
    thinkTime.textContent = "0s";
    thinkWrap.appendChild(thinkWord);
    thinkWrap.appendChild(thinkTime);
    outputEl.appendChild(thinkWrap);

    var thinkStart = Date.now();
    var lastTerm = -1;

    function nextTerm() {
      var i;
      if (terms.length === 1) {
        i = 0;
      } else {
        do { i = Math.floor(Math.random() * terms.length); } while (i === lastTerm);
      }
      lastTerm = i;
      thinkWord.textContent = terms[i];
    }

    function tickClock() {
      var s = Math.floor(Math.min(thinkMs, Date.now() - thinkStart) / 1000);
      thinkTime.textContent = s + "s";
    }

    nextTerm();
    tickClock();
    thinkTick = window.setInterval(tickClock, 100);

    (function cycleTerm() {
      thinkSwitch = window.setTimeout(function () {
        if (state !== "generating") return;
        nextTerm();
        cycleTerm();
      }, Math.round(rand(480, 760)));
    })();

    thinkTimeout = window.setTimeout(function () {
      stopThinking();
      if (state !== "generating") return;
      beginWriting(cfg, text);
    }, thinkMs);
  }

  function init() {
    btn = document.getElementById("saffoai-btn");
    panel = document.getElementById("saffoai-panel");
    statusEl = document.getElementById("saffoai-status");
    outputEl = document.getElementById("saffoai-output");
    caretEl = document.getElementById("saffoai-caret");
    copyBtn = document.getElementById("saffoai-copy");
    liveEl = document.getElementById("saffoai-live");
    progressEl = document.getElementById("saffoai-progress");
    if (!btn || !panel) return;

    btn.addEventListener("click", start);

    copyBtn.addEventListener("click", function () {
      if (state !== "done" || !currentText) return;
      copyText(currentText).then(function () {
        copyBtn.classList.add("is-copied");
        copyBtn.innerHTML = '<span class="copy-ico" aria-hidden="true">✓</span><span>Riassunto copiato!</span>';
        copyBtn.disabled = true;
        if (liveEl) liveEl.textContent = "Riassunto copiato!";
        window.clearTimeout(copyTimer);
        copyTimer = window.setTimeout(resetCopyButton, 2600);
      }).catch(function () {
        if (liveEl) liveEl.textContent = "Copia non riuscita: seleziona il testo manualmente.";
        copyBtn.innerHTML = '<span class="copy-ico" aria-hidden="true">!</span><span>Copia non riuscita</span>';
        window.clearTimeout(copyTimer);
        copyTimer = window.setTimeout(resetCopyButton, 2600);
      });
    });
  }

  return { init: init };
})();
