// ═══ PROMO BANNER — single source of truth ═══════════════
// Edit the markup/content here once; every page that mounts
// <div id="promo-banner-mount"></div> + this script stays in sync.

(function () {
  var HTML = ''
    + '<section class="promo-banner" id="promo" data-screen-label="Promo banner">'
    + '  <div class="wrap">'
    + '    <div class="promo-card" id="promoCard">'
    + ''
    + '      <div class="promo-slide on" data-slide="0">'
    + '        <div class="promo-img"><image-slot id="promo-winterrec" src="images/slots/winter-indoor-photo.jpg" shape="rect" fit="cover" placeholder="Drop the Winter Indoor banner graphic"></image-slot></div>'
    + '        <div class="promo-text">'
    + '          <span class="promo-badge promo-badge-gold">Winter Indoor · Registration Dec 7 – Jan 3</span>'
    + '          <h2>Winter Indoor — Saturdays in the <span class="masque" style="color:var(--red);">gym.</span></h2>'
    + '          <p>Saturday indoor soccer for ages 3–11 at the David Brearley High School gym, January 30 – March 13 (7 weeks). Each player gets a ball and a t-shirt. <strong>Space is very limited.</strong></p>'
    + ''
    + '          <div class="promo-dates">'
    + '            <div class="pd-item"><span class="pd-l">Ages</span><span class="pd-v">3–11</span></div>'
    + '            <div class="pd-item"><span class="pd-l">Season</span><span class="pd-v">1/30–3/13</span></div>'
    + '            <div class="pd-item"><span class="pd-l">Register</span><span class="pd-v">12/7–1/3</span></div>'
    + '          </div>'
    + ''
    + '          <div class="promo-cta-row">'
    + '            <a class="btn btn-primary btn-sm" href="winter.html">Winter Indoor details →</a>'
    + '            <div class="promo-dots" id="promoDots">'
    + '              <button class="promo-dot on" data-i="0" aria-label="Promo 1"></button>'
    + '            </div>'
    + '          </div>'
    + '        </div>'
    + '      </div>'
    + ''
    + '    </div>'
    + '  </div>'
    + '</section>';

  function mount() {
    var slot = document.getElementById('promo-banner-mount');
    if (!slot) return;
    slot.outerHTML = HTML;
    wireDots();
  }

  function wireDots() {
    var card = document.getElementById('promoCard');
    if (!card) return;
    var slides = card.querySelectorAll('.promo-slide');
    var dotsWrap = document.getElementById('promoDots');
    if (slides.length <= 1) { if (dotsWrap) dotsWrap.style.display = 'none'; return; }
    var dots = dotsWrap.querySelectorAll('.promo-dot');
    dots.forEach(function (d) {
      d.addEventListener('click', function () {
        var i = parseInt(d.getAttribute('data-i'), 10);
        slides.forEach(function (s, idx) { s.classList.toggle('on', idx === i); });
        dots.forEach(function (dd, idx) { dd.classList.toggle('on', idx === i); });
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else {
    mount();
  }
})();

/* ════════════════════════════════════════════════════════════════════
   ARCHIVED — FALL 2026 REC SCHEDULE SLIDE (hidden Nov 2026, save for Fall 2027)
   To reuse: swap this slide back in for the live slide above and update
   the badge, dates, and copy for Fall 2027.

    + '      <div class="promo-slide on" data-slide="0">'
    + '        <div class="promo-img"><image-slot id="promo-fallrec" src="images/slots/promo-fallrec.jpg" shape="rect" fit="cover" placeholder="Drop the Fall Rec Soccer banner graphic"></image-slot></div>'
    + '        <div class="promo-text">'
    + '          <span class="promo-badge promo-badge-gold">Fall 2026 schedules posted</span>'
    + '          <h2>Fall Rec Soccer — see your team\'s <span class="masque" style="color:var(--red);">schedule.</span></h2>'
    + '          <p>Mini Stars, Little Stars, and Future Stars — Fall 2026 practice and game schedules are up. Find your team\'s day, time, and field.</p>'
    + ''
    + '          <div class="promo-dates">'
    + '            <div class="pd-item"><span class="pd-l">Starts</span><span class="pd-v">9/19</span></div>'
    + '            <div class="pd-item"><span class="pd-l">Weeks</span><span class="pd-v">7</span></div>'
    + '            <div class="pd-item"><span class="pd-l">Final week</span><span class="pd-v">10/31</span></div>'
    + '          </div>'
    + ''
    + '          <div class="promo-cta-row">'
    + '            <a class="btn btn-primary btn-sm" href="recreation.html">View the Fall schedule →</a>'
    + '            <div class="promo-dots" id="promoDots">'
    + '              <button class="promo-dot on" data-i="0" aria-label="Promo 1"></button>'
    + '            </div>'
    + '          </div>'
    + '        </div>'
    + '      </div>'
    + ''
════════════════════════════════════════════════════════════════════ */
