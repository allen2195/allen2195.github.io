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

// Project 4: Bike Share Demand card
(function () {
  var grid = document.querySelector('#projects .cards');
  if (!grid || document.getElementById('bike-share-demand-card')) return;
  var card = document.createElement('article');
  card.className = 'card cat-analytics';
  card.dataset.category = 'analytics';
  card.id = 'bike-share-demand-card';
  card.innerHTML =
    '<p class="card-label">Project 4 - Analytics</p>' +
    '<h3>Bike Share Demand: When Should an Operator Add Bikes?</h3>' +
    '<p class="card-meta">UCI Capital Bikeshare, Washington, DC, 2011 to 2012 - 731 days, 17,379 hours</p>' +
    '<p>Clear days averaged 4,877 rentals. Light rain or snow averaged 1,803, about 63% below clear. Working days peaked at 08:00 and 17:00, and four hours held 38.7% of rentals. Non-working days peaked late morning, with 41.1% from 11:00 to 15:00.</p>' +
    '<p><strong>Recommendation:</strong> Use two rebalancing plans, check the forecast before staffing vans, and plan near one third of clear day demand on rain days. Old DC data, not Warsaw today, so test locally before spending money.</p>' +
    '<div class="tag-row"><span>Python</span><span>Data Analysis</span><span>Operations</span></div>' +
    '<p><a href="https://github.com/allen2195/bike-share-demand" target="_blank" rel="noopener">View on GitHub</a></p>';
  grid.insertBefore(card, grid.firstChild);
})();
