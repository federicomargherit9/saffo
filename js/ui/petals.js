/* Cielo stellato e petali per l'apertura (canvas).
   - Si mette in pausa quando l'apertura non è visibile o la scheda è nascosta.
   - Con prefers-reduced-motion disegna un solo fotogramma statico. */
window.Saffo = window.Saffo || {};

Saffo.petals = (function () {
  "use strict";

  function init() {
    var canvas = document.getElementById("hero-canvas");
    var hero = document.getElementById("apertura");
    if (!canvas || !hero || !canvas.getContext) return;
    var ctx = canvas.getContext("2d");
    var reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    var reduce = reduceQuery.matches;

    var w = 0, h = 0, dpr = 1;
    var stars = [], petals = [];
    var raf = null, last = 0, time = 0;
    var visible = true;

    var STAR_COLORS = ["255,246,224", "236,224,250", "214,199,255", "255,232,196"];
    var PETAL_PALETTE = [
      ["rgba(233,166,196,0.88)", "rgba(150,72,118,0.72)"],   /* rosa */
      ["rgba(200,170,238,0.86)", "rgba(104,68,164,0.72)"],   /* viola */
      ["rgba(232,210,247,0.82)", "rgba(168,134,214,0.66)"],  /* lilla */
      ["rgba(238,206,146,0.82)", "rgba(176,128,62,0.66)"]    /* oro tenue */
    ];

    function rand(a, b) { return a + Math.random() * (b - a); }
    function isMobile() { return window.innerWidth < 720; }

    function makeStars() {
      stars = [];
      var n = isMobile() ? 54 : 96;
      for (var i = 0; i < n; i++) {
        stars.push({
          x: Math.random(),
          y: Math.random() * 0.94,
          r: rand(0.35, 1.45),
          a: rand(0.22, 0.9),
          sp: rand(0.35, 1.5),
          ph: rand(0, Math.PI * 2),
          c: STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)]
        });
      }
    }

    function makePetals() {
      petals = [];
      var n = reduce ? 7 : (isMobile() ? 15 : 34);
      for (var i = 0; i < n; i++) {
        petals.push({
          x: Math.random(),
          y: reduce ? rand(0.05, 0.95) : rand(-0.1, 1),
          size: rand(0.011, 0.027),
          vy: rand(0.022, 0.052),
          vx: rand(-0.012, 0.012),
          rot: rand(0, Math.PI * 2),
          vr: rand(-0.45, 0.45),
          sway: rand(0.012, 0.045),
          swp: rand(0, Math.PI * 2),
          sws: rand(0.35, 0.8),
          alpha: rand(0.42, 0.82),
          pal: PETAL_PALETTE[Math.floor(Math.random() * PETAL_PALETTE.length)]
        });
      }
    }

    function drawStars() {
      for (var i = 0; i < stars.length; i++) {
        var s = stars[i];
        var tw = reduce ? 0.85 : (0.62 + 0.38 * Math.sin(time * s.sp + s.ph));
        ctx.globalAlpha = s.a * tw;
        ctx.fillStyle = "rgb(" + s.c + ")";
        ctx.beginPath();
        ctx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2);
        ctx.fill();
        if (s.r > 1.15 && !reduce && tw > 0.82) {
          /* piccola scintilla a croce */
          ctx.globalAlpha = s.a * (tw - 0.55) * 0.55;
          ctx.strokeStyle = "rgb(" + s.c + ")";
          ctx.lineWidth = 0.7;
          var cx = s.x * w, cy = s.y * h, l = s.r * 3.2;
          ctx.beginPath();
          ctx.moveTo(cx - l, cy); ctx.lineTo(cx + l, cy);
          ctx.moveTo(cx, cy - l); ctx.lineTo(cx, cy + l);
          ctx.stroke();
        }
      }
      ctx.globalAlpha = 1;
    }

    function drawPetals() {
      var m = Math.min(w, h);
      for (var i = 0; i < petals.length; i++) {
        var p = petals[i];
        var px = p.x + Math.sin(time * p.sws + p.swp) * p.sway;
        var py = p.y;
        var s = p.size * m;
        ctx.save();
        ctx.translate(px * w, py * h);
        ctx.rotate(p.rot);
        ctx.globalAlpha = p.alpha;
        var g = ctx.createLinearGradient(-s, -s, s, s);
        g.addColorStop(0, p.pal[0]);
        g.addColorStop(1, p.pal[1]);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.moveTo(0, -s);
        ctx.bezierCurveTo(s * 0.95, -s * 0.55, s * 0.8, s * 0.62, 0, s);
        ctx.bezierCurveTo(-s * 0.8, s * 0.62, -s * 0.95, -s * 0.55, 0, -s);
        ctx.fill();
        ctx.strokeStyle = "rgba(255,238,248,0.28)";
        ctx.lineWidth = Math.max(0.5, s * 0.055);
        ctx.beginPath();
        ctx.moveTo(0, -s * 0.78);
        ctx.quadraticCurveTo(s * 0.14, 0, 0, s * 0.84);
        ctx.stroke();
        ctx.restore();
      }
      ctx.globalAlpha = 1;
    }

    function frame(ts) {
      if (!last) last = ts;
      var dt = Math.min(0.05, (ts - last) / 1000);
      last = ts;
      time += dt;

      for (var i = 0; i < petals.length; i++) {
        var p = petals[i];
        p.y += p.vy * dt;
        p.x += p.vx * dt + Math.sin(time * p.sws + p.swp) * p.sway * dt * 0.9;
        p.rot += p.vr * dt;
        if (p.y > 1.12) { p.y = -0.12; p.x = Math.random(); }
        if (p.x < -0.1) p.x += 1.2;
        if (p.x > 1.1) p.x -= 1.2;
      }

      ctx.clearRect(0, 0, w, h);
      drawStars();
      drawPetals();
      raf = window.requestAnimationFrame(frame);
    }

    function drawStatic() {
      ctx.clearRect(0, 0, w, h);
      time = 2.2;
      drawStars();
      drawPetals();
    }

    function start() {
      if (raf || reduce || !visible || document.hidden) return;
      last = 0;
      raf = window.requestAnimationFrame(frame);
    }

    function stop() {
      if (raf) window.cancelAnimationFrame(raf);
      raf = null;
    }

    function resize() {
      w = hero.clientWidth;
      h = hero.clientHeight;
      if (!w || !h) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      makeStars();
      if (!petals.length) makePetals();
      if (reduce) { drawStatic(); } else { stop(); start(); }
    }

    var ro = window.ResizeObserver ? new ResizeObserver(resize) : null;
    if (ro) ro.observe(hero);
    window.addEventListener("resize", resize);

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting;
        if (visible) start(); else stop();
      }, { threshold: 0.02 }).observe(hero);
    }

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) stop(); else start();
    });

    if (reduceQuery.addEventListener) {
      reduceQuery.addEventListener("change", function (e) {
        reduce = e.matches;
        stop();
        petals = [];
        makePetals();
        if (reduce) drawStatic(); else start();
      });
    }

    resize();
  }

  return { init: init };
})();
