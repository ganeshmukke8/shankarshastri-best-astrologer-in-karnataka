/* ═══════════════════════════════════════════════════
   router.js — Service Detail Page Populator + FAQ
   Used only on service.html
═══════════════════════════════════════════════════ */

/* ─────────────────────────────────────────────────
   tf(questionEl)  — FAQ accordion toggle
───────────────────────────────────────────────── */
function tf(el) {
  var item = el.parentElement;
  var wasOpen = item.classList.contains('open');

  document.querySelectorAll('.fq').forEach(function (q) {
    q.classList.remove('open');
  });

  if (!wasOpen) item.classList.add('open');
}

/* Helper — safely set textContent */
function _set(id, val) {
  var el = document.getElementById(id);
  if (el) el.textContent = val || '';
}

/* ─────────────────────────────────────────────────
   Populate service.html from ?id= URL param
   Runs as IIFE — scripts are at bottom of <body>
   so DOM is fully parsed when this script loads.
───────────────────────────────────────────────── */
(function initServicePage() {
  var params = new URLSearchParams(window.location.search);
  var id = params.get('id');

  if (!id) return;
  if (typeof SD === 'undefined') return;
  if (!SD[id]) return;

  var d = SD[id];

  /* ── Hero ── */
  var img = document.getElementById('svhImg');
  if (img) img.src = d.hero;

  var titleEl = document.getElementById('svhTitle');
  if (titleEl) titleEl.textContent = d.h2;

  var subEl = document.getElementById('svhSub');
  if (subEl) subEl.textContent = 'Ancient Vedic wisdom · Spiritual healing';

  var breadEl = document.getElementById('svhBread');
  if (breadEl) {
    var shortName = d.h2.replace(' Astrologer in karnataka', '').replace(' in karnataka', '');
    breadEl.textContent = shortName;
  }

  /* ── Update page <title> ── */
  document.title = d.h2 + ' | shankar shastri';

  /* ── Main body ── */
  _set('spH1', d.h2);
  _set('spP1', d.p1);
  _set('spP2', d.p2);
  _set('spFH1', d.fh1);
  _set('spFP1', d.fp1);
  _set('spFH2', d.fh2);
  _set('spFP2', d.fp2);

  var i1 = document.getElementById('spI1');
  var i2 = document.getElementById('spI2');
  if (i1) i1.src = d.img1;
  if (i2) i2.src = d.img2;

  /* ── Sidebar — highlight active link ── */
  document.querySelectorAll('.sb-nav a').forEach(function (a) {
    a.classList.remove('on');
    if (a.getAttribute('href') === 'service.html?id=' + id) {
      a.classList.add('on');
    }
  });

})();
