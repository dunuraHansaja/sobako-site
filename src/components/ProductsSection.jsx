import React, { useState, useEffect, useRef } from 'react';

const PRODUCT_CATEGORIES = [
  {
    id: 'cat-1',
    tabLabel: 'Traditional Rice',
    badge: 'Heirloom Rice',
    title: 'Traditional Red Rice',
    description:
      'Sun-ripened Sri Lankan heirloom grains, unpolished to preserve natural bran fibre and aroma.',
    choicesText: '5 Authentic Choices',
    fanImages: [
      '/assets/pouch-cat-1.png',
      '/assets/pouch-cat-5.png',
      '/assets/pouch-cat-4.png',
    ],
    products: [
      {
        id: 'c1-p1',
        title: 'Batapolal Red Rice',
        subtitle: 'Unpolished Heirloom Grain',
        meta: '800g | 12 servings',
        price: 'LKR 980.00',
        image: '/assets/pouch-cat-1.png',
      },
      {
        id: 'c1-p2',
        title: 'Suwandel Fragrant Rice',
        subtitle: 'Aromatic White Heritage',
        meta: '800g | 12 servings',
        price: 'LKR 1,050.00',
        image: '/assets/pouch-cat-5.png',
      },
      {
        id: 'c1-p3',
        title: 'Kalu Heenati Rice',
        subtitle: 'Antioxidant Whole Grain',
        meta: '800g | 12 servings',
        price: 'LKR 1,120.00',
        image: '/assets/pouch-cat-4.png',
      },
      {
        id: 'c1-p4',
        title: 'Madathawalu Red Rice',
        subtitle: 'Classic Family Staple',
        meta: '800g | 12 servings',
        price: 'LKR 960.00',
        image: '/assets/pouch-cat-2.png',
      },
      {
        id: 'c1-p5',
        title: 'Kuruluthuda Red Rice',
        subtitle: 'Rich Nutty Heritage Grain',
        meta: '800g | 12 servings',
        price: 'LKR 1,090.00',
        image: '/assets/pouch-cat-3.png',
      },
    ],
  },
  {
    id: 'cat-2',
    tabLabel: 'Rice Porridge',
    badge: 'Porridge',
    title: 'Traditional Rice Porridge',
    description:
      'Wholesome Sri Lankan breakfast porridges crafted with heritage rice—ready in five minutes.',
    choicesText: '5 Authentic Choices',
    fanImages: [
      '/assets/pouch-cat-2.png',
      '/assets/pouch-cat-1.png',
      '/assets/pouch-cat-5.png',
    ],
    products: [
      {
        id: 'c2-p1',
        title: 'Corn & Rice Porridge',
        subtitle: 'Creamy Morning Blend',
        meta: '200g | 10 servings',
        price: 'LKR 495.00',
        image: '/assets/pouch-cat-2.png',
      },
      {
        id: 'c2-p2',
        title: 'Red Rice Heritage Porridge',
        subtitle: 'Nutritious Red Rice Mix',
        meta: '200g | 10 servings',
        price: 'LKR 520.00',
        image: '/assets/pouch-cat-1.png',
      },
      {
        id: 'c2-p3',
        title: 'Kalu Heenati Porridge',
        subtitle: 'Slow-Release Energy',
        meta: '200g | 10 servings',
        price: 'LKR 560.00',
        image: '/assets/pouch-cat-4.png',
      },
      {
        id: 'c2-p4',
        title: 'Golden Grain Porridge',
        subtitle: 'Millet & Heirloom Rice',
        meta: '200g | 10 servings',
        price: 'LKR 540.00',
        image: '/assets/pouch-cat-5.png',
      },
      {
        id: 'c2-p5',
        title: 'Suwandel Milk Porridge',
        subtitle: 'Fragrant Everyday Blend',
        meta: '200g | 10 servings',
        price: 'LKR 530.00',
        image: '/assets/pouch-cat-3.png',
      },
    ],
  },
  {
    id: 'cat-3',
    tabLabel: 'Herbal Kenda',
    badge: 'Herbal',
    title: 'Herbal Rice Porridge',
    description:
      'Authentic village-style kola kenda blended with real Sri Lankan botanical leaves and rice.',
    choicesText: '5 Authentic Choices',
    fanImages: [
      '/assets/pouch-cat-3.png',
      '/assets/pouch-cat-2.png',
      '/assets/pouch-cat-4.png',
    ],
    products: [
      {
        id: 'c3-p1',
        title: 'Heenbovitiya Herbal Kenda',
        subtitle: 'Restorative Botanical Mix',
        meta: '200g | 10 servings',
        price: 'LKR 540.00',
        image: '/assets/pouch-cat-3.png',
      },
      {
        id: 'c3-p2',
        title: 'Gotukola Green Porridge',
        subtitle: 'Fresh Leaf Herbal Blend',
        meta: '200g | 10 servings',
        price: 'LKR 510.00',
        image: '/assets/pouch-cat-2.png',
      },
      {
        id: 'c3-p3',
        title: 'Polpala Wellness Kenda',
        subtitle: 'Traditional Cooling Herbs',
        meta: '200g | 10 servings',
        price: 'LKR 530.00',
        image: '/assets/pouch-cat-4.png',
      },
      {
        id: 'c3-p4',
        title: 'Hathawariya Tonic Mix',
        subtitle: 'Ayurvedic Morning Bowl',
        meta: '200g | 10 servings',
        price: 'LKR 550.00',
        image: '/assets/pouch-cat-1.png',
      },
      {
        id: 'c3-p5',
        title: 'Welpenela Herbal Blend',
        subtitle: 'Gentle Daily Recovery',
        meta: '200g | 10 servings',
        price: 'LKR 545.00',
        image: '/assets/pouch-cat-5.png',
      },
    ],
  },
  {
    id: 'cat-4',
    tabLabel: 'Rice Flours',
    badge: 'Flour',
    title: 'Stone-Milled Rice Flours',
    description:
      'Finely stone-milled from roasted and raw heirloom rice varieties for string hoppers and baking.',
    choicesText: '5 Authentic Choices',
    fanImages: [
      '/assets/pouch-cat-4.png',
      '/assets/pouch-cat-1.png',
      '/assets/pouch-cat-5.png',
    ],
    products: [
      {
        id: 'c4-p1',
        title: 'Roasted Red Rice Flour',
        subtitle: 'Stone-Milled Heirloom',
        meta: '400g | Family Pack',
        price: 'LKR 620.00',
        image: '/assets/pouch-cat-1.png',
      },
      {
        id: 'c4-p2',
        title: 'Kurakkan Millet Flour',
        subtitle: 'Whole Finger Millet',
        meta: '400g | Family Pack',
        price: 'LKR 590.00',
        image: '/assets/pouch-cat-4.png',
      },
      {
        id: 'c4-p3',
        title: 'White Suwandel Flour',
        subtitle: 'For Soft String Hoppers',
        meta: '400g | Family Pack',
        price: 'LKR 560.00',
        image: '/assets/pouch-cat-5.png',
      },
      {
        id: 'c4-p4',
        title: 'Heenati Pittu Flour',
        subtitle: 'Coarse Heritage Grind',
        meta: '400g | Family Pack',
        price: 'LKR 610.00',
        image: '/assets/pouch-cat-2.png',
      },
      {
        id: 'c4-p5',
        title: 'Unroasted Hopper Flour',
        subtitle: 'Silky Traditional Batter',
        meta: '400g | Family Pack',
        price: 'LKR 580.00',
        image: '/assets/pouch-cat-3.png',
      },
    ],
  },
  {
    id: 'cat-5',
    tabLabel: 'Rice Pasta',
    badge: 'Pasta',
    title: 'Artisan Rice Pasta',
    description:
      'Naturally gluten-free pasta infused with Sri Lankan moringa, butterfly pea, and golden corn.',
    choicesText: '5 Authentic Choices',
    fanImages: [
      '/assets/pouch-cat-5.png',
      '/assets/pouch-cat-3.png',
      '/assets/pouch-cat-2.png',
    ],
    products: [
      {
        id: 'c5-p1',
        title: 'Moringa Rice Pasta',
        subtitle: 'Green Superfood Fusilli',
        meta: '400g | 6 servings',
        price: 'LKR 750.00',
        image: '/assets/pouch-cat-3.png',
      },
      {
        id: 'c5-p2',
        title: 'Butterfly Pea Pasta',
        subtitle: 'Natural Blue Infusion',
        meta: '400g | 6 servings',
        price: 'LKR 780.00',
        image: '/assets/pouch-cat-4.png',
      },
      {
        id: 'c5-p3',
        title: 'Golden Corn Pasta',
        subtitle: 'Wholesome Corn & Rice',
        meta: '400g | 6 servings',
        price: 'LKR 720.00',
        image: '/assets/pouch-cat-5.png',
      },
      {
        id: 'c5-p4',
        title: 'Kurakkan Penne Pasta',
        subtitle: 'High-Fibre Millet Blend',
        meta: '400g | 6 servings',
        price: 'LKR 760.00',
        image: '/assets/pouch-cat-1.png',
      },
      {
        id: 'c5-p5',
        title: 'Red Rice Macaroni',
        subtitle: 'Kids’ Favourite Whole Grain',
        meta: '400g | 6 servings',
        price: 'LKR 740.00',
        image: '/assets/pouch-cat-2.png',
      },
    ],
  },
];

function getVisibleCardsCount() {
  if (typeof window === 'undefined') return 3;
  if (window.innerWidth <= 640) return 1;
  if (window.innerWidth <= 1024) return 2;
  return 3;
}

export default function ProductsSection({ onOpenProducts }) {
  const [activeCategoryIdx, setActiveCategoryIdx] = useState(0);
  const [carouselIdx, setCarouselIdx] = useState(0);
  const [visibleCount, setVisibleCount] = useState(getVisibleCardsCount);
  const [isPaused, setIsPaused] = useState(false);
  const [isSwitching, setIsSwitching] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [wishlistedIds, setWishlistedIds] = useState([]);
  const [cartAddedId, setCartAddedId] = useState(null);
  const sectionRef = useRef(null);

  const currentCategory = PRODUCT_CATEGORIES[activeCategoryIdx];
  const maxCarouselIdx = Math.max(0, currentCategory.products.length - visibleCount);

  useEffect(() => {
    const onResize = () => {
      const nextCount = getVisibleCardsCount();
      setVisibleCount(nextCount);
      setCarouselIdx((prev) =>
        Math.min(prev, Math.max(0, currentCategory.products.length - nextCount))
      );
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [currentCategory.products.length]);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.14 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Auto-advance single-line product carousel smoothly every 4.8s
  useEffect(() => {
    if (isPaused || maxCarouselIdx === 0) return undefined;
    const timer = setInterval(() => {
      setCarouselIdx((prev) => (prev >= maxCarouselIdx ? 0 : prev + 1));
    }, 4800);
    return () => clearInterval(timer);
  }, [isPaused, maxCarouselIdx]);

  const handleSelectCategory = (idx) => {
    if (idx === activeCategoryIdx || isSwitching) return;
    setIsSwitching(true);
    setTimeout(() => {
      setActiveCategoryIdx(idx);
      setCarouselIdx(0);
      setIsSwitching(false);
    }, 160);
  };

  const handlePrevSlide = () => {
    setCarouselIdx((prev) => (prev <= 0 ? maxCarouselIdx : prev - 1));
  };

  const handleNextSlide = () => {
    setCarouselIdx((prev) => (prev >= maxCarouselIdx ? 0 : prev + 1));
  };

  const toggleWishlist = (id) => {
    setWishlistedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const triggerCartFeedback = (id) => {
    setCartAddedId(id);
    setTimeout(() => {
      setCartAddedId((curr) => (curr === id ? null : curr));
    }, 950);
  };

  return (
    <section
      ref={sectionRef}
      className={`products-section ${isVisible ? 'is-visible' : ''}`}
      id="products"
      aria-label="Sobako Traditional Rice Products"
    >
      <div className="products-container">
        {/* Top Header + Horizontal Category Filter Tabs */}
        <header className="products-header">
          <h2 className="products-heading">
            <span>
              The <em className="products-heading-highlight">goodness</em> of Sri Lankan
            </span>
            <span>traditional rice, for your family.</span>
          </h2>
          <p className="products-subheading">
            Carefully selected rice varieties, naturally nutritious and full of authentic flavour.
          </p>

          <div className="products-tabs-bar" role="tablist" aria-label="Product Categories">
            {PRODUCT_CATEGORIES.map((cat, idx) => {
              const isActive = idx === activeCategoryIdx;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`products-tab-pill ${isActive ? 'is-active' : ''}`}
                  onClick={() => handleSelectCategory(idx)}
                >
                  {cat.tabLabel}
                </button>
              );
            })}
          </div>
        </header>

        {/* Compact Left Dark-Brown Banner + Single-Line Right Product Carousel */}
        <div
          className="products-showcase-layout"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Compact Left Dark-Brown Category Card */}
          <aside className="category-banner-card">
            <img
              src="/assets/raksha-mask.png"
              alt=""
              aria-hidden="true"
              className="banner-raksha-bg"
            />

            <div className={`banner-top-meta ${isSwitching ? 'is-switching' : ''}`}>
              <span className="banner-choices-pill">{currentCategory.choicesText}</span>
            </div>

            <div className={`banner-pouches-fan ${isSwitching ? 'is-switching' : ''}`} aria-hidden="true">
              {currentCategory.fanImages.map((imgSrc, fanIdx) => (
                <div
                  key={`${currentCategory.id}-fan-${fanIdx}`}
                  className={`fan-pouch-item fan-pos-${fanIdx + 1}`}
                >
                  <img src={imgSrc} alt="" className="fan-pouch-img" />
                </div>
              ))}
            </div>

            <div className={`banner-text-content ${isSwitching ? 'is-switching' : ''}`}>
              <h3 className="banner-title">{currentCategory.title}</h3>
              <p className="banner-desc">{currentCategory.description}</p>

              <a
                href="#products-page"
                className="btn-explore-heritage"
                onClick={(e) => {
                  if (onOpenProducts) {
                    e.preventDefault();
                    onOpenProducts();
                  }
                }}
              >
                <span>Explore Our Heritage</span>
                <svg
                  className="arrow-icon"
                  viewBox="0 0 20 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M4.5 10H15.5M15.5 10L11 5.5M15.5 10L11 14.5"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </div>
          </aside>

          {/* Right Single-Line Product Carousel */}
          <div className="products-carousel-col">
            <div className={`products-carousel-viewport ${isSwitching ? 'is-switching' : ''}`}>
              <div
                className="products-carousel-track"
                style={{
                  '--visible-count': visibleCount,
                  transform: `translateX(-${carouselIdx * (100 / visibleCount)}%)`,
                }}
              >
                {currentCategory.products.map((product) => {
                  const isWishlisted = wishlistedIds.includes(product.id);
                  const isAdded = cartAddedId === product.id;

                  return (
                    <div key={product.id} className="products-carousel-slide">
                      <article
                        className="product-card"
                        onClick={() => onOpenProducts && onOpenProducts()}
                      >
                        <div className="product-card-top">
                          <span className="product-badge">{currentCategory.badge}</span>
                        </div>

                        <div className="product-image-wrap">
                          <img
                            src={product.image}
                            alt={product.title}
                            className="product-pouch-img"
                            loading="lazy"
                          />
                        </div>

                        <div className="product-card-body">
                          <h3 className="product-title">{product.title}</h3>
                          <p className="product-subtitle">{product.subtitle}</p>

                          <div className="product-card-footer">
                            <div className="product-price-block">
                              <span className="product-meta">{product.meta}</span>
                              <span className="product-price">{product.price}</span>
                            </div>

                            <div className="product-card-actions">
                              <button
                                type="button"
                                className={`product-action-btn ${isAdded ? 'is-added' : ''}`}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  triggerCartFeedback(product.id);
                                }}
                                aria-label="Add to cart"
                                title="Add to cart"
                              >
                                {isAdded ? (
                                  <svg
                                    viewBox="0 0 24 24"
                                    width="18"
                                    height="18"
                                    fill="none"
                                    stroke="#0d6835"
                                    strokeWidth="2.3"
                                  >
                                    <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                                  </svg>
                                ) : (
                                  <svg
                                    viewBox="0 0 26 24"
                                    width="20"
                                    height="18"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                  >
                                    <path
                                      d="M2 3.5H4.6L6.8 14.5H18.4L20.4 7H6"
                                      stroke="currentColor"
                                      strokeWidth="1.5"
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                    />
                                    <circle cx="8.2" cy="18.5" r="1.4" fill="currentColor" />
                                    <circle cx="17" cy="18.5" r="1.4" fill="currentColor" />
                                    <circle cx="20.5" cy="5.5" r="4.2" fill="#3a2518" />
                                    <path
                                      d="M20.5 3.6V7.4M18.6 5.5H22.4"
                                      stroke="#ffffff"
                                      strokeWidth="1.3"
                                      strokeLinecap="round"
                                    />
                                  </svg>
                                )}
                              </button>

                              <button
                                type="button"
                                className={`product-action-btn ${isWishlisted ? 'is-wishlisted' : ''}`}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  toggleWishlist(product.id);
                                }}
                                aria-label="Add to wishlist"
                                title="Add to wishlist"
                              >
                                <svg
                                  viewBox="0 0 24 24"
                                  width="17"
                                  height="17"
                                  fill={isWishlisted ? 'currentColor' : 'none'}
                                  xmlns="http://www.w3.org/2000/svg"
                                >
                                  <path
                                    d="M12 20.5C12 20.5 3.5 14.8 3.5 8.6C3.5 5.8 5.7 3.6 8.4 3.6C10.1 3.6 11.4 4.5 12 5.7C12.6 4.5 13.9 3.6 15.6 3.6C18.3 3.6 20.5 5.8 20.5 8.6C20.5 14.8 12 20.5 12 20.5Z"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  />
                                </svg>
                              </button>
                            </div>
                          </div>
                        </div>
                      </article>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Carousel Controls Bar (Dots + Prev/Next Arrows) */}
            <div className="products-carousel-controls">
              <div className="products-carousel-dots" role="tablist" aria-label="Product carousel slides">
                {Array.from({ length: maxCarouselIdx + 1 }, (_, dotIdx) => (
                  <button
                    key={dotIdx}
                    type="button"
                    role="tab"
                    aria-selected={carouselIdx === dotIdx}
                    aria-label={`Slide ${dotIdx + 1}`}
                    className={`products-carousel-dot ${carouselIdx === dotIdx ? 'is-active' : ''}`}
                    onClick={() => setCarouselIdx(dotIdx)}
                  />
                ))}
              </div>

              <div className="products-carousel-arrows">
                <button
                  type="button"
                  className="products-arrow-btn"
                  onClick={handlePrevSlide}
                  aria-label="Previous products"
                >
                  <svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M10 3.5L5.5 8 10 12.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
                <button
                  type="button"
                  className="products-arrow-btn"
                  onClick={handleNextSlide}
                  aria-label="Next products"
                >
                  <svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M6 3.5L10.5 8 6 12.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
