import React, { useState, useEffect, useRef } from 'react';

const SAMPLE_REVIEWS = [
  {
    id: 'rev-1',
    author: 'Chamath Kasun',
    date: '2026/09/12. 09:12am',
    text: 'Sobako Batapolal Rice is a premium Sri Lankan traditional rice, naturally nutritious and perfect for family meals, offering the authentic aroma and flavor of heritage grains.',
    photos: ['/assets/blog-rice-bowls.jpg', '/assets/blog-curry-plate.jpg'],
    likes: 18,
    dislikes: 0,
  },
  {
    id: 'rev-2',
    author: 'Chamath Kasun',
    date: '2026/09/12. 09:12am',
    text: 'Sobako Batapolal Rice is a premium Sri Lankan traditional rice, naturally nutritious and perfect for family meals, offering the authentic aroma and flavor of heritage grains.',
    photos: [],
    likes: 12,
    dislikes: 0,
  },
  {
    id: 'rev-3',
    author: 'Chamath Kasun',
    date: '2026/09/12. 09:12am',
    text: 'Sobako Batapolal Rice is a premium Sri Lankan traditional rice, naturally nutritious and perfect for family meals, offering the authentic aroma and flavor of heritage grains.',
    photos: ['/assets/blog-platter.jpg', '/assets/blog-kraft-pouches.jpg'],
    likes: 24,
    dislikes: 1,
  },
];

const INFO_TABS = [
  { id: 'description', label: 'Product Description' },
  { id: 'nutrition', label: 'Nutritional Information' },
  { id: 'how-to-use', label: 'How to Use' },
  { id: 'ingredients', label: 'Ingredients' },
  { id: 'benefits', label: 'Key Benefits' },
];

export default function ProductDetailView({
  product,
  allProducts,
  wishlistIds,
  onToggleWishlist,
  onSelectProduct,
  onAddToCart,
  onBuyNow,
  onBackToProducts,
}) {
  const [qty, setQty] = useState(1);
  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [slideDir, setSlideDir] = useState('next');
  const [activeInfoTab, setActiveInfoTab] = useState('description');
  const [addedToCart, setAddedToCart] = useState(false);
  const [buyNowFeedback, setBuyNowFeedback] = useState(false);
  const [shareCopied, setShareCopied] = useState(false);
  const [relatedAddedId, setRelatedAddedId] = useState(null);
  const [openAccordionId, setOpenAccordionId] = useState('reviews');
  const [reviewPage, setReviewPage] = useState(1);
  const [reviewVotes, setReviewVotes] = useState({});
  const [accordionsVisible, setAccordionsVisible] = useState(false);
  const [bannerVisible, setBannerVisible] = useState(false);
  const [showStickyBar, setShowStickyBar] = useState(false);

  const buyActionsRef = useRef(null);
  const accordionsRef = useRef(null);
  const bannerRef = useRef(null);

  const galleryImages = [
    {
      src: '/assets/pouch-detail-hd.png',
      alt: `${product.title} — Front Pack`,
      isPouch: true,
    },
    {
      src: '/assets/pouch-detail-back.png',
      alt: `${product.title} — Nutrition & Back Pack`,
      isPouch: true,
    },
    {
      src: '/assets/recipe-featured-1.jpg',
      alt: `${product.title} — Prepared Bowl`,
      isPouch: false,
    },
    {
      src: '/assets/blog-rice-bowls.jpg',
      alt: `${product.title} — Traditional Sri Lankan Grains`,
      isPouch: false,
    },
  ];

  // Reset state & scroll cleanly when switching products
  useEffect(() => {
    setQty(1);
    setActiveImgIdx(0);
    setActiveInfoTab('description');
    setAddedToCart(false);
    setBuyNowFeedback(false);
    setShareCopied(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [product.id]);

  // Scroll-reveal observer for accordion & bottom gift banner
  useEffect(() => {
    const observe = (ref, setter) => {
      if (!ref.current) return null;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setter(true);
          });
        },
        { threshold: 0.1 }
      );
      obs.observe(ref.current);
      return obs;
    };
    const o1 = observe(accordionsRef, setAccordionsVisible);
    const o2 = observe(bannerRef, setBannerVisible);

    let oSticky = null;
    if (buyActionsRef.current) {
      oSticky = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            setShowStickyBar(!entry.isIntersecting && entry.boundingClientRect.top < 120);
          });
        },
        { threshold: 0, rootMargin: '-72px 0px 0px 0px' }
      );
      oSticky.observe(buyActionsRef.current);
    }

    return () => {
      if (o1) o1.disconnect();
      if (o2) o2.disconnect();
      if (oSticky) oSticky.disconnect();
    };
  }, [product.id]);

  const isWishlisted = wishlistIds.includes(product.id);
  const installment = (product.price / 3).toFixed(2);
  const stockCount = 594;
  const relatedProducts = allProducts.filter((p) => p.id !== product.id).slice(0, 6);
  const activeGalleryItem = galleryImages[activeImgIdx] || galleryImages[0];

  const handlePrevImg = () => {
    setSlideDir('prev');
    setActiveImgIdx((prev) => (prev <= 0 ? galleryImages.length - 1 : prev - 1));
  };
  const handleNextImg = () => {
    setSlideDir('next');
    setActiveImgIdx((prev) => (prev >= galleryImages.length - 1 ? 0 : prev + 1));
  };
  const handleSelectImg = (idx) => {
    if (idx === activeImgIdx) return;
    setSlideDir(idx > activeImgIdx ? 'next' : 'prev');
    setActiveImgIdx(idx);
  };

  const handleStageMouseMove = (e) => {
    const stage = e.currentTarget;
    const rect = stage.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rx = ((0.5 - y) * 11).toFixed(2);
    const ry = ((x - 0.5) * 13).toFixed(2);
    const px = ((0.5 - x) * 14).toFixed(1);
    const py = ((0.5 - y) * 14).toFixed(1);
    stage.style.setProperty('--gx', `${(x * 100).toFixed(1)}%`);
    stage.style.setProperty('--gy', `${(y * 100).toFixed(1)}%`);
    stage.style.setProperty('--grx', `${rx}deg`);
    stage.style.setProperty('--gry', `${ry}deg`);
    stage.style.setProperty('--gpx', `${px}px`);
    stage.style.setProperty('--gpy', `${py}px`);
  };

  const handleStageMouseLeave = (e) => {
    const stage = e.currentTarget;
    stage.style.setProperty('--gx', '50%');
    stage.style.setProperty('--gy', '50%');
    stage.style.setProperty('--grx', '0deg');
    stage.style.setProperty('--gry', '0deg');
    stage.style.setProperty('--gpx', '0px');
    stage.style.setProperty('--gpy', '0px');
  };

  const handleMainAddToCart = () => {
    setAddedToCart(true);
    if (onAddToCart) {
      onAddToCart(product, qty, true);
    } else {
      setTimeout(() => setAddedToCart(false), 1800);
    }
  };

  const handleBuyNow = () => {
    setBuyNowFeedback(true);
    if (onBuyNow) {
      onBuyNow(product, qty);
    } else {
      setTimeout(() => setBuyNowFeedback(false), 1800);
    }
  };

  const handleShare = () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(window.location.href).catch(() => {});
    }
    setShareCopied(true);
    setTimeout(() => setShareCopied(false), 2000);
  };

  const handleRelatedAddToCart = (id) => {
    setRelatedAddedId(id);
    const relProd = allProducts.find((p) => p.id === id);
    if (relProd && onAddToCart) {
      onAddToCart(relProd, 1, false);
    }
    setTimeout(() => setRelatedAddedId(null), 1500);
  };

  const handleVote = (reviewId, type) => {
    setReviewVotes((prev) => ({
      ...prev,
      [reviewId]: prev[reviewId] === type ? null : type,
    }));
  };

  const jumpToReviews = (e) => {
    e.preventDefault();
    setOpenAccordionId('reviews');
    setTimeout(() => {
      const el = document.getElementById('pd-reviews-anchor');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  const accordions = [
    {
      id: 'about',
      title: `About Sobako ${product.title}`,
      content: (
        <div className="pd-acc-rich">
          <p>
            Sobako {product.title} is carefully sourced from partner smallholder paddy farms
            across Sri Lanka, preserving heirloom grain purity, rich natural bran fibre, and
            traditional aromatic depth. Every batch is cleaned, gently milled, and packed
            without artificial preservatives or additives.
          </p>
          <ul className="pd-acc-bullets">
            <li>100% authentic Sri Lankan heritage grain &amp; botanicals</li>
            <li>No artificial flavours, colours, or chemical preservatives</li>
            <li>ISO 22000, HACCP, USDA Organic &amp; FDA certified production</li>
            <li>Naturally nutritious and ideal for wholesome daily family meals</li>
          </ul>
        </div>
      ),
    },
    {
      id: 'how-to-use',
      title: 'How to Use 3 steps',
      content: (
        <ol className="pd-acc-steps">
          <li>
            <strong>Measure &amp; Mix:</strong> Add 2 tablespoons (approx. 20g) of Sobako{' '}
            {product.title} into 250ml of water or fresh coconut milk and stir until smooth.
          </li>
          <li>
            <strong>Simmer Gently:</strong> Bring to a gentle boil over medium heat while stirring
            occasionally for 3–5 minutes until creamy and fragrant.
          </li>
          <li>
            <strong>Serve Warm:</strong> Season with a pinch of sea salt or pair with pure Sri
            Lankan kithul jaggery and serve fresh.
          </li>
        </ol>
      ),
    },
    {
      id: 'recipes',
      title: '10 Recipes',
      content: (
        <div className="pd-acc-recipes">
          <p>
            Explore 10 chef-curated Sri Lankan bowls, breakfast porridges, spiced pilafs, and
            wholesome family dinners crafted around {product.title}:
          </p>
          <div className="pd-recipe-chips">
            <span>Classic Coconut Kenda</span>
            <span>Jaggery &amp; Cashew Bowl</span>
            <span>Savory Garlic &amp; Pepper Porridge</span>
            <span>Heirloom Spiced Rice Pilaf</span>
            <span>Herbal Morning Tonic</span>
            <span>Kids’ Creamy Banana Porridge</span>
            <span>Roasted Curry Leaf Bowl</span>
            <span>Crispy Rice Patties</span>
            <span>Village Milk Rice Squares</span>
            <span>Festive Heritage Platter</span>
          </div>
        </div>
      ),
    },
    {
      id: 'reviews',
      title: '1k+ Reviews',
      isReviews: true,
    },
  ];

  return (
    <div className="product-detail-page">
      {/* Sticky Quick-Buy Bar (Appears below Navbar when scrolling past Buy Box) */}
      <div
        className={`pd-sticky-bar ${showStickyBar ? 'is-visible' : ''}`}
        aria-hidden={!showStickyBar}
      >
        <div className="pd-sticky-bar-inner">
          <div className="pd-sticky-product">
            <img
              src="/assets/pouch-detail-hd.png"
              alt=""
              className="pd-sticky-thumb"
            />
            <div className="pd-sticky-meta">
              <strong className="pd-sticky-title">{product.title}</strong>
              <span className="pd-sticky-sub">{product.meta}</span>
            </div>
          </div>

          <div className="pd-sticky-controls">
            <span className="pd-sticky-price">LKR {product.price.toFixed(2)}</span>

            <div className="pd-qty-stepper pd-sticky-stepper" aria-label="Quantity selector">
              <button
                type="button"
                className="pd-qty-btn"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
              >
                −
              </button>
              <span className="pd-qty-value">{qty}</span>
              <button
                type="button"
                className="pd-qty-btn"
                onClick={() => setQty((q) => q + 1)}
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>

            <button
              type="button"
              className={`pd-soft-cart-btn pd-sticky-btn ${addedToCart ? 'is-added' : ''}`}
              onClick={handleMainAddToCart}
            >
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M3 4h2.5l2.2 10.2h10.6l2-7.2H6.5" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="9.2" cy="18.5" r="1.4" fill="currentColor" stroke="none" />
                <circle cx="17.2" cy="18.5" r="1.4" fill="currentColor" stroke="none" />
              </svg>
              <span>{addedToCart ? 'Added' : 'Add to Cart'}</span>
            </button>

            <button
              type="button"
              className="pd-solid-buy-btn pd-sticky-btn"
              onClick={handleBuyNow}
            >
              <svg viewBox="0 0 20 20" width="14" height="14" fill="currentColor" aria-hidden="true">
                <path d="M11.2 1.8L4 11h5l-1.2 7.2L16 9h-5l.2-7.2z" />
              </svg>
              <span>Buy Now</span>
            </button>
          </div>
        </div>
      </div>

      {/* ====================================================================
          1. Centered Product Buy Stage (Gallery + Buy Box + 5 Tabs + Related Row)
          ==================================================================== */}
      <section className="pd-hero-section pd-buy-section" aria-label={product.title}>
        <div className="pd-buy-centered">
          <button
            type="button"
            className="pd-back-link"
            onClick={onBackToProducts}
          >
            <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
              <path d="M12.5 5L7.5 10l5 5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span>Back to Products</span>
          </button>

          <div className="pd-buy-main">
            <div className="pd-buy-top-grid">
              {/* 1. Gallery Column (Vertical Thumbnails + Main Rounded Frame) */}
              <div className="pd-gallery-wrap">
                <div className="pd-thumbs-rail" aria-label="Product gallery thumbnails">
                  <button
                    type="button"
                    className="pd-thumb-nav"
                    onClick={handlePrevImg}
                    aria-label="Previous image"
                  >
                    <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M4 10l4-4 4 4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>

                  <div className="pd-thumbs-list">
                    {galleryImages.map((img, idx) => (
                      <button
                        key={img.src}
                        type="button"
                        className={`pd-thumb-btn ${activeImgIdx === idx ? 'is-active' : ''}`}
                        style={{ '--th-i': idx }}
                        onClick={() => handleSelectImg(idx)}
                        aria-label={`View image ${idx + 1}`}
                      >
                        <img
                          src={img.src}
                          alt={img.alt}
                          className={`pd-thumb-img ${img.isPouch ? 'is-pouch' : ''}`}
                        />
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    className="pd-thumb-nav"
                    onClick={handleNextImg}
                    aria-label="Next image"
                  >
                    <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M4 6l4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                </div>

                <div
                  className={`pd-gallery-stage ${activeGalleryItem.isPouch ? 'is-pouch-stage' : 'is-photo-stage'}`}
                  onMouseMove={handleStageMouseMove}
                  onMouseLeave={handleStageMouseLeave}
                >
                  {activeGalleryItem.isPouch && (
                    <div className="pd-gallery-pouch-backdrop" aria-hidden="true" />
                  )}
                  <div className="pd-gallery-spotlight" aria-hidden="true" />
                  <img
                    key={`${activeGalleryItem.src}-${activeImgIdx}`}
                    src={activeGalleryItem.src}
                    alt={activeGalleryItem.alt}
                    className={`pd-gallery-main-img ${activeGalleryItem.isPouch ? 'is-pouch' : 'is-photo'} dir-${slideDir}`}
                  />
                  <span className="pd-gallery-counter" aria-hidden="true">
                    {activeImgIdx + 1} / {galleryImages.length}
                  </span>
                </div>
              </div>

              {/* 2. Right Product Info & Buy Box */}
              <div key={`info-${product.id}`} className="pd-buy-col">
                <a
                  href="#pd-reviews-anchor"
                  className="pd-buyers-link"
                  onClick={jumpToReviews}
                >
                  20k+ Buyers | 1k+ Reviews
                </a>

                <h1 className="pd-buy-title">
                  <span>{product.title}</span>
                  <span>Sri Lanka – {product.subtitle}</span>
                </h1>

                <p className="pd-buy-desc">
                  Sobako {product.title} is a premium Sri Lankan traditional rice blend,
                  naturally nutritious and perfect for family meals, offering the authentic
                  aroma and flavor of heritage grains.
                </p>

                {/* Inline Rating + Wishlist + Share Row */}
                <div className="pd-rating-row pd-rating-with-utils">
                  <button
                    type="button"
                    className="pd-rating-trigger"
                    onClick={jumpToReviews}
                  >
                    <strong className="pd-rating-score">4.8</strong>
                    <span className="pd-rating-stars" aria-label="4.8 out of 5 stars">
                      ★★★★★
                    </span>
                    <span className="pd-rating-count">(1,042 Reviews)</span>
                  </button>
                  <span className="pd-rating-sep" aria-hidden="true">|</span>
                  <button
                    type="button"
                    className={`pd-wishlist-btn pd-util-btn ${isWishlisted ? 'is-wishlisted' : ''}`}
                    onClick={() => onToggleWishlist(product.id)}
                    aria-label="Toggle wishlist"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      width="17"
                      height="17"
                      fill={isWishlisted ? 'currentColor' : 'none'}
                      stroke="currentColor"
                      strokeWidth="1.75"
                    >
                      <path
                        d="M12 20.5C12 20.5 3.5 14.8 3.5 8.6C3.5 5.8 5.7 3.6 8.4 3.6C10.1 3.6 11.4 4.5 12 5.7C12.6 4.5 13.9 3.6 15.6 3.6C18.3 3.6 20.5 5.8 20.5 8.6C20.5 14.8 12 20.5 12 20.5Z"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span>Wishlist</span>
                  </button>
                  <button
                    type="button"
                    className="pd-util-btn pd-share-btn"
                    onClick={handleShare}
                    aria-label="Share product"
                  >
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                      <circle cx="18" cy="5" r="2.6" />
                      <circle cx="6" cy="12" r="2.6" />
                      <circle cx="18" cy="19" r="2.6" />
                      <path d="M8.3 10.8l7.4-4.6M8.3 13.2l7.4 4.6" strokeLinecap="round" />
                    </svg>
                    <span>{shareCopied ? 'Copied' : 'Share'}</span>
                  </button>
                </div>

                {/* Bold Green Price + Mintpay */}
                <div className="pd-buy-price-block">
                  <div className="pd-buy-price">LKR {product.price.toFixed(2)}</div>
                  <div className="pd-price-installment">
                    3 X Rs. {installment} with{' '}
                    <strong className="pd-mintpay-green">mintpay</strong>
                  </div>
                </div>

                {/* In Stock Badge */}
                <div className="pd-stock-badge">
                  <span className="pd-stock-check" aria-hidden="true">✓</span>
                  <span>{stockCount} in stock</span>
                </div>

                {/* Quantity + Add to Cart + Buy Now */}
                <div ref={buyActionsRef} className="pd-buy-actions">
                  <div className="pd-qty-stepper pd-buy-stepper" aria-label="Quantity selector">
                    <button
                      type="button"
                      className="pd-qty-btn"
                      onClick={() => setQty((q) => Math.max(1, q - 1))}
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>
                    <span className="pd-qty-value">{qty}</span>
                    <button
                      type="button"
                      className="pd-qty-btn"
                      onClick={() => setQty((q) => q + 1)}
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>

                  <button
                    type="button"
                    className={`pd-soft-cart-btn ${addedToCart ? 'is-added' : ''}`}
                    onClick={handleMainAddToCart}
                  >
                    {addedToCart ? (
                      <svg viewBox="0 0 20 20" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                        <path d="M4.5 10.5l3.5 3.5 7.5-7.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    ) : (
                      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
                        <path d="M3 4h2.5l2.2 10.2h10.6l2-7.2H6.5" strokeLinecap="round" strokeLinejoin="round" />
                        <circle cx="9.2" cy="18.5" r="1.4" fill="currentColor" stroke="none" />
                        <circle cx="17.2" cy="18.5" r="1.4" fill="currentColor" stroke="none" />
                      </svg>
                    )}
                    <span>{addedToCart ? 'Added' : 'Add to Cart'}</span>
                  </button>

                  <button
                    type="button"
                    className={`pd-solid-buy-btn ${buyNowFeedback ? 'is-active' : ''}`}
                    onClick={handleBuyNow}
                  >
                    <svg viewBox="0 0 20 20" width="15" height="15" fill="currentColor" aria-hidden="true">
                      <path d="M11.2 1.8L4 11h5l-1.2 7.2L16 9h-5l.2-7.2z" />
                    </svg>
                    <span>{buyNowFeedback ? 'Processing…' : 'Buy Now'}</span>
                  </button>
                </div>

                {/* Inline 3-Column Policies Strip Below Buttons */}
                <div className="pd-inline-policies">
                  <div className="pd-inline-policy">
                    <span className="pd-policy-icon" aria-hidden="true">
                      <svg viewBox="0 0 28 28" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.8">
                        <rect x="2.5" y="7" width="15" height="12" rx="1.8" />
                        <path d="M17.5 11h4.6l3.4 3.5V19h-8v-8z" strokeLinejoin="round" />
                        <circle cx="7.5" cy="20.5" r="2" fill="#f7f8f6" />
                        <circle cx="21" cy="20.5" r="2" fill="#f7f8f6" />
                      </svg>
                    </span>
                    <div>
                      <strong>Delivery</strong>
                      <span>Islandwide delivery in 2 – 4 working days.</span>
                    </div>
                  </div>

                  <div className="pd-inline-policy">
                    <span className="pd-policy-icon" aria-hidden="true">
                      <svg viewBox="0 0 28 28" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.8">
                        <path d="M14 4L23 8.8v10.4L14 24l-9-4.8V8.8L14 4z" strokeLinejoin="round" />
                        <path d="M5 8.8L14 13.5l9-4.7M14 13.5V24" strokeLinejoin="round" />
                      </svg>
                    </span>
                    <div>
                      <strong>Returns</strong>
                      <span>7-day return policy (T&amp;C apply).</span>
                    </div>
                  </div>

                  <div className="pd-inline-policy">
                    <span className="pd-policy-icon" aria-hidden="true">
                      <svg viewBox="0 0 28 28" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.8">
                        <path d="M14 3.5L22.5 7v6.8c0 5.3-3.6 9.3-8.5 10.7-4.9-1.4-8.5-5.4-8.5-10.7V7L14 3.5z" strokeLinejoin="round" />
                        <path d="M10.5 14l2.4 2.4 4.8-4.8" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    <div>
                      <strong>Secure Payment</strong>
                      <span>Multiple secure payment options.</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 3. Horizontal 5 Info Tabs + Active Tab Card */}
            <div className="pd-info-tabs-section">
              <div className="pd-info-tabs" role="tablist" aria-label="Product specifications">
                {INFO_TABS.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={activeInfoTab === tab.id}
                    className={`pd-info-tab-btn ${activeInfoTab === tab.id ? 'is-active' : ''}`}
                    onClick={() => setActiveInfoTab(tab.id)}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="pd-tab-panel-card" role="tabpanel">
                <div className="pd-tab-panel-copy">
                  {activeInfoTab === 'description' && (
                    <>
                      <h2 className="pd-tab-panel-heading">Product Description</h2>
                      <p className="pd-tab-panel-text">
                        A wholesome rice-based porridge blend made from carefully selected
                        Sri Lankan grains. Nourishing, naturally flavourful, and easy to
                        prepare — a perfect choice for a healthy and satisfying meal for the
                        whole family.
                      </p>
                    </>
                  )}

                  {activeInfoTab === 'nutrition' && (
                    <>
                      <h2 className="pd-tab-panel-heading">Nutritional Information</h2>
                      <div className="pd-tab-nutrition-grid">
                        <div><span>Energy</span><strong>76 kcal / serving</strong></div>
                        <div><span>Protein</span><strong>1.4 g</strong></div>
                        <div><span>Carbohydrate</span><strong>16.2 g</strong></div>
                        <div><span>Dietary Fibre</span><strong>0.6 g</strong></div>
                      </div>
                    </>
                  )}

                  {activeInfoTab === 'how-to-use' && (
                    <>
                      <h2 className="pd-tab-panel-heading">How to Use</h2>
                      <ol className="pd-tab-steps">
                        <li>Add 3 tablespoons (20 g) of porridge mix to 1 cup (250 ml) of water.</li>
                        <li>Stir well and cook over medium heat for 5–7 minutes until creamy.</li>
                        <li>Serve warm with Sri Lankan kithul jaggery or fresh coconut milk.</li>
                      </ol>
                    </>
                  )}

                  {activeInfoTab === 'ingredients' && (
                    <>
                      <h2 className="pd-tab-panel-heading">Ingredients</h2>
                      <p className="pd-tab-panel-text">
                        100% natural Sri Lankan heirloom rice, golden corn, and selected
                        traditional grains. Gluten free, no added preservatives, no artificial
                        colours or flavours.
                      </p>
                    </>
                  )}

                  {activeInfoTab === 'benefits' && (
                    <>
                      <h2 className="pd-tab-panel-heading">Key Benefits</h2>
                      <ul className="pd-benefits-list pd-benefits-two-col">
                        <li><span className="pd-benefit-tick" aria-hidden="true">✓</span><span>Rich in natural fibre</span></li>
                        <li><span className="pd-benefit-tick" aria-hidden="true">✓</span><span>Supports sustained energy</span></li>
                        <li><span className="pd-benefit-tick" aria-hidden="true">✓</span><span>Ideal for traditional recipes</span></li>
                        <li><span className="pd-benefit-tick" aria-hidden="true">✓</span><span>Naturally wholesome and nourishing</span></li>
                      </ul>
                    </>
                  )}
                </div>

                <div className="pd-tab-panel-visual" aria-hidden="true">
                  <img
                    src="/assets/recipe-featured-1.jpg"
                    alt=""
                    className="pd-tab-panel-img"
                    loading="lazy"
                  />
                  <div className="pd-tab-panel-fade" />
                </div>
              </div>
            </div>

            {/* 4. Horizontal Related Products Row (3 Cards) */}
            <div className="pd-rel-row-section">
              <div className="pd-rel-row-header">
                <h2 className="pd-rel-row-title">Related Products</h2>
              </div>

              <div className="pd-rel-row-grid">
                {relatedProducts.map((rel) => {
                  const relAdded = relatedAddedId === rel.id;
                  return (
                    <article
                      key={rel.id}
                      className="pd-rail-rel-item"
                      onClick={() => onSelectProduct(rel)}
                    >
                      <div className="pd-rail-rel-thumb">
                        <img src={rel.image} alt={rel.title} loading="lazy" />
                      </div>
                      <div className="pd-rail-rel-info">
                        <h3 className="pd-rail-rel-title">{rel.title}</h3>
                        <span className="pd-rail-rel-meta">{rel.meta}</span>
                        <span className="pd-rail-rel-price">
                          LKR {rel.price.toFixed(2)}
                        </span>
                      </div>
                      <button
                        type="button"
                        className={`pd-rail-cart-icon ${relAdded ? 'is-added' : ''}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleRelatedAddToCart(rel.id);
                        }}
                        aria-label={`Add ${rel.title} to cart`}
                        title="Add to cart"
                      >
                        {relAdded ? (
                          <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.3">
                            <path d="M4.5 10.5l3.5 3.5 7.5-7.5" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        ) : (
                          <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.9">
                            <path d="M3 4h2.5l2.2 10.2h10.6l2-7.2H6.5" strokeLinecap="round" strokeLinejoin="round" />
                            <circle cx="9.2" cy="18.5" r="1.4" fill="currentColor" stroke="none" />
                            <circle cx="17.2" cy="18.5" r="1.4" fill="currentColor" stroke="none" />
                          </svg>
                        )}
                      </button>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          2. Full-Width Centered Accordion Band (4 Items + Customer Reviews)
          ==================================================================== */}
      <section
        ref={accordionsRef}
        id="pd-reviews-anchor"
        className={`pd-accordions-section ${accordionsVisible ? 'is-visible' : ''}`}
        aria-label="Product Details and Customer Reviews"
      >
        <div className="pd-accordions-wrap">
          {accordions.map((item) => {
            const isOpen = openAccordionId === item.id;
            return (
              <div
                key={item.id}
                className={`pd-acc-item ${isOpen ? 'is-open' : ''}`}
              >
                <button
                  type="button"
                  className="pd-acc-trigger"
                  aria-expanded={isOpen}
                  onClick={() => setOpenAccordionId(isOpen ? null : item.id)}
                >
                  <span className="pd-acc-title">{item.title}</span>
                  <span className="pd-acc-icon" aria-hidden="true">
                    {isOpen ? '×' : '+'}
                  </span>
                </button>

                <div className="pd-acc-panel">
                  <div className="pd-acc-panel-inner">
                    {item.isReviews ? (
                      <div className="pd-reviews-wrap">
                        <div className="pd-reviews-list">
                          {SAMPLE_REVIEWS.map((rev) => {
                            const userVote = reviewVotes[rev.id];
                            return (
                              <article key={rev.id} className="pd-review-card">
                                <div className="pd-review-header">
                                  <strong className="pd-review-author">{rev.author}</strong>
                                  <span className="pd-review-dot">•</span>
                                  <span className="pd-review-date">{rev.date}</span>
                                </div>
                                <p className="pd-review-text">{rev.text}</p>
                                <div className="pd-review-bottom">
                                  <div className="pd-review-photos">
                                    {rev.photos.map((photo, pIdx) => (
                                      <img
                                        key={pIdx}
                                        src={photo}
                                        alt={`Customer photo ${pIdx + 1}`}
                                        className="pd-review-photo"
                                        loading="lazy"
                                      />
                                    ))}
                                  </div>

                                  <div className="pd-review-votes">
                                    <button
                                      type="button"
                                      className={`pd-vote-btn ${userVote === 'up' ? 'is-voted' : ''}`}
                                      onClick={() => handleVote(rev.id, 'up')}
                                      aria-label="Mark review helpful"
                                    >
                                      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.7">
                                        <path d="M7 10v10M14 9V5.5A2.5 2.5 0 0 0 11.5 3L7 10v10h10.28a2 2 0 0 0 1.98-1.7l1.1-7A2 2 0 0 0 18.38 9H14z" strokeLinecap="round" strokeLinejoin="round" />
                                      </svg>
                                    </button>
                                    <button
                                      type="button"
                                      className={`pd-vote-btn ${userVote === 'down' ? 'is-voted-down' : ''}`}
                                      onClick={() => handleVote(rev.id, 'down')}
                                      aria-label="Mark review not helpful"
                                    >
                                      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.7">
                                        <path d="M17 14V4M10 15v3.5A2.5 2.5 0 0 0 12.5 21L17 14V4H6.72a2 2 0 0 0-1.98 1.7l-1.1 7A2 2 0 0 0 5.62 15H10z" strokeLinecap="round" strokeLinejoin="round" />
                                      </svg>
                                    </button>
                                  </div>
                                </div>
                              </article>
                            );
                          })}
                        </div>

                        <div className="pd-reviews-footer">
                          <div className="pd-reviews-pagination" aria-label="Review pages">
                            <button
                              type="button"
                              className="pp-page-arrow"
                              onClick={() => setReviewPage((p) => Math.max(1, p - 1))}
                              aria-label="Previous reviews page"
                            >
                              ‹
                            </button>
                            {[1, 2, 3].map((num) => (
                              <button
                                key={num}
                                type="button"
                                className={`pp-page-num ${reviewPage === num ? 'is-active' : ''}`}
                                onClick={() => setReviewPage(num)}
                              >
                                {num}
                              </button>
                            ))}
                            <span className="pp-page-ellipsis">…</span>
                            <button
                              type="button"
                              className={`pp-page-num ${reviewPage === 7 ? 'is-active' : ''}`}
                              onClick={() => setReviewPage(7)}
                            >
                              7
                            </button>
                            <button
                              type="button"
                              className="pp-page-arrow is-accent"
                              onClick={() => setReviewPage((p) => (p >= 7 ? 1 : p + 1))}
                              aria-label="Next reviews page"
                            >
                              ›
                            </button>
                          </div>

                          <button type="button" className="pd-view-all-btn">
                            View All Reviews
                          </button>
                        </div>
                      </div>
                    ) : (
                      item.content
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ====================================================================
          3. Bottom Gift Banner ("TRADITIONAL GOODNESS, WRAPPED WITH LOVE.")
          ==================================================================== */}
      <section
        ref={bannerRef}
        className={`pd-gift-banner ${bannerVisible ? 'is-visible' : ''}`}
        aria-label="Sobako Gift Hamper"
      >
        <div className="pd-gift-banner-inner">
          <img
            src="/assets/products-banner-2.png"
            alt="Traditional Goodness Wrapped With Love — Sobako Gift Hamper"
            className="pd-gift-banner-img"
            loading="lazy"
          />
        </div>
      </section>
    </div>
  );
}
