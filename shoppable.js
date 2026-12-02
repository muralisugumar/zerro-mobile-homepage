(() => {
  const carousel = document.querySelector('[data-shoppable-carousel]');
  if (!carousel) return;

  const track = carousel.querySelector('[data-shoppable-track]');
  const slides = [...track.querySelectorAll('[data-shoppable-slide]')];
  const pagination = document.querySelector('[data-shoppable-pagination]');
  const previous = carousel.querySelector('[data-shoppable-direction="previous"]');
  const next = carousel.querySelector('[data-shoppable-direction="next"]');
  let activeIndex = 0;

  const dots = slides.map((slide, index) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'shoppable-dot';
    dot.setAttribute('aria-label', `Show video ${index + 1}: ${slide.querySelector('h3').textContent}`);
    dot.addEventListener('click', () => slide.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'start' }));
    pagination.append(dot);
    return dot;
  });

  function update() {
    const step = slides[0].getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap || 0);
    activeIndex = Math.min(slides.length - 1, Math.max(0, Math.round(track.scrollLeft / (step || 1))));
    dots.forEach((dot, index) => {
      dot.classList.toggle('is-active', index === activeIndex);
      dot.setAttribute('aria-current', index === activeIndex ? 'true' : 'false');
    });
    previous.disabled = activeIndex === 0;
    next.disabled = activeIndex === slides.length - 1;
  }

  previous.addEventListener('click', () => slides[Math.max(0, activeIndex - 1)].scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'start' }));
  next.addEventListener('click', () => slides[Math.min(slides.length - 1, activeIndex + 1)].scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'start' }));
  track.addEventListener('scroll', () => requestAnimationFrame(update), { passive: true });
  window.addEventListener('resize', update);
  update();
})();
