(function () {
  // Clicking a layer of the stack diagram filters the experience list to that layer.
  var layers = Array.from(document.querySelectorAll('.layer'));
  var chips = Array.from(document.querySelectorAll('.layer-chip'));
  var items = Array.from(document.querySelectorAll('.work li'));
  var status = document.querySelector('.filter-text');
  var clear = document.querySelector('.filter-clear');
  var section = document.getElementById('experience');
  var names = { apps: 'Apps', platform: 'Platform', native: 'Native', hardware: 'Hardware' };
  var active = null;

  layers.forEach(function (layer) {
    var key = layer.dataset.layer;
    var n = items.filter(function (item) { return item.dataset.layer === key; }).length;
    var count = layer.querySelector('.layer-count');
    if (count) count.textContent = n + (n === 1 ? ' item' : ' items');
  });

  function apply(key, scroll) {
    active = key;
    document.body.dataset.filter = key || '';
    layers.concat(chips).forEach(function (button) {
      button.setAttribute('aria-pressed', String(button.dataset.layer === key));
    });
    var shown = 0;
    items.forEach(function (item) {
      var match = !key || item.dataset.layer === key;
      item.classList.toggle('is-dim', !match);
      if (match) shown += 1;
    });
    if (key) {
      status.textContent = 'Showing ' + shown + ' items from the ' + names[key] + ' layer.';
      clear.hidden = false;
    } else {
      status.textContent = 'Showing all work.';
      clear.hidden = true;
    }
    if (scroll && section) {
      var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      section.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    }
  }

  layers.forEach(function (layer) {
    layer.addEventListener('click', function () {
      var key = layer.dataset.layer;
      apply(active === key ? null : key, active !== key);
    });
  });
  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      var key = chip.dataset.layer;
      apply(active === key ? null : key, false);
    });
  });
  clear.addEventListener('click', function () { apply(null, false); });

  // Light up the matching 3D slab while a layer is focused, hovered, or selected.
  var stage = document.querySelector('.stage');
  var slabs = Array.from(document.querySelectorAll('.slab'));
  function spotlight(key) {
    var k = key || active;
    if (!stage) return;
    if (k) stage.dataset.focus = k; else delete stage.dataset.focus;
    slabs.forEach(function (slab) { slab.classList.toggle('is-focus', slab.dataset.slab === k); });
  }
  layers.forEach(function (layer, index) {
    ['mouseenter', 'focus'].forEach(function (type) {
      layer.addEventListener(type, function () { spotlight(layer.dataset.layer); });
    });
    ['mouseleave', 'blur'].forEach(function (type) {
      layer.addEventListener(type, function () { spotlight(null); });
    });
    // TV-remote style: up and down arrows move between layers.
    layer.addEventListener('keydown', function (event) {
      var next = null;
      if (event.key === 'ArrowDown') next = layers[Math.min(index + 1, layers.length - 1)];
      if (event.key === 'ArrowUp') next = layers[Math.max(index - 1, 0)];
      if (next) { event.preventDefault(); next.focus(); }
    });
    layer.addEventListener('click', function () { spotlight(null); });
  });
}());
