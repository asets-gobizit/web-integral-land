// Moving parts of the Land Group page. Everything stays readable without JavaScript.
(function () {
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)');

  // Hero: three pictures that change by themselves, with buttons to pick or pause.
  var slides = document.querySelectorAll('.hero .slide');
  var picks = document.querySelectorAll('[data-slide]');
  var play = document.querySelector('[data-play]');
  if (slides.length && play) {
    var current = 0;
    var playing = !calm.matches;
    var timer;

    var show = function (i) {
      current = i;
      slides.forEach(function (s, n) { s.classList.toggle('on', n === i); });
      picks.forEach(function (p, n) { p.setAttribute('aria-pressed', n === i); });
    };
    var run = function () {
      clearInterval(timer);
      play.textContent = playing ? 'Pause' : 'Play';
      if (playing) timer = setInterval(function () { show((current + 1) % slides.length); }, 5500);
    };

    picks.forEach(function (p, n) {
      p.addEventListener('click', function () { playing = false; show(n); run(); });
    });
    play.addEventListener('click', function () { playing = !playing; run(); });
    calm.addEventListener('change', function () { if (calm.matches) { playing = false; run(); } });
    run();
  }

  // "Which one are you?": one panel per type of client.
  var tabs = document.querySelectorAll('[data-who]');
  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute('aria-pressed', on);
        document.getElementById(t.dataset.who).hidden = !on;
      });
    });
  });

  // Numbers count up the first time they come into view.
  var box = document.querySelector('.numbers');
  if (box && !calm.matches && 'IntersectionObserver' in window) {
    var watcher = new IntersectionObserver(function (entries) {
      if (!entries[0].isIntersecting) return;
      watcher.disconnect();
      var items = Array.from(box.querySelectorAll('strong'), function (el) {
        return { el: el, to: Number(el.textContent) };
      });
      var start = performance.now();
      var step = function (now) {
        var p = Math.min(1, (now - start) / 1600);
        var eased = 1 - Math.pow(1 - p, 3);
        items.forEach(function (i) { i.el.textContent = Math.round(i.to * eased); });
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }, { threshold: 0.4 });
    watcher.observe(box);
  }
})();
