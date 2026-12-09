// Allen Mukundwa, portfolio interactions
// 1) Light and dark theme toggle, remembered in localStorage
(function () {
  var root = document.documentElement;
  var toggle = document.getElementById('themeToggle');
  var saved = null;
  try { saved = localStorage.getItem('theme'); } catch (e) {}
  if (saved) root.setAttribute('data-theme', saved);
  function label() {
    toggle.textContent = root.getAttribute('data-theme') === 'dark' ? 'Light' : 'Dark';
  }
  label();
  toggle.addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) {}
    label();
  });
})();

// 2) Interactive Q and A: click a prompt to reveal its answer
(function () {
  var buttons = document.querySelectorAll('.qa-btn');
  var answers = document.querySelectorAll('.qa-answer');
  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      buttons.forEach(function (b) { b.classList.remove('active'); });
      answers.forEach(function (a) { a.classList.remove('active'); });
      btn.classList.add('active');
      var target = document.getElementById(btn.getAttribute('data-answer'));
      if (target) target.classList.add('active');
    });
  });
})();

// 3) Expandable job cards
(function () {
  document.querySelectorAll('.job-card').forEach(function (card) {
    var header = card.querySelector('.job-header');
    var body = card.querySelector('.job-body');
    var chev = card.querySelector('.chev');
    header.addEventListener('click', function () {
      var open = body.classList.toggle('open');
      header.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (chev) chev.textContent = open ? '▾' : '▸';
    });
  });
})();

// 4) Project filtering
(function () {
  var buttons = document.querySelectorAll('.filter-btn');
  var cards = document.querySelectorAll('.card[data-category]');
  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      buttons.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      var filter = btn.getAttribute('data-filter');
      cards.forEach(function (card) {
        var show = filter === 'all' || card.getAttribute('data-category') === filter;
        card.classList.toggle('hide', !show);
      });
    });
  });
})();

// 5) Reveal sections as they scroll into view
(function () {
  var items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('visible'); });
    return;
  }
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  items.forEach(function (el) { observer.observe(el); });
})();

// 6) Count up the hero numbers once they are visible
(function () {
  var numbers = document.querySelectorAll('.metric strong[data-count]');
  function animate(el) {
    var target = parseInt(el.getAttribute('data-count'), 10);
    var suffix = el.getAttribute('data-suffix') || '';
    var start = null;
    function step(ts) {
      if (!start) start = ts;
      var progress = Math.min((ts - start) / 900, 1);
      el.textContent = Math.round(target * progress) + suffix;
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  if (!('IntersectionObserver' in window)) return;
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) { animate(entry.target); observer.unobserve(entry.target); }
    });
  }, { threshold: 0.4 });
  numbers.forEach(function (el) { observer.observe(el); });
})();

// 7) Highlight the nav link for the section in view
(function () {
  var links = document.querySelectorAll('.nav-links a[href^="#"]');
  var map = {};
  links.forEach(function (link) { map[link.getAttribute('href').slice(1)] = link; });
  if (!('IntersectionObserver' in window)) return;
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting && map[entry.target.id]) {
        links.forEach(function (l) { l.classList.remove('active'); });
        map[entry.target.id].classList.add('active');
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });
  ['about', 'experience', 'projects', 'skills', 'education', 'contact'].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) observer.observe(el);
  });
})();

// 8) Footer year
document.getElementById('year').textContent = new Date().getFullYear();
