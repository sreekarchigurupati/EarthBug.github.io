/* Gwern.net-inspired footnotes:
   - Wide desktop (>= 1240px): Tufte/Gwern margin sidenotes aligned beside each
     inline reference with automatic collision avoidance + bidirectional highlight.
   - Narrower / mobile viewports (or when a sidenote is pushed out of view):
     interactive floating footnote popovers with hover grace delay, Pin/Unpin,
     jump-to-endnote link, Escape & click-outside dismiss.
   Works automatically with standard Kramdown/Markdown footnotes ([^1] / [^1]: ...). */
(function () {
  'use strict';

  var SIDENOTE_MIN_WIDTH = 1240;
  var SIDENOTE_GAP = 16;
  var HOVER_SHOW_DELAY = 160;
  var HOVER_HIDE_DELAY = 260;

  var footnotesWrap = document.querySelector('.footnotes');
  if (!footnotesWrap) return;

  var refLinks = Array.prototype.slice.call(
    document.querySelectorAll('a.footnote[href^="#fn:"], a.footnote[href^="#fn-"]')
  );
  if (!refLinks.length) return;

  var postLayout = document.querySelector('.post-layout');
  var postBody = document.querySelector('.post-body');
  var sidenotesCol = document.getElementById('post-sidenotes');
  var hasSidenoteRail = !!(postLayout && postBody && sidenotesCol);

  if (hasSidenoteRail) {
    postLayout.classList.add('has-footnotes');
  }

  var supportsPopover = Object.hasOwn
    ? Object.hasOwn(HTMLElement.prototype, 'popover')
    : ('popover' in HTMLElement.prototype);

  // Extract clean HTML from a Kramdown <li id="fn:..."> without its back-link
  function extractFootnoteHTML(fnLi) {
    var clone = fnLi.cloneNode(true);
    var backlinks = clone.querySelectorAll('a.reversefootnote, a[role="doc-backlink"]');
    backlinks.forEach(function (a) { a.remove(); });
    return clone.innerHTML.trim();
  }

  function getTargetId(href) {
    try { return decodeURIComponent(href.slice(1)); }
    catch (e) { return href.slice(1); }
  }

  var items = [];
  var popupLayer = document.createElement('div');
  popupLayer.className = 'fn-popup-layer';
  document.body.appendChild(popupLayer);

  refLinks.forEach(function (refLink, index) {
    var href = refLink.getAttribute('href');
    if (!href) return;
    var targetId = getTargetId(href);
    var fnLi = document.getElementById(targetId);
    if (!fnLi) return;

    var num = refLink.textContent.trim() || String(index + 1);
    var html = extractFootnoteHTML(fnLi);
    var sup = refLink.closest('sup') || refLink;
    var popupId = 'fn-pop-' + (index + 1);

    // Ensure refLink has stable accessible markup
    refLink.setAttribute('aria-describedby', popupId);
    refLink.setAttribute('data-fn-index', String(index));

    // 1. Build margin sidenote (desktop)
    var sidenoteEl = null;
    if (hasSidenoteRail) {
      sidenoteEl = document.createElement('aside');
      sidenoteEl.className = 'sidenote';
      sidenoteEl.id = 'sn:' + num;
      sidenoteEl.setAttribute('data-fn-index', String(index));
      sidenoteEl.innerHTML =
        '<a class="sidenote-num" href="#' + (sup.id || '') + '" title="Jump to reference ' + num + '">' + num + '</a>' +
        '<div class="sidenote-content">' + html + '</div>';
      sidenotesCol.appendChild(sidenoteEl);
    }

    // 2. Build interactive Gwern-style floating popover card
    var popup = document.createElement('div');
    popup.className = 'fn-popup';
    popup.id = popupId;
    popup.setAttribute('role', 'tooltip');
    if (supportsPopover) {
      popup.setAttribute('popover', 'manual');
    } else {
      popup.hidden = true;
    }
    popup.innerHTML =
      '<div class="fn-popup-head">' +
        '<span class="fn-popup-title">Footnote ' + num + '</span>' +
        '<div class="fn-popup-controls">' +
          '<button type="button" class="fn-popup-btn" data-fn-pin aria-pressed="false" title="Pin footnote open">Pin</button>' +
          '<a class="fn-popup-btn" href="#' + targetId + '" data-fn-jump title="Jump to endnote">Endnote ↓</a>' +
          '<button type="button" class="fn-popup-btn fn-popup-close" data-fn-close aria-label="Close footnote">×</button>' +
        '</div>' +
      '</div>' +
      '<div class="fn-popup-body">' + html + '</div>';
    popupLayer.appendChild(popup);

    items.push({
      index: index,
      num: num,
      targetId: targetId,
      refLink: refLink,
      sup: sup,
      fnLi: fnLi,
      sidenote: sidenoteEl,
      popup: popup,
      pinned: false,
      open: false,
      showTimer: 0,
      hideTimer: 0
    });
  });

  if (!items.length) return;

  function isSidenoteMode() {
    return hasSidenoteRail && window.innerWidth >= SIDENOTE_MIN_WIDTH;
  }

  // --- Sidenote vertical alignment & collision avoidance ---
  function layoutSidenotes() {
    if (!isSidenoteMode()) return;

    var colRect = sidenotesCol.getBoundingClientRect();
    var lastBottom = 0;

    items.forEach(function (item) {
      if (!item.sidenote) return;
      var refRect = item.sup.getBoundingClientRect();
      var idealTop = Math.max(0, refRect.top - colRect.top - 4);
      var top = Math.max(idealTop, lastBottom);
      item.sidenote.style.top = top + 'px';
      lastBottom = top + item.sidenote.offsetHeight + SIDENOTE_GAP;
    });

    sidenotesCol.style.minHeight = lastBottom + 'px';
  }

  function isSidenoteInView(el) {
    if (!el) return false;
    var r = el.getBoundingClientRect();
    return r.top >= 60 && r.bottom <= window.innerHeight - 20;
  }

  // --- Bidirectional highlight ---
  function setHighlight(item, active) {
    item.refLink.classList.toggle('is-highlighted', active);
    if (item.sidenote) item.sidenote.classList.toggle('is-highlighted', active);
  }

  function pulseElement(el) {
    if (!el) return;
    el.classList.remove('is-pulsed');
    void el.offsetWidth;
    el.classList.add('is-pulsed');
    window.setTimeout(function () { el.classList.remove('is-pulsed'); }, 1400);
  }

  // --- Floating popover positioning & lifecycle ---
  function positionPopup(item) {
    var pop = item.popup;
    var vw = window.innerWidth;
    var vh = window.innerHeight;

    // On narrow mobile screens, anchor as a crisp bottom sheet
    if (vw < 640) {
      pop.classList.add('fn-popup--sheet');
      pop.style.left = '';
      pop.style.top = '';
      return;
    }

    pop.classList.remove('fn-popup--sheet');
    var refRect = item.refLink.getBoundingClientRect();
    var popRect = pop.getBoundingClientRect();
    var pad = 16;
    var gap = 10;

    var left = refRect.left + refRect.width / 2 - popRect.width / 2;
    left = Math.max(pad, Math.min(vw - popRect.width - pad, left));

    var top = refRect.bottom + gap;
    if (top + popRect.height > vh - pad && refRect.top - gap - popRect.height >= pad) {
      top = refRect.top - gap - popRect.height;
    } else {
      top = Math.max(pad, Math.min(vh - popRect.height - pad, top));
    }

    pop.style.left = Math.round(left) + 'px';
    pop.style.top = Math.round(top) + 'px';
  }

  function openPopup(item) {
    clearTimeout(item.showTimer);
    clearTimeout(item.hideTimer);

    // Close other unpinned popups so the screen stays clean
    items.forEach(function (other) {
      if (other !== item && other.open && !other.pinned) closePopup(other);
    });

    if (!item.open) {
      item.open = true;
      if (supportsPopover) {
        try { item.popup.showPopover(); } catch (e) {}
      } else {
        item.popup.hidden = false;
      }
      item.popup.classList.add('is-open');
    }
    positionPopup(item);
    setHighlight(item, true);
  }

  function closePopup(item, force) {
    clearTimeout(item.showTimer);
    clearTimeout(item.hideTimer);
    if (!item.open) return;
    if (item.pinned && !force) return;

    item.open = false;
    item.pinned = false;
    var pinBtn = item.popup.querySelector('[data-fn-pin]');
    if (pinBtn) {
      pinBtn.setAttribute('aria-pressed', 'false');
      pinBtn.textContent = 'Pin';
      pinBtn.classList.remove('is-active');
    }
    item.popup.classList.remove('is-open', 'is-pinned');
    if (supportsPopover) {
      try { item.popup.hidePopover(); } catch (e) {}
    } else {
      item.popup.hidden = true;
    }
    setHighlight(item, false);
  }

  function scheduleShow(item) {
    clearTimeout(item.hideTimer);
    if (item.open) return;
    // On wide desktop, only show popup on hover if the margin sidenote is pushed out of view
    if (isSidenoteMode() && isSidenoteInView(item.sidenote)) return;
    item.showTimer = window.setTimeout(function () { openPopup(item); }, HOVER_SHOW_DELAY);
  }

  function scheduleHide(item) {
    clearTimeout(item.showTimer);
    if (item.pinned) return;
    item.hideTimer = window.setTimeout(function () { closePopup(item); }, HOVER_HIDE_DELAY);
  }

  // --- Wire events per footnote ---
  items.forEach(function (item) {
    // Inline reference interactions
    item.refLink.addEventListener('pointerenter', function (e) {
      if (e.pointerType === 'touch') return;
      setHighlight(item, true);
      scheduleShow(item);
    });
    item.refLink.addEventListener('pointerleave', function (e) {
      if (e.pointerType === 'touch') return;
      if (!item.open) setHighlight(item, false);
      scheduleHide(item);
    });
    item.refLink.addEventListener('focus', function () {
      setHighlight(item, true);
      if (!isSidenoteMode() || !isSidenoteInView(item.sidenote)) {
        openPopup(item);
      }
    });
    item.refLink.addEventListener('blur', function () {
      window.setTimeout(function () {
        if (!item.popup.contains(document.activeElement)) {
          if (!item.open) setHighlight(item, false);
          scheduleHide(item);
        }
      }, 60);
    });

    item.refLink.addEventListener('click', function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();

      if (isSidenoteMode() && item.sidenote) {
        if (!isSidenoteInView(item.sidenote)) {
          item.sidenote.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        pulseElement(item.sidenote);
        return;
      }

      if (item.open) {
        closePopup(item, true);
      } else {
        openPopup(item);
        // Pin on tap/click so mobile & keyboard users can read comfortably
        item.pinned = true;
        item.popup.classList.add('is-pinned');
        var pinBtn = item.popup.querySelector('[data-fn-pin]');
        if (pinBtn) {
          pinBtn.setAttribute('aria-pressed', 'true');
          pinBtn.textContent = 'Pinned';
          pinBtn.classList.add('is-active');
        }
      }
    });

    // Margin sidenote interactions
    if (item.sidenote) {
      item.sidenote.addEventListener('pointerenter', function () { setHighlight(item, true); });
      item.sidenote.addEventListener('pointerleave', function () { setHighlight(item, false); });

      var snNum = item.sidenote.querySelector('.sidenote-num');
      if (snNum) {
        snNum.addEventListener('click', function (e) {
          e.preventDefault();
          item.sup.scrollIntoView({ behavior: 'smooth', block: 'center' });
          pulseElement(item.refLink);
        });
      }
    }

    // Floating popup interactions
    item.popup.addEventListener('pointerenter', function () {
      clearTimeout(item.hideTimer);
      setHighlight(item, true);
    });
    item.popup.addEventListener('pointerleave', function () {
      scheduleHide(item);
    });

    var pinBtn = item.popup.querySelector('[data-fn-pin]');
    if (pinBtn) {
      pinBtn.addEventListener('click', function () {
        item.pinned = !item.pinned;
        pinBtn.setAttribute('aria-pressed', item.pinned ? 'true' : 'false');
        pinBtn.textContent = item.pinned ? 'Pinned' : 'Pin';
        pinBtn.classList.toggle('is-active', item.pinned);
        item.popup.classList.toggle('is-pinned', item.pinned);
      });
    }

    var closeBtn = item.popup.querySelector('[data-fn-close]');
    if (closeBtn) {
      closeBtn.addEventListener('click', function () { closePopup(item, true); });
    }

    var jumpBtn = item.popup.querySelector('[data-fn-jump]');
    if (jumpBtn) {
      jumpBtn.addEventListener('click', function () {
        closePopup(item, true);
        pulseElement(item.fnLi);
      });
    }
  });

  // Global Escape & click-outside dismiss
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    items.forEach(function (item) {
      if (item.open) closePopup(item, true);
    });
  });

  document.addEventListener('click', function (e) {
    items.forEach(function (item) {
      if (!item.open) return;
      if (item.popup.contains(e.target) || item.refLink.contains(e.target)) return;
      if (!item.pinned || window.innerWidth < 640) {
        closePopup(item, true);
      }
    });
  });

  // Re-layout sidenotes & reposition open popups on resize / content growth
  var layoutRaf = 0;
  function scheduleLayout() {
    if (layoutRaf) return;
    layoutRaf = window.requestAnimationFrame(function () {
      layoutRaf = 0;
      layoutSidenotes();
      items.forEach(function (item) {
        if (item.open) positionPopup(item);
      });
    });
  }

  window.addEventListener('resize', scheduleLayout, { passive: true });
  window.addEventListener('load', scheduleLayout);
  if ('ResizeObserver' in window && postBody) {
    new ResizeObserver(scheduleLayout).observe(postBody);
  }
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(scheduleLayout);
  }

  layoutSidenotes();
})();
