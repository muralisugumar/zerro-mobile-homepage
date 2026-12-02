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
    { image: 'assets/hero-everything.jpeg', alt: 'Everything you actually need: skincare, wellness, home and super foods. No junk, only quality picks.', link: 'https://www.zerro.online/en/allcategories' },
    { image: 'assets/hero-curated.jpeg', alt: 'Zerro curated: only the top 10% of products make it here.', link: 'https://www.zerro.online/en/collection/most-loved' },
    { image: 'assets/hero-why-zerro.jpeg', alt: 'Why smart buyers switch to Zerro.', link: 'https://www.zerro.online/page/why-sell-with-zerro' }
  ];
  const heroImage = document.querySelector('.hero-image');
  const heroLink = document.querySelector('.hero-link');
  const heroDots = [...document.querySelectorAll('.hero-dot')];

  heroDots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      const slide = heroSlides[index];
      if (!slide || !heroImage || !heroLink) return;
      heroImage.src = slide.image;
      heroImage.alt = slide.alt;
      heroLink.href = slide.link;
      heroDots.forEach((item, itemIndex) => {
        const active = itemIndex === index;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-pressed', String(active));
      });
    });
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
