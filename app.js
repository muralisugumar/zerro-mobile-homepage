(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const mobileMenu = document.querySelector('#mobile-menu');

  menuButton?.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Open menu' : 'Close menu');
    mobileMenu.hidden = isOpen;
  });

  mobileMenu?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileMenu.hidden = true;
      menuButton?.setAttribute('aria-expanded', 'false');
      menuButton?.setAttribute('aria-label', 'Open menu');
    });
  });

  const heroSlides = [
    { image: 'assets/hero-everything.jpeg', alt: 'Everything you actually need: skincare, wellness, home and super foods. No junk, only quality picks.', label: 'Explore Zerro categories', link: 'https://www.zerro.online/en/allcategories' },
    { image: 'assets/hero-curated.jpeg', alt: 'Zerro curated: only the top 10% of products make it here.', label: 'Explore Zerro curated products', link: 'https://www.zerro.online/en/collection/most-loved' },
    { image: 'assets/hero-why-zerro.jpeg', alt: 'Why smart buyers switch to Zerro.', label: 'Why smart buyers switch to Zerro', link: 'https://www.zerro.online/page/why-sell-with-zerro' }
  ];
  const heroImage = document.querySelector('.hero-image');
  const heroLink = document.querySelector('.hero-link');
  const heroDots = [...document.querySelectorAll('.hero-dot')];
  const heroArrows = [...document.querySelectorAll('.hero-arrow')];
  const heroAutoplayButton = document.querySelector('.hero-autoplay');
  const hero = document.querySelector('.hero');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let activeHeroIndex = 0;
  let transitionTimer;
  let autoplayTimer;
  let touchStartX = null;
  let ignoreHeroClick = false;
  let autoplayPaused = false;

  heroSlides.slice(1).forEach(({ image }) => {
    const preload = new Image();
    preload.src = image;
  });

  const showHeroSlide = (requestedIndex) => {
    if (!heroImage || !heroLink || !heroSlides.length) return;
    const index = (requestedIndex + heroSlides.length) % heroSlides.length;
    if (index === activeHeroIndex) return;

    activeHeroIndex = index;
    const slide = heroSlides[index];
    heroImage.classList.add('is-changing');
    window.clearTimeout(transitionTimer);
    transitionTimer = window.setTimeout(() => {
      heroImage.src = slide.image;
      heroImage.alt = slide.alt;
      heroLink.href = slide.link;
      heroLink.setAttribute('aria-label', slide.label);
      heroDots.forEach((item, itemIndex) => {
        const active = itemIndex === index;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-pressed', String(active));
      });
      heroImage.classList.remove('is-changing');
    }, 120);
  };

  const stopHeroAutoplay = () => window.clearTimeout(autoplayTimer);
  const scheduleHeroAutoplay = () => {
    stopHeroAutoplay();
    if (autoplayPaused || reducedMotion.matches || document.hidden || !hero) return;
    const playToggleIsFocused = document.activeElement === heroAutoplayButton;
    if (!playToggleIsFocused && (hero.matches(':hover') || hero.contains(document.activeElement))) return;
    autoplayTimer = window.setTimeout(() => {
      showHeroSlide(activeHeroIndex + 1);
      scheduleHeroAutoplay();
    }, 3000);
  };

  heroDots.forEach((dot, index) => dot.addEventListener('click', () => {
    showHeroSlide(index);
    scheduleHeroAutoplay();
  }));
  heroArrows.forEach((arrow) => arrow.addEventListener('click', () => {
    showHeroSlide(activeHeroIndex + (arrow.dataset.heroDirection === 'previous' ? -1 : 1));
    scheduleHeroAutoplay();
  }));
  heroAutoplayButton?.addEventListener('click', () => {
    autoplayPaused = !autoplayPaused;
    heroAutoplayButton.setAttribute('aria-pressed', String(autoplayPaused));
    heroAutoplayButton.setAttribute('aria-label', autoplayPaused ? 'Play banner autoplay' : 'Pause banner autoplay');
    heroAutoplayButton.textContent = autoplayPaused ? '▶' : 'Ⅱ';
    scheduleHeroAutoplay();
  });

  hero?.addEventListener('mouseenter', stopHeroAutoplay);
  hero?.addEventListener('mouseleave', scheduleHeroAutoplay);
  hero?.addEventListener('focusin', stopHeroAutoplay);
  hero?.addEventListener('focusout', (event) => {
    if (!hero.contains(event.relatedTarget)) scheduleHeroAutoplay();
  });
  document.addEventListener('visibilitychange', scheduleHeroAutoplay);
  reducedMotion.addEventListener?.('change', scheduleHeroAutoplay);

  hero?.addEventListener('pointerdown', (event) => {
    if (event.target.closest('.hero-controls, .hero-arrow')) return;
    touchStartX = event.clientX;
    if (event.pointerType === 'touch') stopHeroAutoplay();
  });
  hero?.addEventListener('pointerup', (event) => {
    if (touchStartX === null) return;
    const distance = event.clientX - touchStartX;
    touchStartX = null;
    if (Math.abs(distance) < 48) return;
    ignoreHeroClick = true;
    showHeroSlide(activeHeroIndex + (distance < 0 ? 1 : -1));
    window.setTimeout(() => { ignoreHeroClick = false; }, 500);
    scheduleHeroAutoplay();
  });
  hero?.addEventListener('pointercancel', () => { touchStartX = null; scheduleHeroAutoplay(); });
  heroLink?.addEventListener('click', (event) => {
    if (!ignoreHeroClick) return;
    event.preventDefault();
    ignoreHeroClick = false;
  });
  scheduleHeroAutoplay();

  const productCarousels = [];
  document.querySelectorAll('.product-section').forEach((section) => {
    const grid = section.querySelector('.product-grid');
    const controls = section.querySelector('.product-carousel-controls');
    if (!grid || !controls) return;

    const pagination = controls.querySelector('.product-carousel-pagination');
    const previous = controls.querySelector('[data-carousel-direction="previous"]');
    const next = controls.querySelector('[data-carousel-direction="next"]');
    const carousel = { grid, controls, pagination, previous, next, dots: [] };
    productCarousels.push(carousel);

    const update = () => {
      const cards = [...grid.querySelectorAll('.product-card:not([hidden])')];
      const styles = window.getComputedStyle(grid);
      const gap = parseFloat(styles.columnGap || styles.gap) || 0;
      const step = cards[0] ? cards[0].getBoundingClientRect().width + gap : grid.clientWidth;
      const maxScroll = Math.max(0, grid.scrollWidth - grid.clientWidth);
      const pageCount = maxScroll > 2 && step > 0 ? Math.round(maxScroll / step) + 1 : 1;

      if (carousel.dots.length !== pageCount) {
        pagination.replaceChildren();
        carousel.dots = Array.from({ length: pageCount }, (_, index) => {
          const dot = document.createElement('button');
          dot.type = 'button';
          dot.className = 'product-carousel-dot';
          dot.setAttribute('aria-label', `Show product position ${index + 1} of ${pageCount}`);
          dot.addEventListener('click', () => {
            const target = index === pageCount - 1 ? maxScroll : Math.min(index * step, maxScroll);
            grid.scrollTo({ left: target, behavior: 'smooth' });
          });
          pagination.append(dot);
          return dot;
        });
      }

      const activeIndex = Math.min(carousel.dots.length - 1, Math.round(grid.scrollLeft / (step || 1)));
      carousel.dots.forEach((dot, index) => {
        const active = index === activeIndex;
        dot.classList.toggle('is-active', active);
        dot.setAttribute('aria-current', active ? 'true' : 'false');
      });
      previous.disabled = grid.scrollLeft <= 2;
      next.disabled = grid.scrollLeft >= maxScroll - 2;
      controls.hidden = cards.length < 2 || maxScroll <= 2;
    };

    previous.addEventListener('click', () => {
      const card = grid.querySelector('.product-card:not([hidden])');
      const gap = parseFloat(window.getComputedStyle(grid).columnGap) || 0;
      if (card) grid.scrollBy({ left: -(card.getBoundingClientRect().width + gap), behavior: 'smooth' });
    });
    next.addEventListener('click', () => {
      const card = grid.querySelector('.product-card:not([hidden])');
      const gap = parseFloat(window.getComputedStyle(grid).columnGap) || 0;
      if (card) grid.scrollBy({ left: card.getBoundingClientRect().width + gap, behavior: 'smooth' });
    });
    grid.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    carousel.update = update;
    update();
  });

  const searchForm = document.querySelector('#search-form');
  const searchInput = document.querySelector('#site-search');
  const productCards = [...document.querySelectorAll('.product-card')];
  let resultNote;

  searchForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    const query = searchInput.value.trim().toLocaleLowerCase();
    if (!query) {
      searchInput.focus();
      return;
    }

    let visible = 0;
    productCards.forEach((card) => {
      const match = card.dataset.name.toLocaleLowerCase().includes(query);
      card.hidden = !match;
      if (match) visible += 1;
    });
    productCarousels.forEach(({ grid, update }) => {
      grid.scrollLeft = 0;
      update();
    });

    if (!resultNote) {
      resultNote = document.createElement('p');
      resultNote.className = 'search-result-note page-width';
      resultNote.setAttribute('role', 'status');
      document.querySelector('#most-loved')?.prepend(resultNote);
    }
    resultNote.textContent = visible
      ? `${visible} matching product${visible === 1 ? '' : 's'} in this preview.`
      : 'No matching products in this preview. Search the full Zerro catalog.';
    document.querySelector('#most-loved')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  searchInput?.addEventListener('input', () => {
    if (!searchInput.value.trim()) {
      productCards.forEach((card) => { card.hidden = false; });
      productCarousels.forEach(({ grid, update }) => {
        grid.scrollLeft = 0;
        update();
      });
      if (resultNote) resultNote.textContent = '';
    }
  });
})();
