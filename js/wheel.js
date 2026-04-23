/* ═══════════════════════════════════════════════════
   wheel.js — Zodiac Wheel (geometric, no symbols)
              + Hero star particles
              + Blog star particles
═══════════════════════════════════════════════════ */

/* ── ZODIAC WHEEL ──
   Builds:
   • 12 spokes  (zwSpokes)
   • 36 ticks   (zwTicks)
   • 24 dots    (zwDots)
   All pure geometric — zero text symbols
─────────────────────────────────────────────────── */
(function buildWheel() {
  /* 12 spokes at 30° increments */
  var spokesEl = document.getElementById('zwSpokes');
  if (spokesEl) {
    for (var i = 0; i < 12; i++) {
      var s = document.createElement('div');
      s.className = 'zw-spoke';
      s.style.transform = 'rotate(' + (i * 30) + 'deg)';
      spokesEl.appendChild(s);
    }
  }

  /* 36 tick marks at 10° increments */
  var ticksEl = document.getElementById('zwTicks');
  if (ticksEl) {
    for (var j = 0; j < 36; j++) {
      var t = document.createElement('div');
      t.className = 'zw-tick';
      t.style.transform = 'rotate(' + (j * 10) + 'deg)';
      ticksEl.appendChild(t);
    }
  }

  /* 24 outer dot markers at 15° increments */
  var dotsEl = document.getElementById('zwDots');
  if (dotsEl) {
    for (var k = 0; k < 24; k++) {
      var d = document.createElement('div');
      d.className = 'zw-dot';
      d.style.transform = 'rotate(' + (k * 15) + 'deg)';
      dotsEl.appendChild(d);
    }
  }
})();

/* ── HERO PARTICLES ── */
(function buildHeroParticles() {
  var container = document.getElementById('heroParts');
  if (!container) return;

  for (var i = 0; i < 80; i++) {
    var s = document.createElement('div');
    s.className = 'hp';
    var sz = Math.random() * 2 + 0.4;
    s.style.left = Math.random() * 100 + '%';
    s.style.top = Math.random() * 100 + '%';
    s.style.width = sz + 'px';
    s.style.height = sz + 'px';
    s.style.opacity = (Math.random() * 0.7 + 0.1).toFixed(2);
    s.style.animationDelay = (Math.random() * 5).toFixed(2) + 's';
    s.style.animationDuration = (Math.random() * 2.5 + 2).toFixed(2) + 's';
    container.appendChild(s);
  }
})();

/* ── BLOG STAR PARTICLES ── */
(function buildBlogStars() {
  var container = document.getElementById('bhStars');
  if (!container) return;

  for (var i = 0; i < 90; i++) {
    var s = document.createElement('div');
    s.className = 'bh-star';
    var sz = Math.random() * 2 + 0.5;
    s.style.left = Math.random() * 100 + '%';
    s.style.top = Math.random() * 100 + '%';
    s.style.width = sz + 'px';
    s.style.height = sz + 'px';
    s.style.animationDelay = (Math.random() * 5).toFixed(2) + 's';
    s.style.animationDuration = (Math.random() * 2 + 2).toFixed(2) + 's';
    container.appendChild(s);
  }
})();
