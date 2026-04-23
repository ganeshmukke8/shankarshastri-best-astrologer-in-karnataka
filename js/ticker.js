/* ═══════════════════════════════════════════════════
   ticker.js — Continuous scrolling ticker animation
═══════════════════════════════════════════════════ */

(function initTicker() {
  var track = document.getElementById('ttrack');
  if (!track) return;

  /* Duplicate content so loop is seamless */
  var clone = track.cloneNode(true);
  clone.removeAttribute('id');
  track.parentElement.appendChild(clone);

  /* CSS animation handles the loop — just ensure
     the duplicate is placed correctly */
  /* If you need JS-driven ticker instead: */
  /*
  var offset = 0;
  (function animate() {
    offset -= 0.6;
    if (offset <= -track.scrollWidth) offset = 0;
    track.style.transform = 'translateX(' + offset + 'px)';
    clone.style.transform = 'translateX(' + (offset + track.scrollWidth) + 'px)';
    requestAnimationFrame(animate);
  })();
  */
})();
