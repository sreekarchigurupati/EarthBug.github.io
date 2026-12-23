/* Blog category filter + article table-of-contents scroll-spy + copy link. */
(function () {
  'use strict';

  // 1. Category filter on /archive/
  var chips = document.querySelectorAll('.blog-filters .filter-chip');
  var items = document.querySelectorAll('.blog-list .blog-item');
  if (chips.length && items.length) {
    var empty = document.querySelector('.blog-empty');

    function apply(filter) {
      var shown = 0;
      items.forEach(function (li) {
        var cats = (li.dataset.categories || '').split(/\s+/);
        var match = filter === 'all' || cats.indexOf(filter) !== -1;
        li.hidden = !match;
        if (match) shown++;
      });
      if (empty) empty.hidden = shown !== 0;
    }

    chips.forEach(function (btn) {
      btn.addEventListener('click', function () {
        chips.forEach(function (b) {
          var active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
        apply(btn.dataset.filter);
      });
    });
  }

  // 2. Article Table of Contents (auto-built from <h2> headings in .post-body)
  var tocNav = document.getElementById('post-toc');
  var tocList = document.getElementById('post-toc-list');
  var body = document.querySelector('.post-body');
  if (tocNav && tocList && body) {
    var headings = Array.prototype.slice.call(body.querySelectorAll('h2'));
    if (headings.length >= 2) {
      var links = headings.map(function (h, idx) {
        if (!h.id) {
          h.id = h.textContent.toLowerCase().trim()
            .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || ('section-' + idx);
        }
        var li = document.createElement('li');
        var a = document.createElement('a');
        a.href = '#' + h.id;
        a.textContent = h.textContent;
        li.appendChild(a);
        tocList.appendChild(li);
        return { el: h, link: a };
      });
      tocNav.hidden = false;

      if ('IntersectionObserver' in window) {
        var activeId = links[0].el.id;
        function highlight(id) {
          activeId = id;
          links.forEach(function (item) {
            item.link.classList.toggle('is-active', item.el.id === activeId);
          });
        }
        highlight(activeId);

        var io = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) highlight(entry.target.id);
          });
        }, { rootMargin: '-96px 0px -65% 0px', threshold: 0 });
        headings.forEach(function (h) { io.observe(h); });
      }
    }
  }

  // 3. Copy current article URL button
  var copyUrlBtns = document.querySelectorAll('[data-copy-url]');
  copyUrlBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (!navigator.clipboard) return;
      var original = btn.textContent;
      navigator.clipboard.writeText(window.location.href).then(function () {
        btn.textContent = 'Copied';
        btn.classList.add('is-copied');
        window.setTimeout(function () {
          btn.textContent = original;
          btn.classList.remove('is-copied');
        }, 1800);
      }).catch(function () {});
    });
  });
})();
