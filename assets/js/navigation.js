(function () {
  var nav = document.querySelector('.topnav');
  var toggle = document.querySelector('.menu-toggle');
  var links = Array.from(nav.querySelectorAll('a[href^="#"]')).filter(function (link) {
    return link.getAttribute('href') !== '#top';
  });
  var mobile = window.matchMedia('(max-width: 760px)');

  function closeMenu(returnFocus) {
    nav.classList.remove('menu-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open navigation');
    if (returnFocus) toggle.focus();
  }

  toggle.hidden = false;
  nav.classList.add('has-menu');
  toggle.addEventListener('click', function () {
    var open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    nav.classList.toggle('menu-open', open);
  });
  nav.addEventListener('click', function (event) {
    var link = event.target.closest('a');
    if (!link) return;
    closeMenu(false);
    if (mobile.matches && link.hash && link.pathname === window.location.pathname) {
      var target = document.getElementById(link.hash.slice(1));
      if (target) {
        target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
      }
    }
  });
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && nav.classList.contains('menu-open')) closeMenu(true);
  });
  document.addEventListener('click', function (event) {
    if (!nav.contains(event.target)) closeMenu(false);
  });
  nav.addEventListener('focusout', function (event) {
    if (!nav.contains(event.relatedTarget)) closeMenu(false);
  });
  mobile.addEventListener('change', function () { closeMenu(false); });

  // Pick the last section that has reached the space beneath the sticky header.
  var scheduled = false;
  function updateCurrentSection() {
    var current = null;
    var offset = nav.offsetHeight + 100;
    links.forEach(function (link) {
      var section = document.querySelector(link.getAttribute('href'));
      if (section && section.getBoundingClientRect().top <= offset) current = link;
    });
    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 8) {
      current = links[links.length - 1];
    }
    links.forEach(function (link) {
      if (link === current) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    scheduled = false;
  }
  function scheduleUpdate() {
    if (!scheduled) {
      scheduled = true;
      window.requestAnimationFrame(updateCurrentSection);
    }
  }
  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate);
  updateCurrentSection();
}());
