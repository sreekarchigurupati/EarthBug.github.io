/* Interactive 3D WebGL white-matter tractography sculpture + specular cursor light.
   Zero external dependencies (raw WebGL with GLSL shaders).
   Renders bi-hemispheric cortical & commissural fiber bundles colored with subtle
   diffusion-MRI directional encoding (DEC) and traveling signal pulses.
   Respects prefers-reduced-motion, pauses when hidden, and hooks into #motion-toggle. */
(function () {
  'use strict';

  var canvas = document.getElementById('ambient-field');
  if (!canvas) return;

  var mq = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');
  var reduced = !!(mq && mq.matches);
  var isHome = document.body.classList.contains('is-home');

  var gl = canvas.getContext('webgl', {
    alpha: true,
    antialias: true,
    powerPreference: 'high-performance',
    premultipliedAlpha: true
  });

  if (!gl) return;

  // --- GLSL Shaders ---
  var VERT = [
    'attribute vec3 aPos;',
    'attribute vec3 aDir;',
    'attribute float aParam;',
    'attribute float aSeed;',
    'attribute float aAlpha;',
    'uniform mat4 uProj;',
    'uniform mat4 uView;',
    'uniform float uTime;',
    'uniform float uScroll;',
    'uniform float uIntensity;',
    'varying vec3 vColor;',
    'varying float vAlpha;',
    'void main() {',
    '  vec3 p = aPos;',
    '  float breathe = sin(uTime * 0.45 + aSeed * 6.2831 + aParam * 3.1415) * 0.018;',
    '  p *= (1.0 + breathe);',
    '  p.y += sin(uTime * 0.35 + aPos.x * 2.2 + aSeed * 4.0) * 0.014;',
    '  gl_Position = uProj * uView * vec4(p, 1.0);',
    '  // Real diffusion-MRI directional encoding (DEC): X=rose/red, Y=emerald, Z=cobalt/cyan',
    '  vec3 d = abs(normalize(aDir + vec3(0.0001)));',
    '  vec3 cX = vec3(0.86, 0.38, 0.52);',
    '  vec3 cY = vec3(0.32, 0.85, 0.72);',
    '  vec3 cZ = vec3(0.42, 0.74, 1.00);',
    '  vec3 dec = cX * d.x + cY * d.y + cZ * d.z;',
    '  // Blend toward cool ice-cyan obsidian palette for cohesion',
    '  vec3 baseCol = mix(vec3(0.45, 0.72, 0.96), dec, 0.68);',
    '  // Traveling synaptic signal pulse along each streamline',
    '  float pulsePos = fract(uTime * (0.14 + fract(aSeed * 7.31) * 0.14) + aSeed * 13.7);',
    '  float dist = abs(aParam - pulsePos);',
    '  dist = min(dist, 1.0 - dist);',
    '  float pulse = exp(-dist * dist * 160.0);',
    '  float fadeEnds = sin(aParam * 3.14159265);',
    '  vColor = mix(baseCol, vec3(0.92, 0.98, 1.0), pulse * 0.85);',
    '  vAlpha = aAlpha * fadeEnds * (0.52 + pulse * 1.45) * uIntensity;',
    '}'
  ].join('\n');

  var FRAG = [
    'precision mediump float;',
    'varying vec3 vColor;',
    'varying float vAlpha;',
    'void main() {',
    '  gl_FragColor = vec4(vColor * vAlpha, vAlpha);',
    '}'
  ].join('\n');

  function compile(type, src) {
    var s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return s;
  }

  var prog = gl.createProgram();
  gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
  gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(prog);
  gl.useProgram(prog);

  // Deterministic PRNG so the sculpture looks consistent and art-directed
  var rngState = 42197;
  function rand() {
    rngState = (rngState * 1664525 + 1013904223) >>> 0;
    return rngState / 4294967296;
  }

  // Build 3D bi-hemispheric white-matter fiber bundles (corpus callosum, arcuate,
  // corticospinal & longitudinal association tracts)
  var SEGMENTS = 44;
  var posList = [];
  var dirList = [];
  var paramList = [];
  var seedList = [];
  var alphaList = [];
  var fiberStarts = [];
  var fiberCounts = [];

  function pushFiber(pts, alpha) {
    var seed = rand();
    var start = posList.length / 3;
    for (var i = 0; i < pts.length; i++) {
      var p = pts[i];
      var prev = pts[Math.max(0, i - 1)];
      var next = pts[Math.min(pts.length - 1, i + 1)];
      posList.push(p[0], p[1], p[2]);
      dirList.push(next[0] - prev[0], next[1] - prev[1], next[2] - prev[2]);
      paramList.push(i / (pts.length - 1));
      seedList.push(seed);
      alphaList.push(alpha);
    }
    fiberStarts.push(start);
    fiberCounts.push(pts.length);
  }

  function evalCubic(p0, p1, p2, p3, t) {
    var u = 1 - t;
    var tt = t * t, uu = u * u;
    var uuu = uu * u, ttt = tt * t;
    return [
      uuu * p0[0] + 3 * uu * t * p1[0] + 3 * u * tt * p2[0] + ttt * p3[0],
      uuu * p0[1] + 3 * uu * t * p1[1] + 3 * u * tt * p2[1] + ttt * p3[1],
      uuu * p0[2] + 3 * uu * t * p1[2] + 3 * u * tt * p2[2] + ttt * p3[2]
    ];
  }

  function addBezierBundle(p0, p1, p2, p3, count, spread, baseAlpha) {
    for (var f = 0; f < count; f++) {
      var j0 = [(rand() - 0.5) * spread, (rand() - 0.5) * spread, (rand() - 0.5) * spread];
      var j1 = [(rand() - 0.5) * spread * 0.7, (rand() - 0.5) * spread * 0.7, (rand() - 0.5) * spread * 0.7];
      var j2 = [(rand() - 0.5) * spread * 0.7, (rand() - 0.5) * spread * 0.7, (rand() - 0.5) * spread * 0.7];
      var j3 = [(rand() - 0.5) * spread, (rand() - 0.5) * spread, (rand() - 0.5) * spread];
      var a = [p0[0] + j0[0], p0[1] + j0[1], p0[2] + j0[2]];
      var b = [p1[0] + j1[0], p1[1] + j1[1], p1[2] + j1[2]];
      var c = [p2[0] + j2[0], p2[1] + j2[1], p2[2] + j2[2]];
      var d = [p3[0] + j3[0], p3[1] + j3[1], p3[2] + j3[2]];
      var pts = [];
      for (var s = 0; s <= SEGMENTS; s++) {
        pts.push(evalCubic(a, b, c, d, s / SEGMENTS));
      }
      pushFiber(pts, baseAlpha * (0.65 + rand() * 0.7));
    }
  }

  // 1. Corpus Callosum — sweeping inter-hemispheric commissural arch (anterior to posterior)
  for (var slice = 0; slice < 9; slice++) {
    var z = -0.82 + (slice / 8) * 1.64;
    var archH = 0.78 - Math.abs(z) * 0.28;
    var spanX = 0.92 - Math.abs(z) * 0.16;
    addBezierBundle(
      [-spanX, -0.05 + Math.abs(z) * 0.08, z * 1.05],
      [-spanX * 0.45, archH, z * 0.92],
      [ spanX * 0.45, archH, z * 0.92],
      [ spanX, -0.05 + Math.abs(z) * 0.08, z * 1.05],
      10, 0.24, 0.28
    );
  }

  // 2. Superior Longitudinal & Arcuate Fasciculi (left & right hemispheres)
  [-1, 1].forEach(function (side) {
    addBezierBundle(
      [side * 0.42, 0.06, 0.95],
      [side * 0.88, 0.68, 0.35],
      [side * 0.92, 0.56, -0.42],
      [side * 0.52, -0.18, -0.88],
      34, 0.34, 0.26
    );
    // Inferior fronto-occipital / temporal sweep
    addBezierBundle(
      [side * 0.35, -0.12, 0.88],
      [side * 0.78, -0.26, 0.15],
      [side * 0.82, -0.22, -0.45],
      [side * 0.38, -0.08, -0.96],
      24, 0.28, 0.22
    );
    // Corticospinal / projection fan (brainstem rising into superior cortex)
    addBezierBundle(
      [side * 0.11, -0.92, -0.08],
      [side * 0.22, -0.25, -0.04],
      [side * 0.58, 0.42, 0.06],
      [side * 0.76, 0.78, 0.14],
      28, 0.30, 0.27
    );
    // Cingulum arch (inner medial curve)
    addBezierBundle(
      [side * 0.18, -0.08, 0.72],
      [side * 0.22, 0.58, 0.32],
      [side * 0.22, 0.55, -0.36],
      [side * 0.20, -0.20, -0.62],
      18, 0.16, 0.30
    );
  });

  function makeBuf(arr, attribName, size) {
    var buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(arr), gl.STATIC_DRAW);
    var loc = gl.getAttribLocation(prog, attribName);
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0);
    return buf;
  }

  makeBuf(posList, 'aPos', 3);
  makeBuf(dirList, 'aDir', 3);
  makeBuf(paramList, 'aParam', 1);
  makeBuf(seedList, 'aSeed', 1);
  makeBuf(alphaList, 'aAlpha', 1);

  var uProj = gl.getUniformLocation(prog, 'uProj');
  var uView = gl.getUniformLocation(prog, 'uView');
  var uTime = gl.getUniformLocation(prog, 'uTime');
  var uScroll = gl.getUniformLocation(prog, 'uScroll');
  var uIntensity = gl.getUniformLocation(prog, 'uIntensity');

  // Minimal 4x4 matrix math
  function perspective(fovRad, aspect, near, far) {
    var f = 1.0 / Math.tan(fovRad / 2);
    var nf = 1 / (near - far);
    return new Float32Array([
      f / aspect, 0, 0, 0,
      0, f, 0, 0,
      0, 0, (far + near) * nf, -1,
      0, 0, 2 * far * near * nf, 0
    ]);
  }

  function viewMatrix(rotY, rotX, tx, ty, tz) {
    var cy = Math.cos(rotY), sy = Math.sin(rotY);
    var cx = Math.cos(rotX), sx = Math.sin(rotX);
    // Rotate Y then X, then translate in camera space
    return new Float32Array([
      cy,      sy * sx,  sy * cx, 0,
      0,       cx,      -sx,      0,
     -sy,      cy * sx,  cy * cx, 0,
      tx,      ty,       tz,      1
    ]);
  }

  var width = 0, height = 0, dpr = 1;
  var pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  var scrollY = 0;
  var t = 0;
  var running = false;
  var rafId = 0;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';
    gl.viewport(0, 0, canvas.width, canvas.height);
    render();
  }

  function render() {
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE); // luminous additive fiber blending

    pointer.x += (pointer.tx - pointer.x) * 0.045;
    pointer.y += (pointer.ty - pointer.y) * 0.045;

    var vh = Math.max(1, window.innerHeight);
    var heroProgress = Math.min(1, scrollY / (vh * 1.1));
    var aspect = width / Math.max(1, height);

    var proj = perspective(42 * Math.PI / 180, aspect, 0.1, 20.0);

    // Position the 3D connectome prominently on the right half of desktop Hero,
    // drifting subtly deeper & calmer as the reader scrolls down into content
    var shiftX = (isHome && width >= 960) ? (0.72 - heroProgress * 0.35) : (width >= 960 ? 0.62 : 0.22);
    var shiftY = isHome ? (-0.04 + heroProgress * 0.22) : 0.06;
    var camZ = isHome ? (-3.25 - heroProgress * 0.85) : -4.15;

    var rotY = 0.55 + t * 0.14 + pointer.x * 0.42 + heroProgress * 0.65;
    var rotX = 0.24 + pointer.y * 0.26 - heroProgress * 0.18;

    var view = viewMatrix(rotY, rotX, shiftX, shiftY, camZ);
    var intensity = isHome ? (1.05 - heroProgress * 0.78) : 0.20;

    gl.uniformMatrix4fv(uProj, false, proj);
    gl.uniformMatrix4fv(uView, false, view);
    gl.uniform1f(uTime, t);
    gl.uniform1f(uScroll, heroProgress);
    gl.uniform1f(uIntensity, intensity);

    for (var i = 0; i < fiberStarts.length; i++) {
      gl.drawArrays(gl.LINE_STRIP, fiberStarts[i], fiberCounts[i]);
    }
  }

  function tick() {
    if (!running) return;
    t += 0.016;
    render();
    rafId = window.requestAnimationFrame(tick);
  }

  function start() {
    if (running || reduced || document.hidden) return;
    running = true;
    rafId = window.requestAnimationFrame(tick);
  }

  function stop() {
    running = false;
    if (rafId) { window.cancelAnimationFrame(rafId); rafId = 0; }
  }

  window.addEventListener('pointermove', function (e) {
    if (width > 0 && height > 0) {
      pointer.tx = (e.clientX / width - 0.5) * 2;
      pointer.ty = (e.clientY / height - 0.5) * 2;
    }
  }, { passive: true });

  window.addEventListener('scroll', function () {
    scrollY = window.scrollY || 0;
    if (!running) render();
  }, { passive: true });

  window.addEventListener('resize', resize, { passive: true });
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) stop(); else start();
  });

  if (mq && mq.addEventListener) {
    mq.addEventListener('change', function (e) {
      reduced = e.matches;
      if (reduced) stop(); else start();
    });
  }

  // --- Interactive micro-craft: specular spotlight tracking, auto-play visible
  //     showcase videos, and live hover wipe on SuCor MRI preview ---
  document.addEventListener('pointermove', function (e) {
    var target = e.target && e.target.closest && e.target.closest('[data-spotlight]');
    if (!target) return;
    var r = target.getBoundingClientRect();
    target.style.setProperty('--mx', (e.clientX - r.left) + 'px');
    target.style.setProperty('--my', (e.clientY - r.top) + 'px');
  }, { passive: true });

  // Interactive SuCor distorted <-> corrected MRI wipe right on the showcase frame
  document.querySelectorAll('[data-wipe]').forEach(function (stage) {
    var layer = stage.querySelector('.wipe-after');
    var rule = stage.querySelector('.wipe-rule');
    if (!layer || !rule) return;

    function setPct(pct) {
      var clamped = Math.max(6, Math.min(94, pct));
      layer.style.clipPath = 'inset(0 0 0 ' + clamped + '%)';
      rule.style.left = clamped + '%';
    }
    setPct(50);

    stage.addEventListener('pointermove', function (e) {
      var r = stage.getBoundingClientRect();
      if (r.width > 0) setPct(((e.clientX - r.left) / r.width) * 100);
    }, { passive: true });

    stage.addEventListener('pointerleave', function () { setPct(50); });
  });

  // Play showcase videos only when visible (respecting reduced-motion)
  var showcaseVideos = document.querySelectorAll('video[data-ambient-video]');
  if (showcaseVideos.length && !reduced && 'IntersectionObserver' in window) {
    var vio = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var v = entry.target;
        if (entry.isIntersecting) {
          var p = v.play();
          if (p && p.catch) p.catch(function () {});
        } else {
          v.pause();
        }
      });
    }, { threshold: 0.2 });
    showcaseVideos.forEach(function (v) { vio.observe(v); });
  }

  scrollY = window.scrollY || 0;
  resize();
  start();
})();
