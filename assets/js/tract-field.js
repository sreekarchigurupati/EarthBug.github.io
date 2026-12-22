/* Atmospheric tractography flow field — zero-dependency 2D canvas.
   Renders slow-drifting streamline ribbons inspired by diffusion MRI fiber bundles.
   Respects prefers-reduced-motion, pauses on hidden tabs, and wires an accessible
   Pause/Play button in the footer (WCAG 2.2.2). */
(function () {
  'use strict';

  var canvas = document.getElementById('ambient-field');
  if (!canvas || !canvas.getContext) return;
  var ctx = canvas.getContext('2d', { alpha: true });
  if (!ctx) return;

  var mq = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');
  var reduced = !!(mq && mq.matches);
  var toggleBtn = document.getElementById('motion-toggle');

  var STORAGE_KEY = 'ambient-motion-paused';
  var userPaused = false;
  try { userPaused = localStorage.getItem(STORAGE_KEY) === '1'; } catch (e) {}

  var width = 0;
  var height = 0;
  var dpr = 1;
  var fibers = [];
  var rafId = 0;
  var t = 0;
  var running = false;

  var pointer = { x: 0.5, y: 0.35, tx: 0.5, ty: 0.35 };
  var scrollNorm = 0;

  var PALETTE = [
    [125, 211, 252], // ice cyan
    [96, 165, 250],  // cobalt signal
    [110, 231, 183], // subtle emerald
    [167, 139, 250]  // faint spectral violet
  ];

  function buildFibers() {
    var count = width < 720 ? 18 : 34;
    fibers = [];
    for (var i = 0; i < count; i++) {
      var u = count > 1 ? i / (count - 1) : 0.5;
      var col = PALETTE[i % PALETTE.length];
      fibers.push({
        baseY: (0.08 + u * 0.84) * height,
        amp1: 24 + (i % 5) * 16,
        amp2: 12 + (i % 7) * 9,
        freq1: 0.0014 + (i % 4) * 0.00032,
        freq2: 0.0031 + (i % 3) * 0.00045,
        speed: 0.14 + (i % 6) * 0.032,
        phase: i * 0.62,
        depth: 0.25 + (i % 5) * 0.18,
        alpha: 0.05 + (i % 4) * 0.022,
        width: 0.8 + (i % 3) * 0.45,
        color: col
      });
    }
  }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    buildFibers();
    draw(t);
  }

  function draw(time) {
    ctx.clearRect(0, 0, width, height);

    pointer.x += (pointer.tx - pointer.x) * 0.035;
    pointer.y += (pointer.ty - pointer.y) * 0.035;

    var px = (pointer.x - 0.5) * 90;
    var py = (pointer.y - 0.5) * 60;
    var scrollShift = scrollNorm * 110;

    // Subtle atmospheric radial luminance anchored near the pointer/upper field
    var gx = width * (0.28 + pointer.x * 0.44);
    var gy = height * (0.14 + pointer.y * 0.34);
    var grad = ctx.createRadialGradient(gx, gy, 0, gx, gy, Math.max(width, height) * 0.68);
    grad.addColorStop(0, 'rgba(96, 165, 250, 0.12)');
    grad.addColorStop(0.42, 'rgba(125, 211, 252, 0.045)');
    grad.addColorStop(1, 'rgba(6, 7, 10, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    var steps = width < 720 ? 28 : 48;
    var stepX = (width + 120) / steps;

    for (var i = 0; i < fibers.length; i++) {
      var f = fibers[i];
      var offsetX = px * f.depth;
      var offsetY = py * f.depth - scrollShift * f.depth;
      var c = f.color;

      ctx.beginPath();
      for (var s = 0; s <= steps; s++) {
        var x = -60 + s * stepX;
        var nx = x + offsetX;
        var wave =
          Math.sin(nx * f.freq1 + time * f.speed + f.phase) * f.amp1 +
          Math.cos(nx * f.freq2 - time * f.speed * 0.65 + f.phase * 1.4) * f.amp2;
        // Pinch gently toward a central corpus-callosum-like waist
        var centerDist = Math.abs(x / width - 0.5) * 2;
        var pinch = 0.62 + 0.38 * centerDist;
        var y = height * 0.5 + (f.baseY - height * 0.5) * pinch + wave + offsetY;
        if (s === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }

      var lineGrad = ctx.createLinearGradient(0, 0, width, 0);
      lineGrad.addColorStop(0, 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',0)');
      lineGrad.addColorStop(0.22, 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + f.alpha + ')');
      lineGrad.addColorStop(0.55, 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + (f.alpha * 1.45) + ')');
      lineGrad.addColorStop(0.85, 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + f.alpha + ')');
      lineGrad.addColorStop(1, 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',0)');

      ctx.strokeStyle = lineGrad;
      ctx.lineWidth = f.width;
      ctx.stroke();
    }
  }

  function tick() {
    if (!running) return;
    t += 0.014;
    draw(t);
    rafId = window.requestAnimationFrame(tick);
  }

  function syncToggleUI() {
    if (!toggleBtn) return;
    if (reduced) {
      toggleBtn.hidden = true;
      return;
    }
    toggleBtn.hidden = false;
    toggleBtn.textContent = userPaused ? 'Play motion' : 'Pause motion';
  }

  function start() {
    if (running || reduced || userPaused || document.hidden) return;
    running = true;
    rafId = window.requestAnimationFrame(tick);
  }

  function stop() {
    running = false;
    if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    }
  }

  window.addEventListener('pointermove', function (e) {
    if (width > 0 && height > 0) {
      pointer.tx = e.clientX / width;
      pointer.ty = e.clientY / height;
    }
  }, { passive: true });

  window.addEventListener('scroll', function () {
    var maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    scrollNorm = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    if (!running) draw(t);
  }, { passive: true });

  window.addEventListener('resize', resize, { passive: true });

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) stop();
    else start();
  });

  if (mq && mq.addEventListener) {
    mq.addEventListener('change', function (e) {
      reduced = e.matches;
      syncToggleUI();
      if (reduced) stop();
      else start();
    });
  }

  if (toggleBtn) {
    toggleBtn.addEventListener('click', function () {
      userPaused = !userPaused;
      try { localStorage.setItem(STORAGE_KEY, userPaused ? '1' : '0'); } catch (e) {}
      syncToggleUI();
      if (userPaused) stop();
      else start();
    });
  }

  resize();
  syncToggleUI();
  start();
})();
