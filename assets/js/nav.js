(function () {
  // Sticky bar shadow once the page scrolls, and highlight the section in view.
  var bar = document.querySelector('.topbar');
  var links = Array.from(document.querySelectorAll('.nav-links a'));
  var sections = links
    .map(function (link) { return document.querySelector(link.getAttribute('href')); })
    .filter(Boolean);

  function onScroll() {
    if (bar) bar.classList.toggle('is-scrolled', window.scrollY > 8);
    var offset = (bar ? bar.offsetHeight : 0) + window.innerHeight * 0.3;
    var current = null;
    sections.forEach(function (section) {
      if (section.getBoundingClientRect().top - offset <= 0) current = section;
    });
    // At the very bottom, the last section is the one being read.
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
      current = sections[sections.length - 1];
    }
    links.forEach(function (link) {
      var active = current && link.getAttribute('href') === '#' + current.id;
      if (active) {
        link.setAttribute('aria-current', 'true');
        // Keep the active pill visible in the swipeable phone menu.
        if (link.parentElement.parentElement.scrollWidth > link.parentElement.parentElement.clientWidth) {
          link.scrollIntoView({ block: 'nearest', inline: 'nearest' });
        }
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  var ticking = false;
  window.addEventListener('scroll', function () {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(function () { onScroll(); ticking = false; });
    }
  }, { passive: true });
  onScroll();

  // Move keyboard focus to the section a link jumps to.
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function () {
      var target = document.querySelector(link.getAttribute('href'));
      if (!target) return;
      window.setTimeout(function () {
        if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
      }, 400);
    });
  });
}());
