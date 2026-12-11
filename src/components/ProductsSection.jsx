import React, { useState, useEffect, useRef } from 'react';

const PRODUCT_CATEGORIES = [
  {
    id: 'cat-1',
    badge: 'Porridge',
    bannerTitleLine1: 'Traditional',
    bannerTitleLine2: 'Red Rice Blend',
    choicesText: '5 Authentic Choices',
    pouchImage: '/assets/pouch-cat-1.png',
    fanImages: [
      '/assets/pouch-cat-1.png',
      '/assets/pouch-cat-2.png',
      '/assets/pouch-cat-1.png',
      '/assets/pouch-cat-5.png',
      '/assets/pouch-cat-1.png',
    ],
    products: [
      {
        id: 'c1-p1',
        title: 'Rice Mix Porridge Sri Lanka',
        subtitle: 'Nutritious Rice Blend',
        meta: '200g | 10 servings',
        price: 'LKR 495.00',
        image: '/assets/pouch-cat-1.png',
      },
      {
        id: 'c1-p2',
        title: 'Rice Mix Porridge Sri Lanka',
        subtitle: 'Nutritious Rice Blend',
        meta: '200g | 10 servings',
        price: 'LKR 495.00',
        image: '/assets/pouch-cat-1.png',
      },
      {
        id: 'c1-p3',
        title: 'Rice Mix Porridge Sri Lanka',
        subtitle: 'Nutritious Rice Blend',
        meta: '200g | 10 servings',
        price: 'LKR 495.00',
        image: '/assets/pouch-cat-1.png',
      },
      {
        id: 'c1-p4',
        title: 'Rice Mix Porridge Sri Lanka',
        subtitle: 'Nutritious Rice Blend',
        meta: '200g | 10 servings',
        price: 'LKR 495.00',
        image: '/assets/pouch-cat-1.png',
      },
    ],
  },
  {
    id: 'cat-2',
    badge: 'Porridge',
    bannerTitleLine1: 'Traditional',
    bannerTitleLine2: 'Rice Porridge',
    choicesText: '5 Authentic Choices',
    pouchImage: '/assets/pouch-cat-2.png',
    fanImages: [
      '/assets/pouch-cat-2.png',
      '/assets/pouch-cat-2.png',
      '/assets/pouch-cat-2.png',
      '/assets/pouch-cat-2.png',
      '/assets/pouch-cat-2.png',
    ],
    products: [
      {
        id: 'c2-p1',
        title: 'Rice Mix Porridge Sri Lanka',
        subtitle: 'Nutritious Rice Blend',
        meta: '200g | 10 servings',
        price: 'LKR 495.00',
        image: '/assets/pouch-cat-2.png',
      },
      {
        id: 'c2-p2',
        title: 'Rice Mix Porridge Sri Lanka',
        subtitle: 'Nutritious Rice Blend',
        meta: '200g | 10 servings',
        price: 'LKR 495.00',
        image: '/assets/pouch-cat-2.png',
      },
      {
        id: 'c2-p3',
        title: 'Rice Mix Porridge Sri Lanka',
        subtitle: 'Nutritious Rice Blend',
        meta: '200g | 10 servings',
        price: 'LKR 495.00',
        image: '/assets/pouch-cat-2.png',
      },
      {
        id: 'c2-p4',
        title: 'Rice Mix Porridge Sri Lanka',
        subtitle: 'Nutritious Rice Blend',
        meta: '200g | 10 servings',
        price: 'LKR 495.00',
        image: '/assets/pouch-cat-2.png',
      },
    ],
  },
  {
    id: 'cat-3',
    badge: 'Porridge',
    bannerTitleLine1: 'Traditional',
    bannerTitleLine2: 'Herbal Porridge',
    choicesText: '5 Authentic Choices',
    pouchImage: '/assets/pouch-cat-3.png',
    fanImages: [
      '/assets/pouch-cat-3.png',
      '/assets/pouch-cat-2.png',
      '/assets/pouch-cat-3.png',
      '/assets/pouch-cat-5.png',
      '/assets/pouch-cat-3.png',
    ],
    products: [
      {
        id: 'c3-p1',
        title: 'Rice Mix Porridge Sri Lanka',
        subtitle: 'Nutritious Rice Blend',
        meta: '200g | 10 servings',
        price: 'LKR 495.00',
        image: '/assets/pouch-cat-3.png',
      },
      {
        id: 'c3-p2',
        title: 'Rice Mix Porridge Sri Lanka',
        subtitle: 'Nutritious Rice Blend',
        meta: '200g | 10 servings',
        price: 'LKR 495.00',
        image: '/assets/pouch-cat-3.png',
      },
      {
        id: 'c3-p3',
        title: 'Rice Mix Porridge Sri Lanka',
        subtitle: 'Nutritious Rice Blend',
        meta: '200g | 10 servings',
        price: 'LKR 495.00',
        image: '/assets/pouch-cat-3.png',
      },
      {
        id: 'c3-p4',
        title: 'Rice Mix Porridge Sri Lanka',
        subtitle: 'Nutritious Rice Blend',
        meta: '200g | 10 servings',
        price: 'LKR 495.00',
        image: '/assets/pouch-cat-3.png',
      },
    ],
  },
  {
    id: 'cat-4',
    badge: 'Porridge',
    bannerTitleLine1: 'Traditional',
    bannerTitleLine2: 'Heenati Porridge',
    choicesText: '5 Authentic Choices',
    pouchImage: '/assets/pouch-cat-4.png',
    fanImages: [
      '/assets/pouch-cat-4.png',
      '/assets/pouch-cat-1.png',
      '/assets/pouch-cat-4.png',
      '/assets/pouch-cat-2.png',
      '/assets/pouch-cat-4.png',
    ],
    products: [
      {
        id: 'c4-p1',
        title: 'Rice Mix Porridge Sri Lanka',
        subtitle: 'Nutritious Rice Blend',
        meta: '200g | 10 servings',
        price: 'LKR 495.00',
        image: '/assets/pouch-cat-4.png',
      },
      {
        id: 'c4-p2',
        title: 'Rice Mix Porridge Sri Lanka',
        subtitle: 'Nutritious Rice Blend',
        meta: '200g | 10 servings',
        price: 'LKR 495.00',
        image: '/assets/pouch-cat-4.png',
      },
      {
        id: 'c4-p3',
        title: 'Rice Mix Porridge Sri Lanka',
        subtitle: 'Nutritious Rice Blend',
        meta: '200g | 10 servings',
        price: 'LKR 495.00',
        image: '/assets/pouch-cat-4.png',
      },
      {
        id: 'c4-p4',
        title: 'Rice Mix Porridge Sri Lanka',
        subtitle: 'Nutritious Rice Blend',
        meta: '200g | 10 servings',
        price: 'LKR 495.00',
        image: '/assets/pouch-cat-4.png',
      },
    ],
  },
  {
    id: 'cat-5',
    badge: 'Porridge',
    bannerTitleLine1: 'Traditional',
    bannerTitleLine2: 'Golden Porridge',
    choicesText: '5 Authentic Choices',
    pouchImage: '/assets/pouch-cat-5.png',
    fanImages: [
      '/assets/pouch-cat-5.png',
      '/assets/pouch-cat-2.png',
      '/assets/pouch-cat-5.png',
      '/assets/pouch-cat-3.png',
      '/assets/pouch-cat-5.png',
    ],
    products: [
      {
        id: 'c5-p1',
        title: 'Rice Mix Porridge Sri Lanka',
        subtitle: 'Nutritious Rice Blend',
        meta: '200g | 10 servings',
        price: 'LKR 495.00',
        image: '/assets/pouch-cat-5.png',
      },
      {
        id: 'c5-p2',
        title: 'Rice Mix Porridge Sri Lanka',
        subtitle: 'Nutritious Rice Blend',
        meta: '200g | 10 servings',
        price: 'LKR 495.00',
        image: '/assets/pouch-cat-5.png',
      },
      {
        id: 'c5-p3',
        title: 'Rice Mix Porridge Sri Lanka',
        subtitle: 'Nutritious Rice Blend',
        meta: '200g | 10 servings',
        price: 'LKR 495.00',
        image: '/assets/pouch-cat-5.png',
      },
      {
        id: 'c5-p4',
        title: 'Rice Mix Porridge Sri Lanka',
        subtitle: 'Nutritious Rice Blend',
        meta: '200g | 10 servings',
        price: 'LKR 495.00',
        image: '/assets/pouch-cat-5.png',
      },
    ],
  },
];

export default function ProductsSection({ onOpenProducts }) {
  // Default to index 0 (the 1st tab button colored dark brown by default)
  const [activeCategoryIdx, setActiveCategoryIdx] = useState(0);
  const [isSwitching, setIsSwitching] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [wishlistedIds, setWishlistedIds] = useState([]);
  const [cartAddedId, setCartAddedId] = useState(null);
  const sectionRef = useRef(null);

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

  const handleSelectCategory = (idx) => {
    if (idx === activeCategoryIdx || isSwitching) return;
    setIsSwitching(true);
    setTimeout(() => {
      setActiveCategoryIdx(idx);
      setIsSwitching(false);
    }, 180);
  };

  const handlePrevCategory = () => {
    const prevIdx =
      (activeCategoryIdx - 1 + PRODUCT_CATEGORIES.length) % PRODUCT_CATEGORIES.length;
    handleSelectCategory(prevIdx);
  };

  const handleNextCategory = () => {
    const nextIdx = (activeCategoryIdx + 1) % PRODUCT_CATEGORIES.length;
    handleSelectCategory(nextIdx);
  };

  const currentCategory = PRODUCT_CATEGORIES[activeCategoryIdx];

  const handleCardMouseMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rotateY = ((x - 0.5) * 8).toFixed(2);
    const rotateX = ((0.5 - y) * 8).toFixed(2);
    card.style.setProperty('--mx', `${(x * 100).toFixed(1)}%`);
    card.style.setProperty('--my', `${(y * 100).toFixed(1)}%`);
    card.style.setProperty('--rx', `${rotateX}deg`);
    card.style.setProperty('--ry', `${rotateY}deg`);
  };

  const handleCardMouseLeave = (e) => {
    const card = e.currentTarget;
    card.style.setProperty('--rx', '0deg');
    card.style.setProperty('--ry', '0deg');
    card.style.setProperty('--mx', '50%');
    card.style.setProperty('--my', '40%');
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
        {/* Top Centered Section Header */}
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
        </header>

        {/* Main Two-Column Showcase Area */}
        <div className="products-showcase-layout">
          {/* Left Side: 2x2 Product Grid + Vertical Left/Right Arrows */}
          <div className="products-grid-area">
            <div className={`products-cards-grid ${isSwitching ? 'is-switching' : ''}`}>
              {currentCategory.products.map((product, cardIdx) => {
                const isWishlisted = wishlistedIds.includes(product.id);
                const isAdded = cartAddedId === product.id;

                return (
                <article
                  key={product.id}
                  className="product-card"
                  style={{ '--card-i': cardIdx }}
                  onMouseMove={handleCardMouseMove}
                  onMouseLeave={handleCardMouseLeave}
                >
                  {/* Hover Watermark (Traditional Sri Lankan Raksha Mask) */}
                  <img
                    src="/assets/card-raksha-watermark.png"
                    alt=""
                    aria-hidden="true"
                    className="product-card-watermark"
                  />

                  {/* Top-Right Category Pill Badge */}
                  <div className="product-card-top">
                    <span className="product-badge">{currentCategory.badge}</span>
                  </div>

                  {/* Product Pouch Image */}
                  <div className="product-image-wrap">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="product-pouch-img"
                    />
                  </div>

                  {/* Product Info & Price Bar */}
                  <div className="product-card-body">
                    <h3 className="product-title">{product.title}</h3>
                    <p className="product-subtitle">{product.subtitle}</p>

                    <div className="product-card-footer">
                      <div className="product-price-block">
                        <span className="product-meta">{product.meta}</span>
                        <span className="product-price">{product.price}</span>
                      </div>

                      <div className="product-card-actions">
                        {/* Add to Cart with + Badge Icon */}
                        <button
                          type="button"
                          className={`product-action-btn ${isAdded ? 'is-added' : ''}`}
                          onClick={() => triggerCartFeedback(product.id)}
                          aria-label="Add to cart"
                          title="Add to cart"
                        >
                          {isAdded ? (
                            <svg
                              viewBox="0 0 24 24"
                              width="20"
                              height="20"
                              fill="none"
                              stroke="#0d6835"
                              strokeWidth="2.3"
                            >
                              <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          ) : (
                            <svg
                              viewBox="0 0 26 24"
                              width="22"
                              height="20"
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
                              {/* Plus badge circle on top-right of cart */}
                              <circle cx="20.5" cy="5.5" r="4.2" fill="#3a2518" />
                              <path
                                d="M20.5 3.6V7.4M18.6 5.5H22.4"
                                stroke="#faebd7"
                                strokeWidth="1.3"
                                strokeLinecap="round"
                              />
                            </svg>
                          )}
                        </button>

                        {/* Wishlist Outline Heart Icon */}
                        <button
                          type="button"
                          className={`product-action-btn ${isWishlisted ? 'is-wishlisted' : ''}`}
                          onClick={() => toggleWishlist(product.id)}
                          aria-label="Add to wishlist"
                          title="Add to wishlist"
                        >
                          <svg
                            viewBox="0 0 24 24"
                            width="19"
                            height="19"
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
                );
              })}
            </div>

            {/* Vertical Left/Right Arrows Next to Bottom-Right of Grid */}
            <div className="products-grid-arrows" aria-label="Product navigation">
              <button
                type="button"
                className="products-arrow-btn"
                onClick={handlePrevCategory}
                aria-label="Previous product category"
                title="Previous"
              >
                <svg viewBox="0 0 14 16" width="9" height="10" aria-hidden="true">
                  <path d="M2 8L12 1.5V14.5L2 8Z" fill="currentColor" />
                </svg>
              </button>
              <button
                type="button"
                className="products-arrow-btn"
                onClick={handleNextCategory}
                aria-label="Next product category"
                title="Next"
              >
                <svg viewBox="0 0 14 16" width="9" height="10" aria-hidden="true">
                  <path d="M12 8L2 14.5V1.5L12 8Z" fill="currentColor" />
                </svg>
              </button>
            </div>
          </div>

          {/* Right Side: 5 Clickable Category Tab Buttons + Dark Brown Heritage Banner */}
          <div className="products-banner-area">
            {/* 5 Clickable Category Tabs Attached to Left Edge of Banner */}
            <div
              className="category-tabs-rail"
              role="tablist"
              aria-label="Product Categories"
            >
              {PRODUCT_CATEGORIES.map((cat, idx) => {
                const isActive = idx === activeCategoryIdx;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Category ${idx + 1}: ${cat.bannerTitleLine2}`}
                    className={`category-tab-btn ${isActive ? 'is-active' : ''}`}
                    style={{ '--tab-i': idx }}
                    onClick={() => handleSelectCategory(idx)}
                  />
                );
              })}
            </div>

            {/* Dark Brown Showcase Card */}
            <div className="category-banner-card">
              {/* Lower-Left Raksha Mask Background Artwork */}
              <img
                src="/assets/raksha-mask.png"
                alt=""
                aria-hidden="true"
                className="banner-raksha-bg"
              />

              {/* Top 5 Overlapping Product Pouches Fan */}
              <div
                className={`banner-pouches-fan ${isSwitching ? 'is-switching' : ''}`}
                aria-hidden="true"
              >
                {currentCategory.fanImages.map((imgSrc, fanIdx) => (
                  <div
                    key={`${currentCategory.id}-fan-${fanIdx}`}
                    className={`fan-pouch-item fan-pos-${fanIdx + 1}`}
                  >
                    <img src={imgSrc} alt="" className="fan-pouch-img" />
                  </div>
                ))}
              </div>

              {/* Banner Typography & CTA */}
              <div className={`banner-text-content ${isSwitching ? 'is-switching' : ''}`}>
                <h3 className="banner-title">
                  <span>{currentCategory.bannerTitleLine1}</span>
                  <span>{currentCategory.bannerTitleLine2}</span>
                </h3>

                <p className="banner-choices-label">{currentCategory.choicesText}</p>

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
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

