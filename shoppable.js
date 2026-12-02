(() => {
  const dialog = document.createElement('dialog');
  dialog.className = 'shoppable-video-dialog';
  dialog.setAttribute('aria-labelledby', 'shoppable-dialog-title');
  dialog.innerHTML = `
    <div class="video-dialog-head"><strong>Shoppable video preview</strong><button class="video-dialog-close" type="button" aria-label="Close video preview">×</button></div>
    <div class="video-dialog-poster"><img data-dialog-poster alt=""><span class="video-demo-stamp">DEMO PREVIEW · NO VIDEO FILE</span></div>
    <div class="video-dialog-copy"><p class="video-eyebrow">Product story</p><h2 id="shoppable-dialog-title"></h2><p data-dialog-copy></p><div class="video-dialog-product"><strong data-dialog-price></strong><a data-dialog-product-link href="#">Shop product <span aria-hidden="true">→</span></a></div></div>`;
  document.body.append(dialog);

  const poster = dialog.querySelector('[data-dialog-poster]');
  const title = dialog.querySelector('#shoppable-dialog-title');
  const copy = dialog.querySelector('[data-dialog-copy]');
  const price = dialog.querySelector('[data-dialog-price]');
  const productLink = dialog.querySelector('[data-dialog-product-link]');
  const closeButton = dialog.querySelector('.video-dialog-close');
  let previousFocus;

  document.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-shoppable-video]');
    if (!trigger) return;
    previousFocus = trigger;
    poster.src = trigger.dataset.poster;
    poster.alt = `Demo video poster for ${trigger.dataset.videoTitle}`;
    title.textContent = trigger.dataset.videoTitle;
    copy.textContent = trigger.dataset.videoCopy;
    price.textContent = trigger.dataset.productPrice;
    productLink.href = trigger.dataset.productUrl;
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
    closeButton.focus();
  });

  closeButton.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => previousFocus?.focus());
})();
