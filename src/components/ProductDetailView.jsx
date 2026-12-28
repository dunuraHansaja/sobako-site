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

export default function ProductDetailView({
  product,
  allProducts,
  wishlistIds,
  onToggleWishlist,
  onSelectProduct,
  onBackToProducts,
}) {
  const [qty, setQty] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);
  const [relatedQtys, setRelatedQtys] = useState({});
  const [relatedAddedId, setRelatedAddedId] = useState(null);
  // Match reference Image 1 & 3: 4th accordion ('1k+ Reviews') open by default
  const [openAccordionId, setOpenAccordionId] = useState('reviews');
  const [reviewPage, setReviewPage] = useState(1);
  const [reviewVotes, setReviewVotes] = useState({});
  const [accordionsVisible, setAccordionsVisible] = useState(false);
  const [bannerVisible, setBannerVisible] = useState(false);

  const accordionsRef = useRef(null);
  const bannerRef = useRef(null);

  // Reset quantity & scroll cleanly when switching products
  useEffect(() => {
    setQty(1);
    setAddedToCart(false);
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
        { threshold: 0.14 }
      );
      obs.observe(ref.current);
      return obs;
    };
    const obs1 = observe(accordionsRef, setAccordionsVisible);
    const obs2 = observe(bannerRef, setBannerVisible);
    return () => {
      if (obs1) obs1.disconnect();
      if (obs2) obs2.disconnect();
    };
  }, []);

  const isWishlisted = wishlistIds.includes(product.id);
  const installment = (product.price / 3).toFixed(2);
  const stockCount = product.stock || 594;

  // Build 5 related products (excluding current product)
  const relatedProducts = allProducts.filter((p) => p.id !== product.id).slice(0, 5);

  const handleMainAddToCart = () => {
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 1400);
  };

  const getRelatedQty = (id) => relatedQtys[id] || 1;
  const updateRelatedQty = (id, delta) => {
    setRelatedQtys((prev) => ({
      ...prev,
      [id]: Math.max(1, (prev[id] || 1) + delta),
    }));
  };

  const handleRelatedAddToCart = (id) => {
    setRelatedAddedId(id);
    setTimeout(() => {
      setRelatedAddedId((curr) => (curr === id ? null : curr));
    }, 1200);
  };

  const toggleAccordion = (id) => {
    setOpenAccordionId((prev) => (prev === id ? null : id));
  };

  const jumpToReviews = (e) => {
    e.preventDefault();
    setOpenAccordionId('reviews');
    setTimeout(() => {
      if (accordionsRef.current) {
        accordionsRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 60);
  };

  const handleVote = (reviewId, type) => {
    setReviewVotes((prev) => ({
      ...prev,
      [reviewId]: prev[reviewId] === type ? null : type,
    }));
  };

  const accordionItems = [
    {
      id: 'about',
      title: `About Sobako ${product.title}`,
      content: (
        <div className="pd-acc-rich">
          <p>
            Sobako {product.title} is crafted from carefully selected Sri Lankan heirloom grains
            harvested by partner farming communities. Unpolished and gently processed to preserve
            natural bran fiber, essential minerals, and authentic island aroma, every pack is
            100% free from artificial preservatives, colours, or additives.
          </p>
          <ul className="pd-acc-bullets">
            <li>100% Sri Lankan traditional heritage grain sourcing</li>
            <li>Certified under ISO 22000:2018, HACCP, USDA Organic &amp; JAS Organic</li>
            <li>Pack Size: {product.meta} · Naturally Gluten-Free</li>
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
      {/* ====================================================================
          1. Top Split Showcase: Sticky Left Product Image + Scrolling Right Info
          ==================================================================== */}
      <section className="pd-hero-section" aria-label={product.title}>
        <div className="pd-container">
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

          <div className="pd-hero-grid">
            {/* Left Column: Static / Sticky Product Image */}
            <div className="pd-sticky-media">
              <div key={product.id} className="pd-media-stage">
                <div className="pd-media-glow" aria-hidden="true" />
                <img
                  src="/assets/pouch-detail-hd.png"
                  alt={product.title}
                  className="pd-main-img"
                />
              </div>
            </div>

            {/* Right Column: Scrollable Product Details & Related Products */}
            <div key={`info-${product.id}`} className="pd-info-col">
              <a
                href="#pd-reviews-anchor"
                className="pd-buyers-link"
                onClick={jumpToReviews}
              >
                20k+ Buyers | 1k+ Reviews
              </a>

              <h1 className="pd-title">
                <span>{product.title}</span>
                <span>Sri Lanka – {product.subtitle}</span>
              </h1>

              <p className="pd-description">
                Sobako {product.title} is a premium Sri Lankan traditional rice blend, naturally
                nutritious and perfect for family meals, offering the authentic aroma and flavor
                of heritage grains.
              </p>

              <div className="pd-price-block">
                <div className="pd-price-main">{product.price} LKR</div>
                <div className="pd-price-installment">
                  3 X Rs. {installment} with <strong>mintpay</strong>
                </div>
              </div>

              <div className="pd-stock-line">{stockCount} in stock</div>

              <div className="pd-purchase-row">
                <div className="pd-qty-stepper" aria-label="Quantity selector">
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
                  className={`pd-add-cart-btn ${addedToCart ? 'is-added' : ''}`}
                  onClick={handleMainAddToCart}
                >
                  <span>{addedToCart ? 'Added to Cart' : 'Add to Cart'}</span>
                  {addedToCart ? (
                    <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                      <path d="M4.5 10.5l3.5 3.5 7.5-7.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  ) : (
                    <svg className="arrow-icon" viewBox="0 0 20 20" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                      <path d="M4.5 10H15.5M15.5 10L11 5.5M15.5 10L11 14.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </button>

                <button
                  type="button"
                  className={`pd-wishlist-btn ${isWishlisted ? 'is-wishlisted' : ''}`}
                  onClick={() => onToggleWishlist(product.id)}
                  aria-label="Toggle wishlist"
                  title="Wishlist"
                >
                  <svg
                    viewBox="0 0 24 24"
                    width="20"
                    height="20"
                    fill={isWishlisted ? 'currentColor' : 'none'}
                    stroke="currentColor"
                    strokeWidth="1.6"
                  >
                    <path
                      d="M12 20.5C12 20.5 3.5 14.8 3.5 8.6C3.5 5.8 5.7 3.6 8.4 3.6C10.1 3.6 11.4 4.5 12 5.7C12.6 4.5 13.9 3.6 15.6 3.6C18.3 3.6 20.5 5.8 20.5 8.6C20.5 14.8 12 20.5 12 20.5Z"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </div>

              {/* Related Products Stack (5 items inside soft rounded container) */}
              <div className="pd-related-box">
                <h2 className="pd-related-heading">Related Products</h2>

                <div className="pd-related-list">
                  {relatedProducts.map((rel, idx) => {
                    const relQty = getRelatedQty(rel.id);
                    const relAdded = relatedAddedId === rel.id;
                    const relInstallment = (rel.price / 3).toFixed(2);

                    return (
                      <div
                        key={rel.id}
                        className="pd-related-item"
                        style={{ '--rel-i': idx }}
                      >
                        <button
                          type="button"
                          className="pd-related-thumb-btn"
                          onClick={() => onSelectProduct(rel)}
                          aria-label={`View ${rel.title}`}
                        >
                          <img src={rel.image} alt={rel.title} className="pd-related-thumb" />
                        </button>

                        <div
                          className="pd-related-meta"
                          onClick={() => onSelectProduct(rel)}
                          role="button"
                          tabIndex={0}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              onSelectProduct(rel);
                            }
                          }}
                        >
                          <h3 className="pd-related-title">{rel.title}</h3>
                          <p className="pd-related-sub">Sri Lanka – {rel.subtitle}</p>
                          <span className="pd-related-pack">{rel.meta}</span>
                          <span className="pd-related-price">LKR {rel.price.toFixed(2)}</span>
                          <span className="pd-related-inst">
                            3 X Rs. {relInstallment} with <strong>mintpay</strong>
                          </span>
                        </div>

                        <div className="pd-related-controls">
                          <div className="pd-qty-stepper pd-qty-stepper--sm">
                            <button
                              type="button"
                              className="pd-qty-btn"
                              onClick={() => updateRelatedQty(rel.id, -1)}
                              aria-label={`Decrease quantity for ${rel.title}`}
                            >
                              −
                            </button>
                            <span className="pd-qty-value">{relQty}</span>
                            <button
                              type="button"
                              className="pd-qty-btn"
                              onClick={() => updateRelatedQty(rel.id, 1)}
                              aria-label={`Increase quantity for ${rel.title}`}
                            >
                              +
                            </button>
                          </div>

                          <button
                            type="button"
                            className={`pd-related-add-btn ${relAdded ? 'is-added' : ''}`}
                            onClick={() => handleRelatedAddToCart(rel.id)}
                          >
                            {relAdded ? 'Added ✓' : 'Add to cart'}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          2. Centered Product Accordion & Customer Reviews (Image 1 & Image 3)
          ==================================================================== */}
      <section
        id="pd-reviews-anchor"
        ref={accordionsRef}
        className={`pd-accordions-section ${accordionsVisible ? 'is-visible' : ''}`}
        aria-label="Product Details and Customer Reviews"
      >
        <div className="pd-accordions-wrap">
          {accordionItems.map((item) => {
            const isOpen = openAccordionId === item.id;
            return (
              <div key={item.id} className={`pd-acc-item ${isOpen ? 'is-open' : ''}`}>
                <button
                  type="button"
                  className="pd-acc-trigger"
                  aria-expanded={isOpen}
                  onClick={() => toggleAccordion(item.id)}
                >
                  <span className="pd-acc-title">{item.title}</span>
                  <span className="pd-acc-icon" aria-hidden="true">
                    <svg viewBox="0 0 20 20" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.7">
                      <path d="M10 4V16M4 10H16" strokeLinecap="round" />
                    </svg>
                  </span>
                </button>

                <div className="pd-acc-panel">
                  <div className="pd-acc-panel-inner">
                    {item.isReviews ? (
                      <div className="pd-reviews-wrap">
                        <div className="pd-reviews-list">
                          {SAMPLE_REVIEWS.map((rev) => {
                            const vote = reviewVotes[rev.id];
                            return (
                              <article key={rev.id} className="pd-review-card">
                                <div className="pd-review-header">
                                  <span className="pd-review-author">{rev.author}</span>
                                  <span className="pd-review-dot">·</span>
                                  <span className="pd-review-date">{rev.date}</span>
                                </div>

                                <p className="pd-review-text">{rev.text}</p>

                                <div className="pd-review-bottom">
                                  {rev.photos.length > 0 ? (
                                    <div className="pd-review-photos">
                                      {rev.photos.map((photoSrc, pIdx) => (
                                        <img
                                          key={pIdx}
                                          src={photoSrc}
                                          alt="Customer meal photo"
                                          className="pd-review-photo"
                                          loading="lazy"
                                        />
                                      ))}
                                    </div>
                                  ) : (
                                    <div />
                                  )}

                                  <div className="pd-review-votes">
                                    <button
                                      type="button"
                                      className={`pd-vote-btn ${vote === 'up' ? 'is-voted' : ''}`}
                                      onClick={() => handleVote(rev.id, 'up')}
                                      aria-label="Helpful review"
                                      title="Helpful"
                                    >
                                      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6">
                                        <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3" strokeLinecap="round" strokeLinejoin="round" />
                                      </svg>
                                    </button>
                                    <button
                                      type="button"
                                      className={`pd-vote-btn ${vote === 'down' ? 'is-voted-down' : ''}`}
                                      onClick={() => handleVote(rev.id, 'down')}
                                      aria-label="Not helpful"
                                      title="Not helpful"
                                    >
                                      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6">
                                        <path d="M10 15v4a3 3 0 0 0 3 3l4-9V2H5.72a2 2 0 0 0-2 1.7l-1.38 9a2 2 0 0 0 2 2.3zm7-13h2.67A2.31 2.31 0 0 1 22 4v7a2.31 2.31 0 0 1-2.33 2H17" strokeLinecap="round" strokeLinejoin="round" />
                                      </svg>
                                    </button>
                                  </div>
                                </div>
                              </article>
                            );
                          })}
                        </div>

                        {/* Reviews Pagination + View All Reviews Button */}
                        <div className="pd-reviews-footer">
                          <nav className="pd-reviews-pagination" aria-label="Review pages">
                            <button
                              type="button"
                              className="pp-page-arrow"
                              disabled={reviewPage === 1}
                              onClick={() => setReviewPage((p) => Math.max(1, p - 1))}
                              aria-label="Previous review page"
                            >
                              <svg viewBox="0 0 14 16" width="9" height="10" aria-hidden="true">
                                <path d="M2 8L12 1.5V14.5L2 8Z" fill="currentColor" />
                              </svg>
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
                            <span className="bp-page-ellipsis">…</span>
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
                              disabled={reviewPage === 7}
                              onClick={() => setReviewPage((p) => (p === 3 ? 7 : Math.min(7, p + 1)))}
                              aria-label="Next review page"
                            >
                              <svg viewBox="0 0 14 16" width="9" height="10" aria-hidden="true">
                                <path d="M12 8L2 14.5V1.5L12 8Z" fill="currentColor" />
                              </svg>
                            </button>
                          </nav>

                          <button
                            type="button"
                            className="pd-view-all-btn"
                            onClick={() => setReviewPage(1)}
                          >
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
        aria-label="Traditional Goodness Wrapped With Love"
      >
        <div className="pd-gift-banner-inner">
          <img
            src="/assets/products-banner-2.png"
            alt="Traditional Goodness Wrapped With Love — Build Your Sobako Hamper"
            className="pd-gift-banner-img"
            loading="lazy"
          />
        </div>
      </section>
    </div>
  );
}
