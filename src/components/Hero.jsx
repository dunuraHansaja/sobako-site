import React, { useState, useEffect, useCallback } from 'react';

const HERO_AUTOPLAY_MS = 6000;

const HERO_PRODUCT_IMAGES = [
  {
    id: 'suwandel-porridge',
    src: '/assets/hero-products-1.png',
    alt: 'Sobako Suwandel Traditional Rice and Corn Traditional Rice Porridge packs',
  },
  {
    id: 'madathawalu-mavee',
    src: '/assets/hero-products-2.png',
    alt: 'Sobako Madathawalu and Mavee Traditional Rice packs',
  },
];

export default function Hero({ onOpenProducts }) {
  const [imageIndex, setImageIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const handlePrev = useCallback(() => {
    setImageIndex(
      (prev) => (prev - 1 + HERO_PRODUCT_IMAGES.length) % HERO_PRODUCT_IMAGES.length
    );
  }, []);

  const handleNext = useCallback(() => {
    setImageIndex((prev) => (prev + 1) % HERO_PRODUCT_IMAGES.length);
  }, []);

  // Auto-change hero product images every 4 seconds (resets on manual click, pauses on hover)
  useEffect(() => {
    if (isPaused) return undefined;

    const timer = setInterval(() => {
      setImageIndex((prev) => (prev + 1) % HERO_PRODUCT_IMAGES.length);
    }, HERO_AUTOPLAY_MS);

    return () => clearInterval(timer);
  }, [isPaused, imageIndex]);

  return (
    <section className="hero-section" aria-label="Hero Banner">
      {/* Background Image Layer */}
      <div className="hero-media">
        <img
          src="/assets/hero-bg.jpg"
          alt="Serene misty morning over a Sri Lankan traditional rice paddy field with distant hills"
          className="hero-bg-image"
        />
        <div className="hero-mist-overlay" />
      </div>

      {/* Left-Side Waving Golden Rice Plant & Drifting Seeds */}
      <div className="hero-rice-accent" aria-hidden="true">
        <img
          src="/assets/hero-rice-plant.png"
          alt=""
          className="hero-rice-stalk hero-rice-stalk--back"
        />
        <img
          src="/assets/hero-rice-plant.png"
          alt=""
          className="hero-rice-stalk hero-rice-stalk--front"
        />
        <div className="hero-rice-seeds">
          <span className="rice-seed seed-1" />
          <span className="rice-seed seed-2" />
          <span className="rice-seed seed-3" />
          <span className="rice-seed seed-4" />
          <span className="rice-seed seed-5" />
          <span className="rice-seed seed-6" />
          <span className="rice-seed seed-7" />
        </div>
      </div>

      {/* Center Floating Hero Product Packs Showcase (Single Smooth Transition Every 4s) */}
      <div
        className="hero-product-stage"
        aria-live="polite"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div className="hero-product-glow" aria-hidden="true" />
        <div className="hero-product-frame">
          {HERO_PRODUCT_IMAGES.map((item, idx) => (
            <div
              key={item.id}
              className={`hero-product-slide ${idx === imageIndex ? 'is-active' : ''}`}
              aria-hidden={idx !== imageIndex}
            >
              <img
                src={item.src}
                alt={item.alt}
                className="hero-product-img"
              />
            </div>
          ))}
        </div>
        <div className="hero-product-shadow" aria-hidden="true" />
      </div>

      {/* Right-Side Vertical Carousel / Slide Controls */}
      <div className="hero-slider-controls" aria-label="Slide controls">
        <button
          className="slider-arrow-btn"
          type="button"
          onClick={handlePrev}
          aria-label="Previous product image"
          title="Previous"
        >
          <svg viewBox="0 0 16 14" width="11" height="10" aria-hidden="true">
            <path d="M8 2L14.5 12H1.5L8 2Z" fill="currentColor" />
          </svg>
        </button>
        <button
          className="slider-arrow-btn"
          type="button"
          onClick={handleNext}
          aria-label="Next product image"
          title="Next"
        >
          <svg viewBox="0 0 16 14" width="11" height="10" aria-hidden="true">
            <path d="M8 12L1.5 2H14.5L8 12Z" fill="currentColor" />
          </svg>
        </button>
      </div>

      {/* Bottom Foreground Content Bar (Unchanged) */}
      <div className="hero-content-wrapper">
        <div className="hero-bottom-grid">
          {/* Bottom Left: Main Headline */}
          <div className="hero-headline-col">
            <h1 className="hero-title">
              <span>Traditional Rice.</span>
              <span>Daily Goodness.</span>
            </h1>
          </div>

          {/* Bottom Center: CTA Button */}
          <div className="hero-cta-col">
            <a
              href="#products-page"
              className="btn-shop-now"
              onClick={(e) => {
                if (onOpenProducts) {
                  e.preventDefault();
                  onOpenProducts();
                }
              }}
            >
              <span>Shop Now</span>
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

          {/* Bottom Right: Subtitle Description */}
          <div className="hero-desc-col">
            <p className="hero-description">
              A range of Sri Lankan traditional rice and rice porridge, made from wholesome, everyday meals.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
