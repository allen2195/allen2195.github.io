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

// 10) Project 5 (fun): Warsaw Christmas snow card, added 19 Dec 2026.
(function () {
  var grid = document.querySelector('#projects .cards');
  if (!grid || grid.querySelector('[data-project="warsaw-christmas-snow"]')) return;
  var card = document.createElement('article');
  card.className = 'card cat-analytics';
  card.setAttribute('data-category', 'fun');
  card.setAttribute('data-project', 'warsaw-christmas-snow');
  card.setAttribute('data-src', 'Open-Meteo ERA5');
  card.innerHTML =
    '<p class="card-label">Project 5 - Fun</p>' +
    '<h3>How Often Is Christmas White in Warsaw?</h3>' +
    '<p class="card-meta">Open-Meteo ERA5, 24 to 26 December 1980 to 2025</p>' +
    '<p>Fun project. A coin flip, roughly: snow fell on at least one of ' +
    '24 to 26 December in 22 of 46 Christmases (48%). The mean ' +
    'temperature was -0.04 \u00B0C and 64% of nights were below ' +
    'freezing. The warmest Christmas was 2015 at 7.0 \u00B0C and the ' +
    'coldest was 2002 at -13.7 \u00B0C.</p>' +
    '<p><strong>Finding:</strong> a white Christmas in Warsaw is close ' +
    'to a coin flip, because the average Christmas sits almost exactly ' +
    'at freezing point.</p>' +
    '<div class="tag-row"><span>Python</span><span>Open-Meteo ERA5</span>' +
    '<span>Fun</span></div>' +
    '<p><a href="https://github.com/allen2195/warsaw-christmas-snow" ' +
    'target="_blank" rel="noopener">View on GitHub</a></p>';
  grid.insertBefore(card, grid.firstChild);

  var firstBtn = document.querySelector('.filter-btn');
  if (firstBtn && firstBtn.parentNode &&
      !document.querySelector('.filter-btn[data-filter="fun"]')) {
    var funBtn = document.createElement('button');
    funBtn.className = 'filter-btn';
    funBtn.setAttribute('data-filter', 'fun');
    funBtn.textContent = 'Fun';
    firstBtn.parentNode.appendChild(funBtn);
  }

  document.querySelectorAll('.filter-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var filter = btn.getAttribute('data-filter');
      document.querySelectorAll('.filter-btn').forEach(function (b) {
        b.classList.toggle('active', b === btn);
      });
      document.querySelectorAll('.card').forEach(function (c) {
        var show = filter === 'all' ||
          c.getAttribute('data-category') === filter;
        c.classList.toggle('hide', !show);
      });
    });
  });
})();


// 11) Project 6: Poland AI gap card, added 21 Dec 2026.
(function () {
  var grid = document.querySelector('#projects .cards');
  if (!grid || grid.querySelector('[data-project="poland-ai-gap"]')) return;
  var card = document.createElement('article');
  card.className = 'card cat-analytics';
  card.setAttribute('data-category', 'analytics');
  card.setAttribute('data-project', 'poland-ai-gap');
  card.setAttribute('data-src', 'Eurostat');
  card.innerHTML =
    '<p class="card-label">Project 6 - Analytics</p>' +
    "<h3>Poland's AI Gap Is Mostly a Small Firm Gap</h3>" +
    '<p class="card-meta">Eurostat 2026, AI use by firm size, Poland vs EU27</p>' +
    '<p>If small firms in Poland (10 to 49 employees) used AI at the ' +
    'EU rate for small firms, Poland would rise from 17.5% to about ' +
    '30.2%, near the EU27 average of 32.5%.</p>' +
    '<p><strong>Finding:</strong> large firms in Poland are closer to ' +
    'the EU average (62.6% vs 70.8%), so the gap is mostly a small ' +
    'firm gap: 13.3% vs 28.8% for small firms.</p>' +
    '<div class="tag-row"><span>Python</span><span>Eurostat</span></div>' +
    '<p><a href="https://github.com/allen2195/poland-ai-gap" ' +
    'target="_blank" rel="noopener">View on GitHub</a></p>';
  grid.insertBefore(card, grid.firstChild);
})();


// 12) Project 7: Poland online shopping problems card, added 23 Dec 2026.
(function () {
  var grid = document.querySelector('#projects .cards');
  if (!grid || grid.querySelector('[data-project="poland-online-shopping-problems"]')) return;
  var card = document.createElement('article');
  card.className = 'card cat-analytics';
  card.setAttribute('data-category', 'analytics');
  card.setAttribute('data-project', 'poland-online-shopping-problems');
  card.setAttribute('data-src', 'Eurostat');
  card.innerHTML =
    '<p class="card-label">Project 7 - Analytics</p>' +
    "<h3>Poland's Online Shopping Works Better Than the EU Average</h3>" +
    '<p class="card-meta">Eurostat 2025, online shopping problems, Poland vs EU27</p>' +
    '<p>In 2025, 20.6% of online shoppers in Poland reported a problem, ' +
    'compared with 35.4% in the EU27.</p>' +
    '<p><strong>Finding:</strong> late delivery is still the problem. It was ' +
    'reported by 11.0% of online shoppers in Poland, equal to 53.2% of ' +
    'those who reported any problem. The figures count people, not orders, ' +
    'so they do not show how many orders went wrong.</p>' +
    '<div class="tag-row"><span>Python</span><span>Eurostat</span></div>' +
    '<p><a href="https://github.com/allen2195/poland-online-shopping-problems" ' +
    'target="_blank" rel="noopener">View on GitHub</a></p>';
  grid.insertBefore(card, grid.firstChild);
})();
// 13) Project 8: Rwanda wallet card, added 27 Dec 2026.
(function () {
  var grid = document.querySelector('#projects .cards');
  if (!grid || grid.querySelector('[data-project="rwanda-wallet-is-the-bank"]')) return;
  var card = document.createElement('article');
  card.className = 'card cat-analytics';
  card.setAttribute('data-category', 'analytics');
  card.setAttribute('data-project', 'rwanda-wallet-is-the-bank');
  card.setAttribute('data-src', 'FinScope');
  card.innerHTML =
    '<p class="card-label">Project 8 - Analytics</p>' +
    '<h3>In Rwanda, the Wallet Is the Bank</h3>' +
    '<p class="card-meta">FinScope 2024, mobile money and banking in Rwanda</p>' +
    '<p>Mobile wallets rose from 60% to 77% of adults, while only 22% were banked in 2024.</p>' +
    '<p><strong>Finding:</strong> daily wallet use rose from 4% to 19%, so the wallet now works as the main account for many people.</p>' +
    '<div class="tag-row"><span>Python</span><span>FinScope</span></div>' +
    '<p><a href="https://github.com/allen2195/rwanda-wallet-is-the-bank" ' +
    'target="_blank" rel="noopener">View on GitHub</a></p>';
  grid.insertBefore(card, grid.firstChild);
})();

// 14) Project 9: Poland eating out prices card, added 29 Dec 2026.
(function () {
  var grid = document.querySelector('#projects .cards');
  if (!grid || grid.querySelector('[data-project="poland-eating-out-prices"]')) return;
  var card = document.createElement('article');
  card.className = 'card cat-analytics';
  card.setAttribute('data-category', 'analytics');
  card.setAttribute('data-project', 'poland-eating-out-prices');
  card.setAttribute('data-src', 'Eurostat');
  card.innerHTML =
    '<p class="card-label">Project 9 - Analytics</p>' +
    '<h3>Eating out in Poland got 71% pricier. Groceries did not keep up</h3>' +
    '<p class="card-meta">Eurostat HICP, Jan 2020 to Dec 2025, Poland vs EU27</p>' +
    '<p>Eating out in Poland rose 71% (70.8%) against 47% (47.0%) for groceries.</p>' +
    '<p><strong>Finding:</strong> in the EU27 the pattern flipped, with food up 36.4% and catering up 32.6%. Catering means restaurants, cafes and canteens, not delivery fees.</p>' +
    '<div class="tag-row"><span>Python</span><span>Eurostat</span><span>HICP</span></div>' +
    '<p><a href="https://github.com/allen2195/poland-eating-out-prices" ' +
    'target="_blank" rel="noopener">View on GitHub</a></p>';
  grid.insertBefore(card, grid.firstChild);
})();
// 15) Rebind project filters after inserted cards so all cards filter.
(function () {
  var buttons = document.querySelectorAll('.filter-btn');
  var cards = document.querySelectorAll('#projects .card');
  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var filter = btn.getAttribute('data-filter');
      cards.forEach(function (card) {
        var category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) card.classList.remove('hide');
        else card.classList.add('hide');
      });
    });
  });
})();
