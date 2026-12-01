import React, { useState } from 'react';

const HERO_SLIDES = [
  {
    titleLine1: 'Traditional Rice.',
    titleLine2: 'Daily Goodness.',
    description:
      'A range of Sri Lankan traditional rice and rice porridge, made from wholesome, everyday meals.',
    objectPosition: 'center 46%',
    scale: 1.03,
  },
  {
    titleLine1: 'Heritage Grains.',
    titleLine2: 'Pure Nutrition.',
    description:
      'Heirloom varieties cultivated naturally in Sri Lankan paddy fields, rich in fiber and antioxidants.',
    objectPosition: 'center 40%',
    scale: 1.07,
  },
  {
    titleLine1: 'Wholesome Bowls.',
    titleLine2: 'Ready in Minutes.',
    description:
      'Nourishing traditional rice porridges crafted for busy mornings and balanced family wellness.',
    objectPosition: 'center 52%',
    scale: 1.05,
  },
];

export default function Hero() {
  const [slideIndex, setSlideIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const changeSlide = (nextIdx) => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setSlideIndex(nextIdx);
      setIsTransitioning(false);
    }, 220);
  };

  const handlePrev = () => {
    const nextIdx = (slideIndex - 1 + HERO_SLIDES.length) % HERO_SLIDES.length;
    changeSlide(nextIdx);
  };

  const handleNext = () => {
    const nextIdx = (slideIndex + 1) % HERO_SLIDES.length;
    changeSlide(nextIdx);
  };

  const activeSlide = HERO_SLIDES[slideIndex];

  return (
    <section className="hero-section" aria-label="Hero Banner">
      {/* Background Image Layer */}
      <div className="hero-media">
        <img
          src="/assets/hero-bg.jpg"
          alt="Serene misty morning over a Sri Lankan traditional rice paddy field with distant hills"
          className="hero-bg-image"
          style={{
            objectPosition: activeSlide.objectPosition,
            transform: `scale(${activeSlide.scale})`,
          }}
        />
        <div className="hero-mist-overlay" />
      </div>

      {/* Right-Side Vertical Carousel / Slide Controls */}
      <div className="hero-slider-controls" aria-label="Slide controls">
        <button
          className="slider-arrow-btn"
          type="button"
          onClick={handlePrev}
          aria-label="Previous slide"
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
          aria-label="Next slide"
          title="Next"
        >
          <svg viewBox="0 0 16 14" width="11" height="10" aria-hidden="true">
            <path d="M8 12L1.5 2H14.5L8 12Z" fill="currentColor" />
          </svg>
        </button>
      </div>

      {/* Bottom Foreground Content Bar */}
      <div className="hero-content-wrapper">
        <div className={`hero-bottom-grid ${isTransitioning ? 'is-transitioning' : ''}`}>
          {/* Bottom Left: Main Headline */}
          <div className="hero-headline-col">
            <h1 className="hero-title">
              <span>{activeSlide.titleLine1}</span>
              <span>{activeSlide.titleLine2}</span>
            </h1>
          </div>

          {/* Bottom Center: CTA Button */}
          <div className="hero-cta-col">
            <a href="#shop" className="btn-shop-now">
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
            <p className="hero-description">{activeSlide.description}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
