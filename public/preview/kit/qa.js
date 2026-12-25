// Page checks. Does nothing unless the URL has ?qa=1.
// Result goes in document.title: "QA:PASS H=1234" or "QA:FAIL reason; reason H=1234".
(function () {
  if (new URLSearchParams(location.search).get('qa') !== '1') return;

  // A preview's own subpages (/preview/<slug>/<page>) only need a hero; the front page needs all five.
  var isSubpage = location.pathname.split('/').filter(Boolean).length > 2;
  var SECTIONS = isSubpage ? ['hero'] : ['hero', 'hours', 'menu', 'find', 'contact'];
  var MIN_FONT = 12;
  var IMAGE_TIMEOUT = 10000;

  // Lazy images never load off screen, so load them all before judging them.
  function settle(img) {
    img.loading = 'eager';
    if (img.complete) return Promise.resolve();
    return new Promise(function (done) {
      img.addEventListener('load', done);
      img.addEventListener('error', done);
      setTimeout(done, IMAGE_TIMEOUT);
    });
  }

  function isVisible(el) {
    if (!el.getClientRects().length) return false;
    var s = getComputedStyle(el);
    return s.visibility === 'visible' && s.opacity !== '0';
  }

  function check(pageTitle) {
    var fails = [];
    var root = document.documentElement;

    var overflow = Math.max(root.scrollWidth, document.body.scrollWidth) - root.clientWidth;
    if (overflow > 0) fails.push('horizontal scroll (' + overflow + 'px)');

    var broken = Array.from(document.images).filter(function (i) {
      return !i.complete || !i.naturalWidth;
    });
    if (broken.length) {
      fails.push('broken images: ' + broken.map(function (i) {
        return i.getAttribute('src') || '(no src)';
      }).join(', '));
    }

    var robots = document.querySelector('meta[name="robots" i]');
    if (!robots || !/noindex/i.test(robots.content)) fails.push('missing noindex');

    // Source text, not innerText: CSS uppercase would turn the Spanish word "todo" into "TODO".
    var text = pageTitle;
    var small = [];
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      var value = walker.currentNode.nodeValue.trim();
      var el = walker.currentNode.parentElement;
      if (/^(SCRIPT|STYLE|NOSCRIPT|TEMPLATE)$/.test(el.tagName)) continue;
      text += walker.currentNode.nodeValue;
      if (el.matches('p,h1,h2,h3,h4,h5,h6,li,div,section,td,th,dt,dd,button,a')) text += ' ';
      if (value && isVisible(el) && parseFloat(getComputedStyle(el).fontSize) < MIN_FONT) {
        small.push(value.slice(0, 20));
      }
    }
    text = text.replace(/\s+/g, ' ');

    var placeholder = text.match(/\blorem\b/i) || text.match(/\bTODO\b/) || text.match(/\[[^\]]+\]/);
    if (placeholder) fails.push('placeholder text: ' + placeholder[0]);

    var booking = text.match(/\b(book a table|reserve|reservar|bookings?)\b/i);
    if (booking) fails.push('booking wording: ' + booking[0]);

    if (small.length) fails.push('text under ' + MIN_FONT + 'px: ' + small.slice(0, 3).join(', '));

    var missing = SECTIONS.filter(function (name) {
      return !document.querySelector('[data-z="' + name + '"]');
    });
    if (missing.length) fails.push('missing sections: ' + missing.join(', '));

    document.title =
      (fails.length ? 'QA:FAIL ' + fails.join('; ') : 'QA:PASS') +
      ' H=' + Math.max(root.scrollHeight, document.body.scrollHeight);
  }

  function run() {
    var pageTitle = document.title + ' ';
    Promise.all(Array.from(document.images).map(settle)).then(function () { check(pageTitle); });
  }

  if (document.readyState === 'complete') run();
  else window.addEventListener('load', run);
})();
