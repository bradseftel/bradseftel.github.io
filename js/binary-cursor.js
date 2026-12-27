// Replaces the mouse cursor with a scrolling binary readout while it is over
// the cards marked data-stagger. Only runs on devices with a fine pointer.
(function () {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  var targets = document.querySelectorAll('[data-stagger] > .card');
  if (targets.length === 0) return;

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // A long stream of random bits that the cursor scrolls through.
  var stream = '';
  for (var i = 0; i < 256; i++) stream += Math.random() < 0.5 ? '0' : '1';
  var WINDOW = 8;     // digits visible at once
  var pos = 0;

  var cursor = document.createElement('div');
  cursor.className = 'binary-cursor';
  cursor.setAttribute('aria-hidden', 'true');
  document.body.appendChild(cursor);

  var timer = null;

  function render() {
    var text = '';
    for (var k = 0; k < WINDOW; k++) {
      text += stream.charAt((pos + k) % stream.length);
    }
    cursor.textContent = text;
    pos = (pos + 1) % stream.length;
  }

  function start() {
    cursor.classList.add('is-on');
    render();
    if (!reduceMotion && !timer) timer = setInterval(render, 90);
  }

  function stop() {
    cursor.classList.remove('is-on');
    if (timer) { clearInterval(timer); timer = null; }
  }

  function follow(e) {
    cursor.style.transform = 'translate(' + (e.clientX + 16) + 'px,' + (e.clientY + 16) + 'px)';
  }

  targets.forEach(function (card) {
    card.addEventListener('mouseenter', start);
    card.addEventListener('mouseleave', stop);
    card.addEventListener('mousemove', follow);
  });
})();
