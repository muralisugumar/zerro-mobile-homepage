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
  const hero = document.querySelector('.hero');
  let activeHeroIndex = 0;
  let transitionTimer;
  let touchStartX = null;
  let ignoreHeroClick = false;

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

  heroDots.forEach((dot, index) => dot.addEventListener('click', () => showHeroSlide(index)));
  heroArrows.forEach((arrow) => arrow.addEventListener('click', () => {
    showHeroSlide(activeHeroIndex + (arrow.dataset.heroDirection === 'previous' ? -1 : 1));
  }));

  hero?.addEventListener('pointerdown', (event) => {
    if (event.target.closest('.hero-controls')) return;
    touchStartX = event.clientX;
  });
  hero?.addEventListener('pointerup', (event) => {
    if (touchStartX === null) return;
    const distance = event.clientX - touchStartX;
    touchStartX = null;
    if (Math.abs(distance) < 48) return;
    ignoreHeroClick = true;
    showHeroSlide(activeHeroIndex + (distance < 0 ? 1 : -1));
    window.setTimeout(() => { ignoreHeroClick = false; }, 500);
  });
  hero?.addEventListener('pointercancel', () => { touchStartX = null; });
  heroLink?.addEventListener('click', (event) => {
    if (!ignoreHeroClick) return;
    event.preventDefault();
    ignoreHeroClick = false;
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
      if (resultNote) resultNote.textContent = '';
    }
  });
})();
