/* Native <dialog closedby="any"> lightbox for the photo gallery, with Safari
   light-dismiss fallback and keyboard arrow navigation. */
(function () {
  'use strict';

  var gallery = document.querySelector('.image-gallery');
  if (!gallery) return;

  var links = Array.prototype.slice.call(gallery.querySelectorAll('.gallery-item a'));
  if (!links.length) return;

  var dialog = document.createElement('dialog');
  dialog.className = 'lightbox-dialog';
  dialog.setAttribute('closedby', 'any');
  dialog.setAttribute('aria-label', 'Photo viewer');
  dialog.innerHTML =
    '<div class="lightbox-shell">' +
      '<div class="lightbox-bar">' +
        '<div class="lightbox-meta">' +
          '<span class="lightbox-title" id="lightbox-title"></span>' +
          '<time class="lightbox-date" id="lightbox-date"></time>' +
        '</div>' +
        '<div class="lightbox-actions">' +
          '<button type="button" class="lightbox-btn" data-lb="prev" aria-label="Previous photo">←</button>' +
          '<button type="button" class="lightbox-btn" data-lb="next" aria-label="Next photo">→</button>' +
          '<button type="button" class="lightbox-btn lightbox-close" data-lb="close" aria-label="Close photo viewer">Close</button>' +
        '</div>' +
      '</div>' +
      '<figure class="lightbox-figure">' +
        '<img class="lightbox-img" id="lightbox-img" alt="">' +
      '</figure>' +
    '</div>';
  document.body.appendChild(dialog);

  var imgEl = dialog.querySelector('#lightbox-img');
  var titleEl = dialog.querySelector('#lightbox-title');
  var dateEl = dialog.querySelector('#lightbox-date');
  var currentIndex = 0;

  function showIndex(idx) {
    currentIndex = (idx + links.length) % links.length;
    var link = links[currentIndex];
    var thumb = link.querySelector('img');
    var title = link.querySelector('.gallery-title');
    var date = link.querySelector('.gallery-date');

    imgEl.src = link.getAttribute('href');
    imgEl.alt = thumb ? thumb.alt : '';
    titleEl.textContent = title ? title.textContent : link.getAttribute('title') || '';
    if (date) {
      dateEl.textContent = date.textContent;
      dateEl.hidden = false;
    } else {
      dateEl.textContent = '';
      dateEl.hidden = true;
    }
  }

  links.forEach(function (link, i) {
    link.addEventListener('click', function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      showIndex(i);
      if (typeof dialog.showModal === 'function') dialog.showModal();
      else dialog.setAttribute('open', '');
    });
  });

  dialog.addEventListener('click', function (e) {
    var action = e.target && e.target.getAttribute && e.target.getAttribute('data-lb');
    if (action === 'close') { dialog.close(); return; }
    if (action === 'prev') { showIndex(currentIndex - 1); return; }
    if (action === 'next') { showIndex(currentIndex + 1); return; }

    // Mandatory fallback for browsers without <dialog closedby="any"> support (e.g. Safari)
    if (!('closedBy' in HTMLDialogElement.prototype) && e.target === dialog) {
      var rect = dialog.getBoundingClientRect();
      var inside =
        rect.top <= e.clientY && e.clientY <= rect.top + rect.height &&
        rect.left <= e.clientX && e.clientX <= rect.left + rect.width;
      if (!inside) dialog.close();
    }
  });

  dialog.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') { e.preventDefault(); showIndex(currentIndex - 1); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); showIndex(currentIndex + 1); }
  });
})();
