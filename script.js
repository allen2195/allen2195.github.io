// Allen Mukundwa — portfolio interactions
// 1) Light / dark theme toggle (remembered in localStorage)
(function () {
  var root = document.documentElement;
  var toggle = document.getElementById('themeToggle');
  var saved = null;
  try { saved = localStorage.getItem('theme'); } catch (e) {}
  if (saved) root.setAttribute('data-theme', saved);
  function label() {
    toggle.textContent = root.getAttribute('data-theme') === 'dark' ? '☀️ Light' : '🌙 Dark';
  }
  label();
  toggle.addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) {}
    label();
  });
})();

// 2) Interactive Q&A — click a prompt to reveal its answer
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

// 5) Footer year
document.getElementById('year').textContent = new Date().getFullYear();
