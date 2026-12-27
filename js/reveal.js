// Scroll reveals.
// 1. Page sections slide, zoom or fade in from different sides as they scroll into view.
// 2. Containers marked data-stagger fade their children in one after another.
// Without IntersectionObserver support, everything simply stays visible.
(function () {
  if (!('IntersectionObserver' in window)) return;

  var sectionSelector = 'main section, body > section, #services, #pricing, #how, #contact';
  var sections = [];
  document.querySelectorAll(sectionSelector).forEach(function (el) {
    if (sections.indexOf(el) === -1) sections.push(el);
  });

  var staggerGroups = Array.prototype.slice.call(document.querySelectorAll('[data-stagger]'));

  if (sections.length === 0 && staggerGroups.length === 0) return;

  document.documentElement.classList.add('js');

  var directions = ['up', 'zoom', 'right', 'down', 'left'];
  sections.forEach(function (el, i) {
    el.setAttribute('data-reveal', directions[i % directions.length]);
  });

  var STAGGER_STEP = 0.2; // seconds between each card
  staggerGroups.forEach(function (group) {
    Array.prototype.forEach.call(group.children, function (child, i) {
      child.classList.add('stagger-item');
      child.style.transitionDelay = (i * STAGGER_STEP) + 's';
    });
  });

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12 });

  sections.forEach(function (el) { observer.observe(el); });
  staggerGroups.forEach(function (el) { observer.observe(el); });
})();
