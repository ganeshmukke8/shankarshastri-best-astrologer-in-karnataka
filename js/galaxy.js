/* ═══════════════════════════════════════════════════
   galaxy.js — Three.js 3D Galaxy for Hero Section
   Right panel — index.html home page only
═══════════════════════════════════════════════════ */

(function () {
  'use strict';

  const canvas = document.getElementById('galaxy-canvas');
  if (!canvas || typeof THREE === 'undefined') return;

  /* ── Renderer ── */
  const renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    alpha: true,           /* transparent — blends with hero bg */
    antialias: false,      /* perf                              */
    powerPreference: 'high-performance'
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(0x000000, 0);

  /* ── Scene & Camera ── */
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 100);
  camera.position.set(0, 2, 6);
  camera.lookAt(0, 0, 0);

  /* ── Star texture — glowing circle ── */
  function makeStarTex() {
    const c = document.createElement('canvas');
    c.width = 64; c.height = 64;
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0.00, 'rgba(255,255,255,1)');
    g.addColorStop(0.20, 'rgba(255,240,180,0.9)');
    g.addColorStop(0.55, 'rgba(160,100,10,0.35)');
    g.addColorStop(1.00, 'rgba(0,0,0,0)');
    ctx.clearRect(0, 0, 64, 64);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 64, 64);
    return new THREE.CanvasTexture(c);
  }

  const starTex = makeStarTex();

  /* ── Galaxy geometry ── */
  const MAIN_COUNT = 7000;   /* spiral arm particles          */
  const EXTRA_COUNT = 1200;   /* scattered background stars    */
  const TOTAL = MAIN_COUNT + EXTRA_COUNT;

  const positions = new Float32Array(TOTAL * 3);
  const colors = new Float32Array(TOTAL * 3);
  const sizes = new Float32Array(TOTAL);

  const cGold = new THREE.Color('#d4900a');  /* warm gold   — core     */
  const cAmber = new THREE.Color('#8a4808');  /* amber       — mid-inner*/
  const cPurple = new THREE.Color('#4828a0');  /* violet      — mid      */
  const cBlue = new THREE.Color('#0c1468');  /* deep navy   — outer    */
  const cWhite = new THREE.Color('#c8d8ff');  /* cold white  — field    */

  const BRANCHES = 4;
  const RADIUS = 4.5;
  const SPIN = 1.5;  /* spin tightness */

  /* Spiral arm particles */
  for (let i = 0; i < MAIN_COUNT; i++) {
    const i3 = i * 3;

    const r = Math.random() * RADIUS;
    const br = (i % BRANCHES) / BRANCHES * Math.PI * 2;
    const sp = r * SPIN;

    const rp = Math.pow(Math.random(), 3.5);
    const sign = Math.random() < 0.5 ? 1 : -1;
    const rx = rp * sign * 0.38 * r;
    const ry = rp * sign * 0.10 * r;  /* thin disk */
    const rz = rp * sign * 0.38 * r;

    positions[i3] = Math.cos(br + sp) * r + rx;
    positions[i3 + 1] = ry;
    positions[i3 + 2] = Math.sin(br + sp) * r + rz;

    /* Gold → amber → purple → deep blue (core → outer) */
    const t = r / RADIUS;
    const col = cGold.clone();
    if (t < 0.25) col.lerp(cAmber, t / 0.25);
    else if (t < 0.55) col.copy(cAmber).lerp(cPurple, (t - 0.25) / 0.30);
    else col.copy(cPurple).lerp(cBlue, (t - 0.55) / 0.45);

    colors[i3] = col.r;
    colors[i3 + 1] = col.g;
    colors[i3 + 2] = col.b;

    /* Bigger & brighter near centre */
    sizes[i] = (1.5 - t * 0.8) * (Math.random() * 1.3 + 0.3);
  }

  /* Scattered background field stars */
  for (let i = MAIN_COUNT; i < TOTAL; i++) {
    const i3 = i * 3;
    positions[i3] = (Math.random() - 0.5) * 14;
    positions[i3 + 1] = (Math.random() - 0.5) * 9;
    positions[i3 + 2] = (Math.random() - 0.5) * 14;

    const b = 0.4 + Math.random() * 0.6;
    colors[i3] = b * cWhite.r;
    colors[i3 + 1] = b * cWhite.g;
    colors[i3 + 2] = b * cWhite.b;

    sizes[i] = Math.random() * 0.5 + 0.08;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

  const mat = new THREE.PointsMaterial({
    size: 0.03,
    sizeAttenuation: true,
    map: starTex,
    vertexColors: true,
    transparent: true,
    opacity: 0.88,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  });

  const galaxy = new THREE.Points(geo, mat);
  scene.add(galaxy);

  /* ── Centre glow sprites ── */
  function makeGlowTex(c0, c1) {
    const c = document.createElement('canvas');
    c.width = 128; c.height = 128;
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0.00, c0);
    g.addColorStop(0.35, c1);
    g.addColorStop(1.00, 'rgba(0,0,0,0)');
    ctx.clearRect(0, 0, 128, 128);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
    return new THREE.CanvasTexture(c);
  }

  function addSprite(tex, hexColor, size, opacity) {
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({
      map: tex,
      color: hexColor,
      transparent: true,
      blending: THREE.AdditiveBlending,
      opacity: opacity,
      depthWrite: false
    }));
    sp.scale.set(size, size, 1);
    scene.add(sp);
    return sp;
  }

  const outerGlowTex = makeGlowTex('rgba(200,146,10,0.85)', 'rgba(80,30,160,0.25)');
  const midGlowTex = makeGlowTex('rgba(220,170,50,0.95)', 'rgba(180,80,10,0.4)');
  const innerGlowTex = makeGlowTex('rgba(255,245,180,1)', 'rgba(220,160,20,0.7)');

  const glowOuter = addSprite(outerGlowTex, 0xc8920a, 4.0, 0.50);
  const glowMid = addSprite(midGlowTex, 0xe8b030, 1.8, 0.70);
  const glowInner = addSprite(innerGlowTex, 0xfffad0, 0.7, 0.90);

  /* ── Responsive resize ── */
  function resize() {
    const w = canvas.clientWidth || 600;
    const h = canvas.clientHeight || 600;
    if (canvas.width === w && canvas.height === h) return;
    renderer.setSize(w, h, false);  /* false = don't override CSS */
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }

  /* ── Mouse parallax ── */
  let tx = 0, ty = 0;     /* mouse target              */
  let px = 0, py = 2.0;   /* camera current (eased)    */

  const heroEl = canvas.closest('.hero') || document.documentElement;
  heroEl.addEventListener('mousemove', e => {
    const r = heroEl.getBoundingClientRect();
    tx = ((e.clientX - r.left) / r.width - 0.5) * 1.6;
    ty = ((e.clientY - r.top) / r.height - 0.5) * -1.0;
  });

  /* ── Animation loop ── */
  const clock = new THREE.Clock();

  function tick() {
    requestAnimationFrame(tick);

    resize();

    const t = clock.getElapsedTime();

    /* Smooth galaxy rotation */
    galaxy.rotation.y = t * 0.038;
    galaxy.rotation.x = 0.18 + Math.sin(t * 0.07) * 0.028;

    /* Eased camera parallax */
    px += (tx * 0.45 - px) * 0.022;
    py += (ty * 0.30 + 2.0 - py) * 0.022;
    camera.position.x = px;
    camera.position.y = py;
    camera.lookAt(0, 0, 0);

    /* Outer glow pulse */
    const pulse = 1 + Math.sin(t * 0.65) * 0.07;
    glowOuter.scale.set(4 * pulse, 4 * pulse, 1);
    glowOuter.material.opacity = 0.45 + Math.sin(t * 0.5) * 0.08;

    /* Mid glow breathe */
    glowMid.material.opacity = 0.65 + Math.sin(t * 0.9 + 0.5) * 0.10;

    /* Inner core flicker */
    glowInner.material.opacity = 0.85 + Math.sin(t * 1.8 + 1.0) * 0.12;

    renderer.render(scene, camera);
  }

  tick();

  window.addEventListener('resize', resize);

})();


/* ═══════════════════════════════════════════════════
   TWINKLING STARS — Hero LEFT panel
   Adds blinking white star dots over the dark left
   side of the hero section (hero-particles div)
═══════════════════════════════════════════════════ */

(function createTwinklingStars() {

  var container = document.querySelector('.hero-particles');
  if (!container) return;

  var STAR_COUNT = 150;  /* ← increase for more stars, decrease for fewer */

  for (var i = 0; i < STAR_COUNT; i++) {

    var star = document.createElement('div');

    /* Random size between 0.5px and 3.5px */
    var size = Math.random() * 3 + 0.5;

    /* Random twinkle speed between 1.5s and 4.5s */
    var duration = (Math.random() * 3 + 1.5).toFixed(2);

    /* Random delay so they don't all blink together */
    var delay = (Math.random() * 6).toFixed(2);

    /* Random brightness */
    var opacity = (Math.random() * 0.7 + 0.2).toFixed(2);

    /* Random colour — mostly white, some gold/blue */
    var colours = [
      'rgba(255, 255, 255, ' + opacity + ')',   /* white      */
      'rgba(255, 255, 255, ' + opacity + ')',   /* white      */
      'rgba(255, 255, 255, ' + opacity + ')',   /* white      */
      'rgba(245, 208, 96,  ' + opacity + ')',   /* gold       */
      'rgba(180, 210, 255, ' + opacity + ')'    /* cool blue  */
    ];
    var colour = colours[Math.floor(Math.random() * colours.length)];

    /* Apply all styles */
    star.style.cssText = [
      'position: absolute',
      'border-radius: 50%',
      'pointer-events: none',
      'background: ' + colour,
      'left: ' + (Math.random() * 100).toFixed(2) + '%',
      'top: ' + (Math.random() * 100).toFixed(2) + '%',
      'width: ' + size.toFixed(2) + 'px',
      'height: ' + size.toFixed(2) + 'px',
      'animation: heroStarTwinkle ' + duration + 's ease-in-out ' + delay + 's infinite',
      'will-change: opacity, transform'
    ].join('; ');

    container.appendChild(star);
  }

  /* ── Inject @keyframes into page (only once) ── */
  if (!document.getElementById('hero-star-style')) {
    var style = document.createElement('style');
    style.id = 'hero-star-style';
    style.innerHTML = [
      '@keyframes heroStarTwinkle {',
      '  0%   { opacity: 0.05; transform: scale(0.7);  }',
      '  25%  { opacity: 0.6;  transform: scale(1.1);  }',
      '  50%  { opacity: 1;    transform: scale(1.6);  }',
      '  75%  { opacity: 0.5;  transform: scale(1.1);  }',
      '  100% { opacity: 0.05; transform: scale(0.7);  }',
      '}',
      '',
      '/* Make sure container fills left panel */',
      '.hero-particles {',
      '  position: absolute;',
      '  inset: 0;',
      '  pointer-events: none;',
      '  z-index: 1;',
      '  overflow: hidden;',
      '}'
    ].join('\n');
    document.head.appendChild(style);
  }

})();