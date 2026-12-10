(() => {
  const products = {
    'lumiere-skin-elixir': {
      name: 'Lumiere Skin Elixir', category: 'Personal Care', image: 'product-skin-elixir.png', price: 999, mrp: 1050, off: 4, pack: '15 ml', maker: 'ILA Lumiere',
      description: 'A golden-bottle skin elixir from ILA Lumiere. The packaging describes it as “Kind on Skin, Calm on Soul.” Full ingredients and usage directions should be confirmed with the seller.'
    },
    'natural-sambrani-jar-250gms': {
      name: 'Natural Sambrani Jar 250gms', category: 'Puja Essentials', image: 'product-sambrani.png', price: 250, maker: 'Vaigai', pack: '250 g',
      description: 'A jar of natural sambrani from Vaigai, presented for traditional home rituals. Please check the product label for directions and safety information.'
    },
    'mileora-tummy-tea-powder-or-herbal-tea-for-digestion': {
      name: 'Mileora Tummy Tea Powder', category: 'Health & Wellness', image: 'product-tummy-tea.png', price: 399, mrp: 629, off: 36, pack: '60 g', maker: 'Mileora',
      description: 'A tea powder from Mileora. The pack describes it as gentle, gut friendly and refreshing. Please read the packaging for ingredients and preparation details.'
    },
    'mileora-instant-choco-health-mix-for-kids': {
      name: 'Mileora Instant Choco Health Mix for Kids', category: 'Food & Beverages', image: 'product-choco-mix.png', price: 449, mrp: 769, off: 41, maker: 'Mileora',
      description: 'An instant chocolate health mix by Mileora. Check the pack for ingredients, serving suggestions and allergen information before use.'
    },
    'mileora-instant-health-mix-for-adults': {
      name: 'Mileora Instant Health Mix for Adults', category: 'Food & Beverages', image: 'product-health-mix.png', price: 439, mrp: 749, off: 41, maker: 'Mileora',
      description: 'An instant health mix by Mileora. Product ingredients, serving size and preparation details should be confirmed from the product pack.'
    },
    'shanthini-panchakavya-vilakku-or-traditional-panchagavya': {
      name: 'Shanthini Panchakavya Vilakku', category: 'Puja Essentials', image: 'product-shanthini-vilakku.png', price: 270, maker: 'Shanthini',
      description: 'A traditional vilakku from Shanthini. Refer to the product label and seller details for material, dimensions and care instructions.'
    },
    'avvas-almond-juiceberry-biscuits-250g-or-almond-ghee-cookie': {
      name: 'Avvas Almond Juiceberry Biscuits', category: 'Food & Beverages', image: 'product-almond-biscuits.png', price: 275, maker: 'Avvas', pack: '250 g',
      description: 'Almond and ghee biscuits by Avvas. Check the packaging for the full ingredient list, allergens and storage guidance.'
    },
    'moonpetal-dream-butter-45g': {
      name: 'MoonPetal Dream Butter', category: 'Personal Care', image: 'product-moonpetal.png', price: 499, maker: 'MoonPetal', pack: '45 g',
      description: 'A 45 g body butter from MoonPetal. Please refer to the product label for ingredients, skin suitability and directions for use.'
    },
    'manjistha-radiance-soap-125-gm': {
      name: 'Manjistha Radiance Soap', category: 'Personal Care', image: 'product-manjistha-soap.png', price: 299, mrp: 378, off: 20, maker: 'Manjistha', pack: '125 g',
      description: 'A bathing soap from Manjistha. Review the label for the complete ingredient list and usage guidance.'
    },
    'village-rice': {
      name: 'Village Rice', category: 'Food & Beverages', image: 'product-village-rice.png', price: 1250, mrp: 1500, maker: 'Indian maker',
      description: 'Rice selected for the Zerro marketplace. Variety, grain details and cooking instructions should be confirmed with the seller.'
    },
    'love-lavender-glow-handcrafted-lavender-soap': {
      name: 'Love Lavender Glow Soap Pack of 2', category: 'Personal Care', image: 'product-lavender-glow.png', price: 299, maker: 'Indian maker', pack: 'Pack of 2',
      description: 'A lavender soap set presented as a pack of two. Check the packaging for ingredients, weight and care guidance.'
    },
    'poongar-rice-and-cocoa-chocos-for-kids-or-mileora-traditional-rice-chocos': {
      name: 'Poongar Rice & Cocoa Chocos for Kids', category: 'Food & Beverages', image: 'product-poongar-chocos.png', price: 249, mrp: 299, off: 16, maker: 'Mileora',
      description: 'Rice and cocoa chocos by Mileora. Check the label for ingredients, allergens, serving suggestions and age guidance.'
    },
    'avvas-cashew-juiceberry-biscuits-250g': {
      name: 'Avvas Cashew Juiceberry Biscuits 250g', category: 'Food & Beverages', image: 'product-cashew-biscuits.png', price: 275, maker: 'Avvas', pack: '250 g',
      description: 'Cashew biscuits by Avvas. Refer to the packaging for ingredients, allergens and storage instructions.'
    },
    'jennifer-ai-roaming-photo-booth-robot-5-5-feet': {
      name: 'JENNIFER – AI Roaming Photo Booth Robot', category: 'Robot', image: 'product-photo-booth-robot.png', price: 370000, maker: 'Jennifer', pack: '5.5 ft',
      description: 'An AI roaming photo booth robot listed at 5.5 feet. Configuration, warranty, delivery and installation details need confirmation from the seller.'
    },
    'tender-bloom-softly-whipped-body-butter-45g': {
      name: 'Tender Bloom Softly Whipped Body Butter 45G', category: 'Personal Care', image: 'product-tender-bloom.png', price: 499, maker: 'Tender Bloom', pack: '45 g',
      description: 'A softly whipped body butter from Tender Bloom. Please review the product label for ingredients, skin suitability and directions.'
    }
  };

  const formatPrice = (amount) => `₹${Number(amount).toLocaleString('en-IN')}`;
  const videoStoryTypes = ['Product introduction', 'Customer testimonial', 'How to use', 'Product details', 'Brand story', 'In your routine'];
  const productKey = new URLSearchParams(window.location.search).get('product');
  const currentKey = products[productKey] ? productKey : 'lumiere-skin-elixir';
  const product = products[currentKey];
  const productImage = `assets/${product.image}`;
  const packOptionsByProduct = {
    'manjistha-radiance-soap-125-gm': [
      { id: 'single', label: 'Pack of 1', unit: '₹299 / bar', quantity: 1, total: 299, compareAt: 378 },
      { id: 'double', label: 'Pack of 2', unit: '₹284 / bar', quantity: 2, total: 568, compareAt: 756, badge: 'Popular' },
      { id: 'value', label: 'Pack of 5', unit: '₹269 / bar', quantity: 5, total: 1345, compareAt: 1890, badge: 'Best value' }
    ],
    'avvas-almond-juiceberry-biscuits-250g-or-almond-ghee-cookie': [
      { id: 'single', label: 'Pack of 1', unit: '₹275 / 250 g', quantity: 1, total: 275 },
      { id: 'double', label: 'Pack of 2', unit: '₹260 / pack', quantity: 2, total: 520, badge: 'Popular' },
      { id: 'value', label: 'Pack of 5', unit: '₹245 / pack', quantity: 5, total: 1225, badge: 'Best value' }
    ],
    'mileora-tummy-tea-powder-or-herbal-tea-for-digestion': [
      { id: 'single', label: 'Pack of 1', unit: '₹399 / 60 g', quantity: 1, total: 399, compareAt: 629 },
      { id: 'double', label: 'Pack of 2', unit: '₹379 / pack', quantity: 2, total: 758, compareAt: 1258, badge: 'Popular' },
      { id: 'value', label: 'Pack of 5', unit: '₹359 / pack', quantity: 5, total: 1795, compareAt: 3145, badge: 'Best value' }
    ]
  };
  const packOptions = packOptionsByProduct[currentKey] || [];
  let selectedPack = packOptions[0] || null;
  const productVideoSection = `<section class="shoppable-section product-shoppable-section" aria-labelledby="product-videos-title">
    <div class="shoppable-heading"><div><h2 id="product-videos-title">Product Stories</h2><p>Six short videos selected by the seller.</p></div></div>
    <div class="shoppable-carousel" data-shoppable-carousel aria-label="${product.name} videos">
      <button class="shoppable-arrow" type="button" data-shoppable-direction="previous" aria-label="Previous video">←</button>
      <div class="shoppable-track" data-shoppable-track tabindex="0" aria-label="Swipe through product videos">
        ${videoStoryTypes.map((storyType, index) => {
          const story = product.videos?.[index] || {};
          const title = story.title || storyType;
          const placeholderPoster = `https://placehold.co/720x1280/34291f/f1e8d6/png?text=VIDEO+PREVIEW`;
          const poster = story.poster || (story.videoUrl ? productImage : placeholderPoster);
          const media = story.videoUrl
            ? `<video class="shoppable-poster" controls playsinline preload="metadata" poster="${poster}" aria-label="${title} video for ${product.name}"><source src="${story.videoUrl}"></video>`
            : `<img class="shoppable-poster" src="${poster}" alt="Portrait demo placeholder for ${title.toLowerCase()} of ${product.name}" loading="lazy"><span class="shoppable-demo-tag">MODEL DEMO</span>`;
          return `<article class="shoppable-card" data-shoppable-slide><div class="shoppable-visual">${media}<a class="shoppable-product-thumb" href="#product-content" aria-label="View ${product.name}"><img src="${productImage}" alt=""></a></div><div class="shoppable-product-info"><p class="video-eyebrow">${title}</p><h3><a href="#product-content">${product.name}</a></h3><div class="shoppable-price"><strong>${formatPrice(product.price)}</strong>${product.mrp ? `<del>${formatPrice(product.mrp)}</del>` : ''}</div></div></article>`;
        }).join('')}
      </div>
      <button class="shoppable-arrow" type="button" data-shoppable-direction="next" aria-label="Next video">→</button>
    </div>
    <div class="shoppable-controls" role="group" aria-label="Product video navigation"><div class="shoppable-pagination" data-shoppable-pagination aria-label="Choose a video"></div></div>
  </section>`;
  const content = document.querySelector('#product-content');
  const cartCount = document.querySelector('[data-cart-count]');
  const cartPanel = document.querySelector('#preview-cart');
  const cartItems = document.querySelector('[data-cart-items]');
  const cartEmpty = document.querySelector('[data-cart-empty]');
  const cartToggle = document.querySelector('[data-cart-open]');
  const cartBackdrop = document.querySelector('#cart-backdrop');
  const cartSubtotal = document.querySelector('[data-cart-subtotal]');
  const shippingCopy = document.querySelector('[data-shipping-copy]');
  const shippingProgress = document.querySelector('[data-shipping-progress]');
  const shippingProgressBar = document.querySelector('[data-offer-shipping] .cart-progress');
  const giftCopy = document.querySelector('[data-gift-copy]');
  const giftProgress = document.querySelector('[data-gift-progress]');
  const giftProgressBar = document.querySelector('[data-offer-gift] .cart-progress');
  const giftReward = document.querySelector('[data-cart-gift]');
  const stickyBar = document.querySelector('#sticky-buy');
  const toast = document.querySelector('#product-toast');
  const readCart = () => {
    try {
      const value = JSON.parse(localStorage.getItem('zerro-demo-cart') || '{}');
      return value && typeof value === 'object' && !Array.isArray(value) ? value : {};
    } catch { return {}; }
  };
  let quantity = 1;
  let toastTimer;

  const icon = (name) => {
    const paths = {
      shield: '<path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',
      truck: '<path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="18" r="1.6"/><circle cx="17" cy="18" r="1.6"/>',
      return: '<path d="M4 11a8 8 0 1 1 2 6"/><path d="M4 5v6h6"/>',
      quality: '<path d="M12 3l2.2 1.3 2.5-.1.7 2.4 1.8 1.7-.9 2.3.5 2.4-2.1 1.4-.9 2.3-2.5-.2L12 20l-2.2-1.3-2.5.1-.7-2.4-1.8-1.7.9-2.3-.5-2.4 2.1-1.4.9-2.3 2.5.2z"/><circle cx="12" cy="11" r="3"/>',
      cash: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="12" cy="12" r="3"/><path d="M7 9h.01M17 15h.01"/>',
      support: '<path d="M3 13v-1a9 9 0 0 1 18 0v1"/><path d="M5 13h2v6H5a2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2zm12 0h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-2z"/><path d="M17 19c-.6 1.2-2 2-4 2"/>',
      lock: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 1 1 8 0v3"/>',
      flag: '<path d="M5 21V4m0 0h14l-2.5 4L19 12H5"/>',
      play: '<path d="M8 5v14l11-7z"/>',
      image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9" r="1.5"/><path d="m21 15-5-5L5 20"/>',
      document: '<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v5h5M10 13h5M10 17h5"/>',
      share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.7 10.7 6.6-4.4M8.7 13.3l6.6 4.4"/>',
      heart: '<path d="M20.8 8.8c0 5.4-8.8 10.6-8.8 10.6S3.2 14.2 3.2 8.8A4.8 4.8 0 0 1 12 6.2a4.8 4.8 0 0 1 8.8 2.6z"/>',
      warning: '<circle cx="12" cy="12" r="9"/><path d="M12 7v6"/><path d="M12 16h.01"/>',
      info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><path d="M12 8h.01"/>',
      factory: '<path d="M3 21V9l6 3V9l6 3V5h6v16z"/><path d="M7 16h.01M11 16h.01M15 16h.01M19 16h.01"/>',
    };
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || ''}</svg>`;
  };

  const related = Object.entries(products).filter(([key]) => key !== currentKey).slice(0, 4);
  const discount = product.off || 0;
  const initialTotal = selectedPack?.total ?? product.price;
  const initialCompareAt = selectedPack?.compareAt ?? product.mrp;
  const initialDiscount = initialCompareAt ? Math.round((1 - initialTotal / initialCompareAt) * 100) : 0;
  const sampleTrustSection = `<section class="trust-assurance-grid" aria-label="Product and shopping assurances">
    <article class="trust-assurance-card"><span class="trust-assurance-icon">${icon('return')}</span><h2>7-day easy return</h2><p>We pick it up from your door. Refund in 48 hours.</p></article>
    <article class="trust-assurance-card"><span class="trust-assurance-icon">${icon('quality')}</span><h2>Quality certified</h2><p>Every batch is tested before it ships.</p></article>
    <article class="trust-assurance-card"><span class="trust-assurance-icon">${icon('cash')}</span><h2>Cash on Delivery</h2><p>Pay when it reaches you. Check pincode above.</p></article>
    <article class="trust-assurance-card"><span class="trust-assurance-icon">${icon('support')}</span><h2>Help 24×7, 365 days</h2><p>Call, WhatsApp or chat in your language.</p></article>
    <article class="trust-assurance-card"><span class="trust-assurance-icon">${icon('lock')}</span><h2>Safe payment</h2><p>Your card and UPI details stay private.</p></article>
    <article class="trust-assurance-card trust-assurance-origin"><span class="trust-assurance-icon">${icon('flag')}</span><h2>Made in India</h2><p>Straight from verified Indian makers.</p></article>
  </section>`;

  const makerStorySection = `
      <section class="detail-section maker-trust-section" aria-label="How the product is made and verified">
        <div class="maker-trust-layout">
          <div class="maker-process-column">
            <h2>See how it is made</h2>
            <button class="maker-process-video" type="button" data-maker-video aria-label="Preview the maker process video">
              <span class="maker-process-play">${icon("play")}</span>
              <span class="maker-process-caption">A short look at the making process</span>
              <span class="maker-process-duration">Maker video · Coming soon</span>
            </button>
          </div>
          <div class="maker-trust-stack">
            <section class="maker-profile-section" aria-labelledby="maker-profile-title">
              <h2 id="maker-profile-title">Meet the maker</h2>
              <div class="maker-profile-card">
                <span class="maker-profile-avatar" aria-hidden="true">${product.maker.slice(0,1)}</span>
                <div><strong>${product.maker}</strong><p>Maker profile and location will be confirmed before approval.</p><p>We will share the maker’s own story here.</p></div>
              </div>
            </section>
            <section class="maker-verification-card" aria-labelledby="maker-verification-title">
              <h3 id="maker-verification-title">How Zerro keeps it trustworthy</h3>
              <ul class="maker-verification-list">
                <li><span aria-hidden="true">✓</span>Maker and product details reviewed</li>
                <li><span aria-hidden="true">✓</span>Verified batch reports shown when supplied</li>
                <li><span aria-hidden="true">✓</span>Clear packing and delivery tracking</li>
              </ul>
              <button class="maker-report-button" type="button" data-lab-report>${icon("document")}<span>View lab report (PDF)</span></button>
              <p class="maker-verification-note">A verified report will appear here after the maker uploads it.</p>
            </section>
          </div>
        </div>
        <ol class="maker-process-steps" aria-label="Product making and verification steps">
          <li><span>01</span><div><strong>Made by the maker</strong><p>Process details will be added once confirmed.</p></div></li>
          <li><span>02</span><div><strong>Batch records</strong><p>Verified documents are shown when available.</p></div></li>
          <li><span>03</span><div><strong>Packed for delivery</strong><p>Order tracking details are shared after dispatch.</p></div></li>
        </ol>
      </section>
`;

  const productInfoSection = `
      <section class="detail-section product-information-section" aria-labelledby="product-information-title">
        <h2 id="product-information-title">Product Information</h2>
        <div class="product-info-accordions">
          <section class="product-info-item">
            <h3><button class="product-info-trigger" type="button" aria-expanded="true" aria-controls="product-info-know">
              <span class="product-info-icon" aria-hidden="true">${icon("warning")}</span><span class="product-info-label"><span>Know your product</span></span><span class="product-info-chevron" aria-hidden="true"></span>
            </button></h3>
            <div class="product-info-panel" id="product-info-know"><p class="product-info-name">${product.name}</p><p>${product.description}</p></div>
          </section>
          <section class="product-info-item">
            <h3><button class="product-info-trigger" type="button" aria-expanded="false" aria-controls="product-info-confidence">
              <span class="product-info-icon" aria-hidden="true">${icon("quality")}</span><span class="product-info-label"><span>Shop with confidence</span><small>Authenticity, quality &amp; trust</small></span><span class="product-info-chevron" aria-hidden="true"></span>
            </button></h3>
            <div class="product-info-panel" id="product-info-confidence" hidden><p>Review the product, seller, and supporting details shown on this listing before you buy. Any available quality documents or certifications can be checked with the seller.</p></div>
          </section>
          <section class="product-info-item">
            <h3><button class="product-info-trigger" type="button" aria-expanded="false" aria-controls="product-info-important">
              <span class="product-info-icon" aria-hidden="true">${icon("info")}</span><span class="product-info-label"><span>Important information</span><small>Usage, safety &amp; legal details</small></span><span class="product-info-chevron" aria-hidden="true"></span>
            </button></h3>
            <div class="product-info-panel" id="product-info-important" hidden><ul><li>Check the product label for ingredients, usage, care, and safety details where applicable.</li><li>Follow any warnings and storage or handling instructions supplied with the product.</li><li>Refer to the packaging or seller listing for statutory and manufacturer information.</li></ul></div>
          </section>
          <section class="product-info-item">
            <h3><button class="product-info-trigger" type="button" aria-expanded="false" aria-controls="product-info-manufacturer">
              <span class="product-info-icon" aria-hidden="true">${icon("factory")}</span><span class="product-info-label"><span>From the manufacturer</span><small>Brand message &amp; craftsmanship</small></span><span class="product-info-chevron" aria-hidden="true"></span>
            </button></h3>
            <div class="product-info-panel" id="product-info-manufacturer" hidden><p class="product-info-name">${product.maker}</p><p>Manufacturer details, brand story, and craftsmanship information will appear here when confirmed for this listing.</p></div>
          </section>
        </div>
      </section>`;

  document.title = `${product.name} | Zerro Online`;
  document.querySelector('meta[name="description"]')?.setAttribute('content', `${product.name} at Zerro. Explore product information, seller details and delivery options.`);
  document.querySelector('[data-breadcrumb-category]').textContent = product.category;
  document.querySelector('[data-product-title]').textContent = product.name;
  document.querySelector('[data-sticky-price]').textContent = formatPrice(initialTotal);

  content.innerHTML = `
    <section class="product-layout" aria-labelledby="product-name">
      <div class="product-gallery">
        <div class="product-hero-image" data-gallery-stage>
          <img src="${productImage}" alt="${product.name}" fetchpriority="high" data-gallery-main-image>
          <div class="gallery-placeholder-stage" data-gallery-placeholder hidden aria-live="polite">
            <span class="gallery-placeholder-art" aria-hidden="true">${icon('image')}</span>
            <strong data-gallery-placeholder-title>Additional product photo</strong>
            <span class="gallery-placeholder-copy" data-gallery-placeholder-copy>Vendor photo placeholder</span>
            <span class="gallery-video-play" data-gallery-video-play hidden aria-hidden="true">${icon('play')}</span>
          </div>
          <div class="gallery-actions"><button class="gallery-action" type="button" aria-label="Save ${product.name} to wishlist" aria-pressed="false" data-wishlist>${icon('heart')}</button><button class="gallery-action" type="button" aria-label="Share this product" data-share>${icon('share')}</button></div>
          <span class="product-image-count" data-gallery-count>01 / 04</span>
        </div>
        <div class="gallery-thumbnails" role="group" aria-label="Product photos and video">
          <button class="gallery-thumb is-active" type="button" aria-label="View main product photo" aria-pressed="true" data-gallery-item data-gallery-kind="image" data-gallery-src="${productImage}">
            <img src="${productImage}" alt="">
          </button>
          <button class="gallery-thumb gallery-thumb-placeholder" type="button" aria-label="Preview additional product photo placeholder" aria-pressed="false" data-gallery-item data-gallery-kind="placeholder" data-gallery-title="Product detail photo" data-gallery-copy="Vendor image placeholder">
            <span class="gallery-thumb-art" aria-hidden="true">${icon('image')}</span><span class="gallery-thumb-label">Detail</span>
          </button>
          <button class="gallery-thumb gallery-thumb-placeholder" type="button" aria-label="Preview product-in-use photo placeholder" aria-pressed="false" data-gallery-item data-gallery-kind="placeholder" data-gallery-title="Product in use" data-gallery-copy="Vendor image placeholder">
            <span class="gallery-thumb-art" aria-hidden="true">${icon('image')}</span><span class="gallery-thumb-label">In use</span>
          </button>
          <button class="gallery-thumb gallery-thumb-placeholder gallery-thumb-video" type="button" aria-label="Preview product video placeholder" aria-pressed="false" data-gallery-item data-gallery-kind="video" data-gallery-title="Product video" data-gallery-copy="Demo preview · replace with vendor video">
            <span class="gallery-thumb-art" aria-hidden="true">${icon('play')}</span><span class="gallery-thumb-label">Video</span>
          </button>
        </div>
        <p class="gallery-caption">Select a thumbnail to preview. Sample media placeholders can be replaced with vendor photos and video.</p>
      </div>

      <div class="product-summary">
        <div class="product-heading">
          <div class="product-status-row"><span class="curated-pill">ZERRO CURATED</span><span class="sample-pill">Sample listing</span><span class="product-availability">Seller details pending approval</span></div>
          <h1 id="product-name">${product.name}</h1>
          <p class="product-maker">${product.maker} · ${product.category}</p>
          <div class="product-rating"><span class="product-rating-stars" aria-hidden="true">☆☆☆☆☆</span><span>Reviews will appear here</span><a href="#reviews">See review section</a></div>
        </div>

        <section class="summary-panel" aria-labelledby="quick-summary-heading">
          <h2 id="quick-summary-heading">Know this product at a glance</h2>
          <ul class="summary-list">
            <li><b>What it is</b><span>${product.description}</span></li>
            <li><b>Listed by</b><span>Seller information will be added after confirmation.</span></li>
            <li><b>Delivery</b><span>Options and delivery estimates depend on your location.</span></li>
          </ul>
        </section>

        <div class="price-area">
          <div class="price-block"><strong class="current-price" data-current-price>${formatPrice(initialTotal)}</strong><span class="original-price" data-original-price ${initialCompareAt ? '' : 'hidden'}>${initialCompareAt ? formatPrice(initialCompareAt) : ''}</span><span class="discount-text" data-discount-text ${initialDiscount ? '' : 'hidden'}>${initialDiscount ? `${initialDiscount}% off` : ''}</span></div>
          <p class="tax-note">Final price shown for the selected pack. Taxes and delivery are confirmed at checkout.</p>
          <div class="product-promo-row"><span class="product-promo">${icon('shield')}Secure checkout in the live store</span><span class="product-promo">${icon('truck')}Delivery options at checkout</span></div>
        </div>

        ${packOptions.length ? `<section class="pack-selector" aria-labelledby="pack-selector-title"><div class="pack-selector-heading"><h2 id="pack-selector-title">Choose a pack</h2><span>Pack size</span></div><div class="pack-selector-grid" role="group" aria-label="Choose pack size">${packOptions.map((option, index) => `<button class="pack-option${index === 0 ? ' is-selected' : ''}" type="button" data-pack-option="${index}" aria-pressed="${index === 0}"><strong>${option.label}</strong><span>${option.unit}</span><small>${option.badge || ''}</small></button>`).join('')}</div><p class="pack-selection-status" data-pack-selection-status aria-live="polite">${selectedPack.label} selected · ${formatPrice(selectedPack.total)}</p></section>` : ''}

        <div class="qty-row"><span class="qty-label">Quantity</span><div class="qty-control" aria-label="Choose quantity"><button type="button" aria-label="Decrease quantity" data-quantity-minus>−</button><output data-quantity>1</output><button type="button" aria-label="Increase quantity" data-quantity-plus>+</button></div></div>

        <form class="delivery-check" data-delivery-form>
          <label for="delivery-pin">Check delivery availability</label>
          <div class="delivery-fields"><input id="delivery-pin" name="pincode" inputmode="numeric" autocomplete="postal-code" maxlength="6" placeholder="Enter 6-digit pincode"><button type="submit">Check</button></div>
          <p class="delivery-message" data-delivery-message>Preview only. The live delivery estimate connects to store checkout.</p>
        </form>

        <div class="purchase-actions"><button class="button button-light" type="button" data-add-cart>Add to cart</button><button class="button button-dark" type="button" data-buy-now>Buy now</button></div>
        <section class="direct-order-panel" aria-label="Order directly with Zerro">
          <p class="direct-order-caption">Prefer to order directly?</p>
          <div class="direct-order-buttons">
            <a class="direct-order-button direct-order-whatsapp" data-whatsapp-order href="https://api.whatsapp.com/send?phone=919150390590&amp;text=Hi%2C%20I%27d%20like%20to%20place%20an%20order." target="_blank" rel="noopener noreferrer" aria-label="Order ${product.name} on WhatsApp">
              <span class="direct-order-icon direct-order-icon-wa" aria-hidden="true">WA</span><span>Order on WhatsApp</span><span class="direct-order-arrow" aria-hidden="true">↗</span>
            </a>
            <a class="direct-order-button direct-order-call" href="tel:+919150390590" aria-label="Call Zerro to order">
              <span class="direct-order-icon direct-order-icon-call" aria-hidden="true">☎</span><span>Call to Order</span>
            </a>
          </div>
        </section>
      </div>
    </section>

    ${sampleTrustSection}
    ${productVideoSection}

    <div class="product-sections">
      ${makerStorySection}

      <section class="detail-section" aria-labelledby="details-title">
        <p class="section-kicker">The essentials</p><h2 id="details-title">Product details</h2>
        <div class="details-grid">
          <div class="detail-row"><span>Product</span><span>${product.name}</span></div>
          <div class="detail-row"><span>Category</span><span>${product.category}</span></div>
          <div class="detail-row"><span>Listed price</span><span>${formatPrice(product.price)}${product.mrp ? ` · MRP ${formatPrice(product.mrp)}` : ''}</span></div>
          <div class="detail-row"><span>Pack / format</span><span>${product.pack || 'Confirm with seller'}</span></div>
          <div class="detail-row"><span>Seller</span><span>${product.maker} · profile pending</span></div>
          <div class="detail-row"><span>Ingredients / specs</span><span>Refer to the confirmed product label or seller listing.</span></div>
        </div>
      </section>

      ${productInfoSection}

      <section class="detail-section" id="reviews" aria-labelledby="reviews-title">
        <p class="section-kicker">From the community</p><h2 id="reviews-title">Customer reviews</h2>
        <div class="reviews-empty"><span class="reviews-empty-icon" aria-hidden="true">☆</span><div><h3>Verified reviews will appear here</h3><p>This preview uses no made-up ratings or customer quotes. Connect the store review data to show verified buyer feedback, photos and rating filters.</p></div></div>
      </section>

      <section class="detail-section" aria-labelledby="faq-title">
        <p class="section-kicker">Need to know</p><h2 id="faq-title">Questions about this product</h2>
        <div class="faq-list">
          <div class="faq-item"><button class="faq-question" type="button" aria-expanded="false"><span>Are these product details final?</span><span aria-hidden="true">+</span></button><div class="faq-answer" hidden>Product name, image and listed price are carried over from the homepage preview. The seller should confirm the description, specifications, stock and terms.</div></div>
          <div class="faq-item"><button class="faq-question" type="button" aria-expanded="false"><span>How can I check delivery to my address?</span><span aria-hidden="true">+</span></button><div class="faq-answer" hidden>Enter your pincode above to preview the intended flow. Live delivery availability and estimates will come from the store checkout.</div></div>
          <div class="faq-item"><button class="faq-question" type="button" aria-expanded="false"><span>Where can I find ingredients or technical specifications?</span><span aria-hidden="true">+</span></button><div class="faq-answer" hidden>Use the product label and seller-approved listing as the source of truth. These details can be shown here once the seller supplies them.</div></div>
          <div class="faq-item"><button class="faq-question" type="button" aria-expanded="false"><span>Can I place an order from this preview?</span><span aria-hidden="true">+</span></button><div class="faq-answer" hidden>The page demonstrates the product experience. Cart and checkout are not connected to the StoreHippo catalogue or payment system.</div></div>
        </div>
      </section>

      <section class="detail-section" aria-labelledby="related-title">
        <div class="related-heading"><div><p class="section-kicker">More thoughtful finds</p><h2 id="related-title">You may also like</h2><p>Explore more sample product pages from the homepage preview.</p></div><a class="text-link" href="index.html#most-loved">Back to products <span>→</span></a></div>
        <div class="related-products">${related.map(([key, item]) => `<article class="related-card"><a href="product.html?product=${encodeURIComponent(key)}"><img src="assets/${item.image}" alt="${item.name}" loading="lazy"></a><div class="related-card-body"><a class="related-card-name" href="product.html?product=${encodeURIComponent(key)}">${item.name}</a><span class="related-card-price">${formatPrice(item.price)}</span><a class="button button-outline" href="product.html?product=${encodeURIComponent(key)}">View product</a></div></article>`).join('')}</div>
      </section>
    </div>`;

  if (packOptions.length) {
    const optionButtons = [...content.querySelectorAll('[data-pack-option]')];
    const currentPrice = content.querySelector('[data-current-price]');
    const originalPrice = content.querySelector('[data-original-price]');
    const discountText = content.querySelector('[data-discount-text]');
    const selectionStatus = content.querySelector('[data-pack-selection-status]');
    optionButtons.forEach((button) => button.addEventListener('click', () => {
      selectedPack = packOptions[Number(button.dataset.packOption)];
      optionButtons.forEach((optionButton) => {
        const isSelected = optionButton === button;
        optionButton.classList.toggle('is-selected', isSelected);
        optionButton.setAttribute('aria-pressed', String(isSelected));
      });
      currentPrice.textContent = formatPrice(selectedPack.total);
      const compareAt = selectedPack.compareAt || 0;
      originalPrice.hidden = !compareAt;
      originalPrice.textContent = compareAt ? formatPrice(compareAt) : '';
      const percentOff = compareAt ? Math.round((1 - selectedPack.total / compareAt) * 100) : 0;
      discountText.hidden = !percentOff;
      discountText.textContent = percentOff ? `${percentOff}% off` : '';
      selectionStatus.textContent = `${selectedPack.label} selected · ${formatPrice(selectedPack.total)}`;
      document.querySelector('[data-sticky-price]').textContent = formatPrice(selectedPack.total);
    }));
  }

  const announce = (message) => {
    toast.textContent = message;
    toast.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 3000);
  };

  document.querySelector('[data-maker-video]')?.addEventListener('click', () => announce('The maker video will be added when the seller provides it.'));
  document.querySelector('[data-lab-report]')?.addEventListener('click', () => announce('A verified lab report will appear here after the maker uploads it.'));

  const updateCart = () => {
    const cart = readCart();
    const quantityOf = (value) => Math.max(0, Number(typeof value === 'object' && value ? value.quantity : value) || 0);
    const entries = Object.entries(cart).filter(([key, amount]) => quantityOf(amount) > 0 && products[key]);
    const count = entries.reduce((total, [, value]) => total + quantityOf(value), 0);
    const subtotal = entries.reduce((total, [key, amount]) => {
      const item = products[key];
      const itemQuantity = quantityOf(amount);
      const itemTotal = typeof amount === 'object' && amount
        ? (Number(amount.totalPrice) || item.price * itemQuantity)
        : item.price * itemQuantity;
      return total + itemTotal;
    }, 0);
    if (cartCount) cartCount.textContent = count ? `${count} item${count === 1 ? '' : 's'}` : '₹0.00';
    if (cartEmpty) cartEmpty.hidden = count > 0;
    if (cartSubtotal) cartSubtotal.textContent = formatPrice(subtotal);
    if (cartItems) cartItems.innerHTML = entries.map(([key, amount]) => {
      const item = products[key];
      const itemQuantity = quantityOf(amount);
      const itemTotal = typeof amount === 'object' && amount
        ? (Number(amount.totalPrice) || item.price * itemQuantity)
        : item.price * itemQuantity;
      const variantNote = typeof amount === 'object' && amount?.variantLabel ? ` · ${amount.variantLabel}` : '';
      return `<div class="cart-preview-item"><img src="assets/${item.image}" alt=""><span class="cart-item-details"><b>${item.name}</b><small>Qty ${itemQuantity}${variantNote} · Preview item</small><button class="cart-item-remove" type="button" data-cart-remove="${key}" aria-label="Remove ${item.name} from cart"><span aria-hidden="true">×</span><span>Remove</span></button></span><strong>${formatPrice(itemTotal)}</strong></div>`;
    }).join('');

    const shippingGoal = 1000;
    const giftGoal = 2500;
    const shippingUnlocked = subtotal >= shippingGoal;
    const giftUnlocked = subtotal >= giftGoal;
    const shippingRemaining = Math.max(0, shippingGoal - subtotal);
    const giftRemaining = Math.max(0, giftGoal - subtotal);
    if (shippingCopy) shippingCopy.textContent = shippingUnlocked
      ? 'Free shipping unlocked for this order.'
      : `Add ${formatPrice(shippingRemaining)} more to unlock free shipping.`;
    if (giftCopy) giftCopy.textContent = giftUnlocked
      ? 'Your free Lavender soap is unlocked.'
      : `Add ${formatPrice(giftRemaining)} more to unlock your free gift.`;
    if (shippingProgress) shippingProgress.style.width = `${Math.min(100, (subtotal / shippingGoal) * 100)}%`;
    if (giftProgress) giftProgress.style.width = `${Math.min(100, (subtotal / giftGoal) * 100)}%`;
    if (shippingProgressBar) shippingProgressBar.setAttribute('aria-valuenow', String(Math.min(shippingGoal, subtotal)));
    if (giftProgressBar) giftProgressBar.setAttribute('aria-valuenow', String(Math.min(giftGoal, subtotal)));
    document.querySelector('[data-offer-shipping]')?.classList.toggle('is-unlocked', shippingUnlocked);
    document.querySelector('[data-offer-gift]')?.classList.toggle('is-unlocked', giftUnlocked);
    if (giftReward) giftReward.hidden = !giftUnlocked;
  };
  updateCart();

  cartItems?.addEventListener('click', (event) => {
    const removeButton = event.target.closest('[data-cart-remove]');
    if (!removeButton) return;

    const key = removeButton.dataset.cartRemove;
    const item = products[key];
    const cart = readCart();
    if (!item || !Object.prototype.hasOwnProperty.call(cart, key)) return;

    delete cart[key];
    localStorage.setItem('zerro-demo-cart', JSON.stringify(cart));
    updateCart();
    const status = document.querySelector('[data-cart-status]');
    if (status) status.textContent = `${item.name} removed from your cart.`;
    (cartItems.querySelector('[data-cart-remove]') || document.querySelector('.cart-close-button'))?.focus({ preventScroll: true });
  });

  const addToCart = () => {
    const cart = readCart();
    if (selectedPack) {
      const existing = cart[currentKey];
      const sameVariant = typeof existing === 'object' && existing?.variantId === selectedPack.id;
      const legacySingleQuantity = typeof existing !== 'object' && selectedPack.quantity === 1 ? Number(existing) || 0 : 0;
      const priorQuantity = sameVariant ? Number(existing.quantity) || 0 : legacySingleQuantity;
      const priorTotal = sameVariant ? Number(existing.totalPrice) || 0 : legacySingleQuantity * selectedPack.total;
      cart[currentKey] = {
        quantity: priorQuantity + quantity,
        totalPrice: priorTotal + selectedPack.total * quantity,
        variantId: selectedPack.id,
        variantLabel: selectedPack.label
      };
    } else {
      const existing = cart[currentKey];
      cart[currentKey] = (typeof existing === 'object' && existing ? Number(existing.quantity) || 0 : Number(existing) || 0) + quantity;
    }
    localStorage.setItem('zerro-demo-cart', JSON.stringify(cart));
    updateCart();
    announce(`${quantity} ${selectedPack ? `${selectedPack.label} ` : ''}${product.name} added to the preview cart. Checkout is not connected.`);
  };
  document.querySelectorAll('[data-add-cart]').forEach((button) => button.addEventListener('click', addToCart));
  document.querySelectorAll('[data-buy-now]').forEach((button) => button.addEventListener('click', () => announce('Checkout will connect to the live store when approved.')));

  const whatsappOrderLink = document.querySelector('[data-whatsapp-order]');
  whatsappOrderLink?.addEventListener('click', () => {
    const selectedLabel = selectedPack?.label || product.pack || 'Standard';
    const selectedTotal = (selectedPack?.total ?? product.price) * quantity;
    const orderMessage = [
      `Hi, I’d like to place an order for ${product.name}.`,
      `Pack: ${selectedLabel}`,
      `Quantity: ${quantity}`,
      `Listed total: ${formatPrice(selectedTotal)}`
    ].join('\n');
    whatsappOrderLink.href = `https://api.whatsapp.com/send?phone=919150390590&text=${encodeURIComponent(orderMessage)}`;
  });

  const setCartOpen = (isOpen, returnFocus = true) => {
    cartPanel.hidden = !isOpen;
    if (cartBackdrop) cartBackdrop.hidden = !isOpen;
    document.body.classList.toggle('cart-is-open', isOpen);
    cartToggle?.setAttribute('aria-expanded', String(isOpen));
    if (isOpen) document.querySelector('.cart-close-button')?.focus({ preventScroll: true });
    else if (returnFocus) cartToggle?.focus({ preventScroll: true });
  };
  cartToggle?.addEventListener('click', () => setCartOpen(cartPanel.hidden));
  document.querySelectorAll('[data-cart-close]').forEach((button) => button.addEventListener('click', () => setCartOpen(false)));
  document.querySelector('[data-cart-checkout]')?.addEventListener('click', () => announce('Checkout will connect to the live store when approved.'));
  cartPanel?.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      setCartOpen(false);
    }
    if (event.key === 'Tab') {
      const focusable = [...cartPanel.querySelectorAll('button:not([disabled]), a[href], input:not([disabled]), [tabindex]:not([tabindex="-1"])')];
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });
  document.querySelector('[data-quantity-minus]').addEventListener('click', () => {
    quantity = Math.max(1, quantity - 1);
    document.querySelector('[data-quantity]').textContent = String(quantity);
  });
  document.querySelector('[data-quantity-plus]').addEventListener('click', () => {
    quantity = Math.min(99, quantity + 1);
    document.querySelector('[data-quantity]').textContent = String(quantity);
  });

  const galleryStage = document.querySelector('[data-gallery-stage]');
  const galleryImage = galleryStage?.querySelector('[data-gallery-main-image]');
  const galleryPlaceholder = galleryStage?.querySelector('[data-gallery-placeholder]');
  const galleryPlaceholderTitle = galleryStage?.querySelector('[data-gallery-placeholder-title]');
  const galleryPlaceholderCopy = galleryStage?.querySelector('[data-gallery-placeholder-copy]');
  const galleryVideoPlay = galleryStage?.querySelector('[data-gallery-video-play]');
  const galleryCount = galleryStage?.querySelector('[data-gallery-count]');
  const galleryItems = [...document.querySelectorAll('[data-gallery-item]')];

  galleryItems.forEach((item, index) => item.addEventListener('click', () => {
    const isImage = item.dataset.galleryKind === 'image';
    const isVideo = item.dataset.galleryKind === 'video';
    galleryItems.forEach((other) => {
      const isActive = other === item;
      other.classList.toggle('is-active', isActive);
      other.setAttribute('aria-pressed', String(isActive));
    });
    if (isImage) {
      galleryImage.src = item.dataset.gallerySrc;
      galleryImage.alt = product.name;
      galleryImage.hidden = false;
      galleryPlaceholder.hidden = true;
    } else {
      galleryImage.hidden = true;
      galleryPlaceholderTitle.textContent = item.dataset.galleryTitle;
      galleryPlaceholderCopy.textContent = item.dataset.galleryCopy;
      galleryVideoPlay.hidden = !isVideo;
      galleryPlaceholder.classList.toggle('is-video-preview', isVideo);
      galleryPlaceholder.hidden = false;
    }
    galleryCount.textContent = `${String(index + 1).padStart(2, '0')} / ${String(galleryItems.length).padStart(2, '0')}`;
  }));

  const wishlist = document.querySelector('[data-wishlist]');
  const savedWishlist = new Set(JSON.parse(localStorage.getItem('zerro-demo-wishlist') || '[]'));
  wishlist.setAttribute('aria-pressed', String(savedWishlist.has(currentKey)));
  wishlist.addEventListener('click', () => {
    const isSaved = wishlist.getAttribute('aria-pressed') === 'true';
    if (isSaved) savedWishlist.delete(currentKey); else savedWishlist.add(currentKey);
    localStorage.setItem('zerro-demo-wishlist', JSON.stringify([...savedWishlist]));
    wishlist.setAttribute('aria-pressed', String(!isSaved));
    announce(isSaved ? 'Removed from your preview wishlist.' : 'Saved to your preview wishlist.');
  });

  document.querySelector('[data-delivery-form]').addEventListener('submit', (event) => {
    event.preventDefault();
    const input = document.querySelector('#delivery-pin');
    const message = document.querySelector('[data-delivery-message]');
    if (!/^\d{6}$/.test(input.value.trim())) {
      message.textContent = 'Enter a valid 6-digit pincode to continue.';
      message.classList.add('is-error');
      input.focus();
      return;
    }
    message.textContent = 'Pincode accepted for preview. Live serviceability will be checked at checkout.';
    message.classList.remove('is-error');
  });
  document.querySelector('#delivery-pin').addEventListener('input', (event) => {
    event.target.value = event.target.value.replace(/\D/g, '').slice(0, 6);
  });

  document.querySelectorAll('.product-info-trigger').forEach((button) => button.addEventListener('click', () => {
    const panel = document.getElementById(button.getAttribute('aria-controls'));
    const expanded = button.getAttribute('aria-expanded') === 'true';
    document.querySelectorAll('.product-info-trigger').forEach((otherButton) => {
      const otherPanel = document.getElementById(otherButton.getAttribute('aria-controls'));
      const isOpen = otherButton === button ? !expanded : false;
      otherButton.setAttribute('aria-expanded', String(isOpen));
      otherPanel.hidden = !isOpen;
    });
  }));

  document.querySelectorAll('.faq-question').forEach((button) => button.addEventListener('click', () => {
    const answer = button.nextElementSibling;
    const expanded = button.getAttribute('aria-expanded') === 'true';
    button.setAttribute('aria-expanded', String(!expanded));
    button.querySelector('span:last-child').textContent = expanded ? '+' : '−';
    answer.hidden = expanded;
  }));

  const shareButton = document.querySelector('[data-share]');
  shareButton?.addEventListener('click', async () => {
    try {
      if (navigator.share) await navigator.share({ title: product.name, url: window.location.href });
      else if (navigator.clipboard) { await navigator.clipboard.writeText(window.location.href); announce('Product link copied.'); }
      else announce('Copy this page URL to share the product.');
    } catch (error) {
      if (error.name !== 'AbortError') announce('Copy this page URL to share the product.');
    }
  });

  const menuButton = document.querySelector('.menu-toggle');
  const mobileMenu = document.querySelector('#product-mobile-menu');
  menuButton?.addEventListener('click', () => {
    const opened = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!opened));
    menuButton.setAttribute('aria-label', opened ? 'Open menu' : 'Close menu');
    mobileMenu.hidden = opened;
  });
  mobileMenu?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    mobileMenu.hidden = true;
    menuButton?.setAttribute('aria-expanded', 'false');
    menuButton?.setAttribute('aria-label', 'Open menu');
  }));

  const mobile = window.matchMedia('(max-width: 620px)');
  const syncStickyBar = () => { stickyBar.hidden = !mobile.matches; };
  syncStickyBar();
  mobile.addEventListener('change', syncStickyBar);
})();
