/* Corrispondenze greco ↔ italiano (frammenti 132 e 98a-b).
   - Le parole greche sono <button>; le parole italiane della traduzione
     letterale sono <span class="w"> cliccabili: la corrispondenza si illumina
     in entrambe le direzioni.
   - Le note di un verso intero stanno sul numero del verso (✳ cliccabile);
     le note di singoli termini restano sul termine.
   - I numeri del documento restano solo come data-k: non compaiono a schermo.
   - Ogni verso greco e la sua riga di traduzione letterale sono righe
     corrispondenti della stessa griglia (allineate su desktop/LIM). */
window.Saffo = window.Saffo || {};

Saffo.interlinear = (function () {
  "use strict";

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function renderGreekPart(p, noteMap) {
    if (p.k == null) {
      return el("span", p.lacuna ? "lacuna" : "plain", p.t);
    }
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "tok tok--el";
    btn.dataset.k = String(p.k);
    btn.setAttribute("aria-pressed", "false");
    btn.lang = "grc";
    btn.appendChild(document.createTextNode(p.t));
    if (noteMap && noteMap[p.k]) {
      var sup = el("sup", "tok__note", "✳");
      sup.setAttribute("aria-hidden", "true");
      btn.appendChild(sup);
      btn.appendChild(el("span", "sr-only", " (nota filologica)"));
    }
    return btn;
  }

  function renderItalianPart(p) {
    if (p.parts) {
      var outer = el("span", "w w--group");
      outer.dataset.k = String(p.k);
      p.parts.forEach(function (ch) { outer.appendChild(renderItalianPart(ch)); });
      return outer;
    }
    if (p.k == null) {
      return el("span", p.lacuna ? "lacuna" : "plain", p.t);
    }
    var s = el("span", "w", p.t);
    s.dataset.k = String(p.k);
    return s;
  }

  function mount(cfg) {
    var root = cfg.root;
    var data = cfg.data;
    var greekEl = root.querySelector("[data-greek]");
    var literalEl = root.querySelector("[data-literal]");
    var bookEl = root.querySelector("[data-book]");
    var glossEl = root.querySelector("[data-gloss]");
    var defaultGloss = glossEl ? glossEl.innerHTML : "";
    var active = null;

    greekEl.innerHTML = "";
    literalEl.innerHTML = "";

    /* --- Testo greco e traduzione letterale, riga per riga --- */
    var greekFrag = document.createDocumentFragment();
    var litFrag = document.createDocumentFragment();
    var lineNo = 0;
    var rows = 0;

    function buildVerseRow(parts, n) {
      rows += 1;
      var gridRow = String(rows + 1); /* riga 1 = intestazioni delle colonne */

      var line = el("div", "verse");
      line.style.gridRow = gridRow;
      var noteId = data.verseNotes && data.verseNotes[n];
      if (noteId) {
        /* Nota di un verso intero: ✳ cliccabile sul numero del verso. */
        var vbtn = document.createElement("button");
        vbtn.type = "button";
        vbtn.className = "verse__num verse__num--note";
        vbtn.dataset.verseNote = noteId;
        vbtn.setAttribute("aria-label", "Verso " + n + ": apri la nota filologica");
        vbtn.appendChild(el("span", "verse__num-n", String(n)));
        var star = el("span", "verse__star", "✳");
        star.setAttribute("aria-hidden", "true");
        vbtn.appendChild(star);
        line.appendChild(vbtn);
      } else {
        var num = el("span", "verse__num", String(n));
        num.setAttribute("aria-hidden", "true");
        line.appendChild(num);
      }
      var txt = el("span", "verse__txt");
      parts.forEach(function (p) { txt.appendChild(renderGreekPart(p, data.noteMap)); });
      line.appendChild(txt);
      greekFrag.appendChild(line);

      /* Riga corrispondente della traduzione letterale */
      var litLine = el("p", "lit-line");
      litLine.style.gridRow = gridRow;
      var litParts = data.literal[n - 1];
      if (Array.isArray(litParts)) {
        litParts.forEach(function (p) { litLine.appendChild(renderItalianPart(p)); });
      }
      litFrag.appendChild(litLine);
    }

    data.greek.forEach(function (item) {
      if (!Array.isArray(item)) {
        /* Etichetta di blocco, es. (98a): occupa una riga in entrambe le colonne. */
        rows += 1;
        var labelRow = String(rows + 1);
        var label = el("span", "greek-label", item.part);
        label.style.gridRow = labelRow;
        greekFrag.appendChild(label);
        var spacer = el("div", "lit-spacer");
        spacer.style.gridRow = labelRow;
        spacer.setAttribute("aria-hidden", "true");
        litFrag.appendChild(spacer);
        return;
      }
      lineNo += 1;
      buildVerseRow(item, lineNo);
    });

    greekEl.appendChild(greekFrag);
    literalEl.appendChild(litFrag);

    /* --- Traduzione del libro (non interattiva): occupa tutta la terza colonna --- */
    bookEl.textContent = data.book;
    bookEl.style.gridRow = "2 / span " + rows;

    function applyState(k) {
      root.querySelectorAll(".tok.is-on").forEach(function (b) {
        b.classList.remove("is-on");
        b.setAttribute("aria-pressed", "false");
      });
      root.querySelectorAll(".w.is-on").forEach(function (s) { s.classList.remove("is-on"); });
      if (k == null) return;
      root.querySelectorAll('.tok[data-k="' + k + '"]').forEach(function (b) {
        b.classList.add("is-on");
        b.setAttribute("aria-pressed", "true");
      });
      root.querySelectorAll('.w[data-k="' + k + '"]').forEach(function (s) {
        s.classList.add("is-on");
      });
    }

    function clearSelection(keepPopup) {
      applyState(null);
      active = null;
      if (glossEl) glossEl.innerHTML = defaultGloss;
      if (!keepPopup) Saffo.notes.close(false);
    }

    function showGloss(k, mapped) {
      if (!glossEl) return;
      var g = data.gloss[k];
      if (!g) return;
      glossEl.innerHTML = "";
      glossEl.appendChild(el("span", "gloss__el gk", g.el)).lang = "grc";
      glossEl.appendChild(el("span", "gloss__sep", "—"));
      glossEl.appendChild(el("span", "gloss__it", g.it));
      if (!mapped) {
        glossEl.appendChild(el("span", "gloss__flag", "non reso nella traduzione letterale"));
      }
    }

    function select(k, anchor, viaKeyboard) {
      clearSelection(true);
      active = k;
      applyState(k);
      var targets = literalEl.querySelectorAll('.w[data-k="' + k + '"]');
      showGloss(k, targets.length > 0);

      var noteIds = data.noteMap && data.noteMap[k];
      if (noteIds && noteIds.length) {
        var list = noteIds.map(function (id) { return data.notes[id]; }).filter(Boolean);
        Saffo.notes.openList(list, anchor || null, { keyboard: !!viaKeyboard, heading: "Nota filologica" });
      } else {
        Saffo.notes.close(false);
      }
    }

    /* Testo greco: parole e numeri di verso con nota. */
    greekEl.addEventListener("click", function (e) {
      var vnote = e.target.closest(".verse__num--note");
      if (vnote && greekEl.contains(vnote)) {
        var def = data.notes && data.notes[vnote.dataset.verseNote];
        if (def) Saffo.notes.openList([def], vnote, { keyboard: e.detail === 0, heading: "Nota filologica" });
        return;
      }
      var btn = e.target.closest(".tok--el");
      if (!btn || !greekEl.contains(btn)) return;
      var k = Number(btn.dataset.k);
      if (active === k) {
        clearSelection(false);
      } else {
        select(k, btn, e.detail === 0);
      }
    });

    /* Traduzione letterale: cliccando una parola italiana si illumina
       il corrispettivo greco (e viceversa). */
    literalEl.addEventListener("click", function (e) {
      var w = e.target.closest(".w");
      if (!w || !literalEl.contains(w)) return;
      var k = Number(w.dataset.k);
      if (isNaN(k)) return;
      if (active === k) {
        clearSelection(false);
      } else {
        select(k, w, false);
      }
    });
  }

  return { mount: mount };
})();
