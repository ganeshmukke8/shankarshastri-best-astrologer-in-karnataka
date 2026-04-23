/* ═══════════════════════════════════════════════════
   components.js — Shared HTML Injection
   Injects: cursor, social sidebar, float buttons,
            ticker, nav, footer into every page.
═══════════════════════════════════════════════════ */

(function () {
  'use strict';

  /* ── Active nav link detection ── */
  var pg = window.location.pathname.split('/').pop() || 'index.html';
  function a(file) { return pg === file ? ' class="on"' : ''; }

  /* ═══════════════════════════════════
     TOP BLOCK  (cursor · social · float · ticker · nav)
  ═══════════════════════════════════ */
  var top = `
<!-- SOCIAL SIDEBAR -->
<aside class="ss" aria-label="Social media links">
  <a href="https://www.facebook.com/share/1L9sx1jFAc/" target="_blank" rel="noopener" class="ss-fb" title="Facebook">
    <svg viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
  </a>
  <a href="https://www.instagram.com/shankar_raobhat?igsh=MWNhaXFzNGt4dDVzbA==" target="_blank" rel="noopener" class="ss-ig" title="Instagram">
    <svg viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8" fill="none" stroke="white" stroke-width="2"/><circle cx="17.5" cy="6.5" r="1.5" fill="white"/></svg>
  </a>
  <a href="tel:+919148874539" target="_blank" rel="noopener" class="ss-msg" title="Message">
    <svg viewBox="0 0 24 24"><path d="M12 2C6.5 2 2 6.1 2 11.2c0 2.9 1.4 5.6 3.7 7.3V22l3.4-1.9c.9.2 1.9.4 2.9.4 5.5 0 10-4.1 10-9.3S17.5 2 12 2z"/><path d="M6 14l3.5-3.5 2.4 2.4 3.6-3.4" fill="none" stroke="white" stroke-width="1.8" stroke-linecap="round"/></svg>
  </a>
  <a href="https://wa.me/qr/JRELWKBTHOG2D1" target="_blank" rel="noopener" class="ss-wa" title="WhatsApp">
    <svg viewBox="0 0 24 24"><path d="M17.5 14.4c-.3-.15-1.8-.87-2-.97-.3-.1-.5-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.23-.65.07-.3-.15-1.25-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.87 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.3.17-1.41-.07-.12-.27-.2-.57-.35zM12 2C6.48 2 2 6.48 2 12c0 1.85.5 3.59 1.38 5.09L2 22l5.05-1.35A9.97 9.97 0 0 0 12 22c5.52 0 10-4.48 10-10S17.52 2 12 2z"/></svg>
  </a>
  <a href="tel:+919148874539" class="ss-ph" title="Call Now">
    <svg viewBox="0 0 24 24"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1A19.5 19.5 0 0 1 4.7 12 19.8 19.8 0 0 1 1.6 3.4 2 2 0 0 1 3.6 1.2h3a2 2 0 0 1 2 1.7c.1.8.4 1.6.7 2.8a2 2 0 0 1-.45 2.1L7.9 8.8a16 16 0 0 0 6 6l.9-.9a2 2 0 0 1 2.1-.45c1.2.3 2 .6 2.8.7A2 2 0 0 1 22 16.9z"/></svg>
  </a>
</aside>

<!-- FLOATING CALL / WHATSAPP BUTTONS -->
<div class="fb">
  <a href="https://wa.me/qr/JRELWKBTHOG2D1" class="fb-wa" title="WhatsApp">
    <svg viewBox="0 0 24 24"><path d="M17.5 14.4c-.3-.15-1.8-.87-2-.97-.3-.1-.5-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.23-.65.07-.3-.15-1.25-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.87 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.3.17-1.41-.07-.12-.27-.2-.57-.35zM12 2C6.48 2 2 6.48 2 12c0 1.85.5 3.59 1.38 5.09L2 22l5.05-1.35A9.97 9.97 0 0 0 12 22c5.52 0 10-4.48 10-10S17.52 2 12 2z"/></svg>
  </a>
  <a href="tel:+91 9148874539" class="fb-call" title="Call Now">
    <svg viewBox="0 0 24 24"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1A19.5 19.5 0 0 1 4.7 12 19.8 19.8 0 0 1 1.6 3.4 2 2 0 0 1 3.6 1.2h3a2 2 0 0 1 2 1.7c.1.8.4 1.6.7 2.8a2 2 0 0 1-.45 2.1L7.9 8.8a16 16 0 0 0 6 6l.9-.9a2 2 0 0 1 2.1-.45c1.2.3 2 .6 2.8.7A2 2 0 0 1 22 16.9z" fill="var(--ink)"/></svg>
  </a>
</div>

<!-- TOP TICKER -->
<div class="ticker" role="marquee" aria-label="Announcements">
  <div class="ticker-track" id="ttrack">
    <div class="ticker-item">☎ +91 9148874539 <span class="tk-sep"></span></div>
    <div class="ticker-item">✦ Best Astrologer in karnataka <span class="tk-sep"></span></div>
    <div class="ticker-item">📍 Bengaluru,Karnataka <span class="tk-sep"></span></div>
    <div class="ticker-item">✦ 36 Years of Astrological Excellence <span class="tk-sep"></span></div>
    <div class="ticker-item">✉ shankarshastri1992@gmai.com <span class="tk-sep"></span></div>
    <div class="ticker-item">✦ Vedic Astrology · Spiritual Healing · Love Problems <span class="tk-sep"></span></div>
    <div class="ticker-item">☎ +91 9148874539 <span class="tk-sep"></span></div>
    <div class="ticker-item">✦ Best Astrologer in karnataka <span class="tk-sep"></span></div>
    <div class="ticker-item">📍 Bengaluru,Karnataka <span class="tk-sep"></span></div>
    <div class="ticker-item">✦ 36 Years of Astrological Excellence <span class="tk-sep"></span></div>
    <div class="ticker-item">✉ shankarshastri1992@gmai.com <span class="tk-sep"></span></div>
    <div class="ticker-item">✦ Vedic Astrology · Spiritual Healing · Love Problems <span class="tk-sep"></span></div>
  </div>
</div>

<!-- NAVIGATION -->
<nav class="nav" role="navigation" aria-label="Main navigation">
  <div class="nav-logo" onclick="location.href='index.html'" role="button" tabindex="0" aria-label="Go to home" style="cursor:pointer">
    <div class="nav-logo-ico">
      <img src="https://editzstock.com/wp-content/uploads/2022/07/Shiv-ji-trishul-clipart-png-image-1024x1024.png" alt="Pandit shankar Logo">
    </div>
    <div class="nav-logo-txt">
      <div class="n1 gold-dark">Pandit shankar shastri </div>
      <div class="n2">Astrologer · karnataka</div>
    </div>
  </div>
  <button class="nav-toggle" type="button" aria-label="Toggle menu" aria-expanded="false" aria-controls="main-nav-links">☰</button>
  <ul class="nav-links" id="main-nav-links">
    <li><a href="index.html"   ${a('index.html')}>Home</a></li>
    <li><a href="about.html"   ${a('about.html')}>About Us</a></li>
    <li><a href="services.html"${a('services.html')}>Services</a></li>
    <li class="nd">
      <a href="services.html">All Services <span class="chv">▾</span></a>
      <div class="nd-menu">
        <a href="service.html?id=black-magic">Black Magic Removal</a>
        <a href="service.html?id=curse">Curse Removal Expert</a>
        <a href="service.html?id=divorce">Divorce Problems</a>
        <a href="service.html?id=family">Family Problem Solution</a>
        <a href="service.html?id=love">Famous Love Back</a>
        <a href="service.html?id=finance">Financial Problems</a>
        <a href="service.html?id=health">Health Issues</a>
        <a href="service.html?id=horoscope">Horoscope Reading</a>
        <a href="service.html?id=negative">Negative Energy Removal</a>
        <a href="service.html?id=psychic">Psychic Reading</a>
        <a href="service.html?id=spiritual">Spiritual Healing</a>
        <a href="service.html?id=vashikaran">Vashikaran Specialist</a>
        <a href="service.html?id=vedic">Vedic Astrology</a>
        <a href="service.html?id=kundali">Kundali Matching</a>
        <a href="service.html?id=voodoo">Voodoo Spell Specialist</a>
      </div>
    </li>
    <li><a href="contact.html" ${a('contact.html')}>Contact Us</a></li>
    <li><a href="blog.html"    ${a('blog.html')}>Blog</a></li>
  </ul>
  <a href="contact.html" class="nav-cta">Book Consultation</a>
</nav>`;

  /* ═══════════════════════════════════
     FOOTER
  ═══════════════════════════════════ */
  var footer = `
<footer>
  <div class="ft-g">

    <!-- Brand -->
    <div>
      <div class="nav-logo" onclick="location.href='index.html'" style="cursor:pointer" role="button" tabindex="0" aria-label="Go to home">
        <div class="nav-logo-ico"><img src="https://i.pinimg.com/736x/e7/22/a5/e722a57a5291555eac663470693434ce.jpg" alt="Logo" loading="lazy"></div>
        <div class="nav-logo-txt">
          <div class="n1 gold">Pandit shankar shastri</div>
          <div class="n2" style="color:rgba(255,255,255,.28)">Astrologer · shankar </div>
        </div>
      </div>
      <p class="ft-desc">shankar is one of the leading astrologers in karnataka, accurately predicting your future based on planetary placement and combination. Consult for a bright future.</p>
      <div class="ft-soc">
        <a href="https://www.facebook.com/share/1L9sx1jFAc/" target="_blank" class="ss-fb" title="Facebook"><svg viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg></a>
        <a href="https://www.instagram.com/shankar_raobhat?igsh=MWNhaXFzNGt4dDVzbA==" target="_blank" class="ss-ig" title="Instagram"><svg viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8" fill="none" stroke="white" stroke-width="2"/><circle cx="17.5" cy="6.5" r="1.5" fill="white"/></svg></a>
        <a href="tel:+919148874539" target="_blank" class="ss-msg" title="Messenger"><svg viewBox="0 0 24 24"><path d="M12 2C6.5 2 2 6.1 2 11.2c0 2.9 1.4 5.6 3.7 7.3V22l3.4-1.9c.9.2 1.9.4 2.9.4 5.5 0 10-4.1 10-9.3S17.5 2 12 2z"/><path d="M6 14l3.5-3.5 2.4 2.4 3.6-3.4" fill="none" stroke="white" stroke-width="1.8" stroke-linecap="round"/></svg></a>
        <a href="https://wa.me/qr/JRELWKBTHOG2D1" target="_blank" class="ss-wa" title="WhatsApp"><svg viewBox="0 0 24 24"><path d="M17.5 14.4c-.3-.15-1.8-.87-2-.97-.3-.1-.5-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.23-.65.07-.3-.15-1.25-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.87 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.3.17-1.41-.07-.12-.27-.2-.57-.35zM12 2C6.48 2 2 6.48 2 12c0 1.85.5 3.59 1.38 5.09L2 22l5.05-1.35A9.97 9.97 0 0 0 12 22c5.52 0 10-4.48 10-10S17.52 2 12 2z"/></svg></a>
        <a href="tel:+919148874539" class="ss-ph" title="Call Now"><svg viewBox="0 0 24 24"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1A19.5 19.5 0 0 1 4.7 12 19.8 19.8 0 0 1 1.6 3.4 2 2 0 0 1 3.6 1.2h3a2 2 0 0 1 2 1.7c.1.8.4 1.6.7 2.8a2 2 0 0 1-.45 2.1L7.9 8.8a16 16 0 0 0 6 6l.9-.9a2 2 0 0 1 2.1-.45c1.2.3 2 .6 2.8.7A2 2 0 0 1 22 16.9z" fill="var(--ink)"/></svg></a>
      </div>
    </div>

    <!-- Quick Links -->
    <div class="ft-col">
      <h4>Quick Links</h4>
      <ul>
        <li><a href="index.html">Home</a></li>
        <li><a href="about.html">About Us</a></li>
        <li><a href="services.html">Services</a></li>
        <li><a href="blog.html">Blog</a></li>
        <li><a href="contact.html">Contact Us</a></li>
      </ul>
    </div>

    <!-- Our Services -->
    <div class="ft-col">
      <h4>Our Services</h4>
      <ul>
        <li><a href="service.html?id=spiritual">Spiritual Healing</a></li>
        <li><a href="service.html?id=black-magic">Black Magic Removal</a></li>
        <li><a href="service.html?id=love">Famous Love Back</a></li>
        <li><a href="service.html?id=vedic">Vedic Astrology</a></li>
        <li><a href="service.html?id=divorce">Divorce Problems</a></li>
        <li><a href="service.html?id=health">Health Issue Solution</a></li>
        <li><a href="service.html?id=psychic">Psychic Reading</a></li>
        <li><a href="service.html?id=vashikaran">Vashikaran Specialist</a></li>
        <li><a href="service.html?id=negative">Negative Energy Removal</a></li>
        <li><a href="service.html?id=curse">Curse Removal Expert</a></li>
      </ul>
    </div>

    <!-- Contact + Map -->
    <div class="ft-col">
      <h4>Contact Us</h4>
      <div class="ft-ci"><svg viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg><span>Bengaluru,Karnataka</span></div>
      <div class="ft-ci"><svg viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6" fill="none" stroke="var(--g3)" stroke-width="2"/></svg><span>shankarshastri1992@gmail.com</span></div>
      <div class="ft-ci"><svg viewBox="0 0 24 24"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1A19.5 19.5 0 0 1 4.7 12 19.8 19.8 0 0 1 1.6 3.4 2 2 0 0 1 3.6 1.2h3a2 2 0 0 1 2 1.7c.1.8.4 1.6.7 2.8a2 2 0 0 1-.45 2.1L7.9 8.8a16 16 0 0 0 6 6l.9-.9a2 2 0 0 1 2.1-.45c1.2.3 2 .6 2.8.7A2 2 0 0 1 22 16.9z"/></svg><span>+91 9148874539</span></div>
      <div class="ft-map">
        <iframe src="https://www.google.com/maps?q=Bengaluru&output=embed" allowfullscreen loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="karnataka location"></iframe>
      </div>
    </div>

  </div><!-- /ft-g -->

  <div class="ft-bot">
    <p>2026 Pandit shankar Astrologer. All rights reserved.</p>
    <p>Web Designed by <a href="#">Ganesh Global Web Services</a></p>
  </div>
</footer>`;

  /* ── Inject ── */
  document.body.insertAdjacentHTML('afterbegin', top);
  document.body.insertAdjacentHTML('beforeend', footer);

  /* ── Mobile nav toggle ── */
  var nav = document.querySelector('.nav');
  var navToggle = document.querySelector('.nav-toggle');
  var navLinks = document.querySelector('.nav-links');
  if (nav && navToggle && navLinks) {
    navToggle.addEventListener('click', function () {
      var isOpen = nav.classList.toggle('nav-open');
      navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      navToggle.textContent = isOpen ? '✕' : '☰';
    });

    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('nav-open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.textContent = '☰';
      });
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 768 && nav.classList.contains('nav-open')) {
        nav.classList.remove('nav-open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.textContent = '☰';
      }
    });
  }

})();
