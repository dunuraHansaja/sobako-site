import React, { useState, useEffect, useRef } from 'react';

const ABOUT_SLIDES = [
  {
    titleLine1: 'Naturally traditional,',
    titlePrefix: 'for a ',
    titleHighlight: 'healthier',
    titleSuffix: ' you.',
    paragraph1:
      'Sobako brings you a range of traditional Sri Lankan rice varieties, carefully selected for their natural taste, aroma and nutritional value.',
    paragraph2: 'Wholesome, authentic and perfect for your everyday meals.',
    stats: [
      { value: '100%', numericTarget: 100, suffix: '%', label: 'Sri Lankan' },
      { value: 'No', label: 'Preservatives' },
      { value: 'Gluten', label: 'Free' },
    ],
    image: '/assets/about-paddy.jpg',
    imageAlt: 'Cupped hands pouring golden traditional Sri Lankan paddy grains',
  },
  {
    titleLine1: 'Rooted in heritage,',
    titlePrefix: 'grown with ',
    titleHighlight: 'pure care',
    titleSuffix: '.',
    paragraph1:
      'Partnering directly with local Sri Lankan farmers, we preserve ancient cultivation wisdom that enriches every grain with natural goodness.',
    paragraph2: 'From fertile island paddies straight to your family table.',
    stats: [
      { value: 'Low', label: 'Glycemic Index' },
      { value: 'Rich', label: 'In Antioxidants' },
      { value: '100%', numericTarget: 100, suffix: '%', label: 'Natural Grain' },
    ],
    image: '/assets/about-paddy.jpg',
    imageAlt: 'Traditional Sri Lankan rice harvest held in hands',
  },
];

export default function AboutSection() {
  const [slideIndex, setSlideIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [countValue, setCountValue] = useState(0);
  const sectionRef = useRef(null);

  // Trigger reveal animations when scrolling down into the second section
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
      {
        threshold: 0.18,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Smooth animated counter for 100% stat when section becomes visible
  useEffect(() => {
    if (!isVisible) return;
    let startTimestamp = null;
    const duration = 1200;

    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCountValue(Math.round(eased * 100));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };

    const rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [isVisible, slideIndex]);

  const changeSlide = (nextIdx) => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setSlideIndex(nextIdx);
      setIsTransitioning(false);
    }, 260);
  };

  const handlePrev = () => {
    const nextIdx = (slideIndex - 1 + ABOUT_SLIDES.length) % ABOUT_SLIDES.length;
    changeSlide(nextIdx);
  };

  const handleNext = () => {
    const nextIdx = (slideIndex + 1) % ABOUT_SLIDES.length;
    changeSlide(nextIdx);
  };

  const current = ABOUT_SLIDES[slideIndex];

  return (
    <section
      ref={sectionRef}
      className={`about-section ${isVisible ? 'is-visible' : ''}`}
      id="about"
      aria-label="About Sobako Traditional Rice"
    >
      <div className="about-container">
        <div className={`about-grid ${isTransitioning ? 'is-transitioning' : ''}`}>
          {/* Left Column: Rounded Square Image Card with Reveal Animation */}
          <div className="about-image-col reveal-item reveal-image">
            <div className="about-image-card">
              <img
                src={current.image}
                alt={current.imageAlt}
                className="about-image"
                loading="lazy"
              />
              <div className="about-image-shine" aria-hidden="true" />
            </div>
          </div>

          {/* Right Column: Typography, Stats, CTA with Staggered Reveal */}
          <div className="about-content-col">
            <h2 className="about-heading">
              <span className="reveal-item reveal-delay-1">{current.titleLine1}</span>
              <span className="reveal-item reveal-delay-2">
                {current.titlePrefix}
                <em className="about-heading-highlight">{current.titleHighlight}</em>
                {current.titleSuffix}
              </span>
            </h2>

            <div className="about-text-group">
              <p className="about-paragraph reveal-item reveal-delay-3">
                {current.paragraph1}
              </p>
              <p className="about-paragraph reveal-item reveal-delay-4">
                {current.paragraph2}
              </p>
            </div>

            {/* 3-Column Feature Highlights with Vertical Dividers */}
            <div className="about-stats reveal-item reveal-delay-5" role="list">
              {current.stats.map((stat, idx) => (
                <React.Fragment key={stat.label}>
                  <div
                    className="about-stat-item"
                    role="listitem"
                    style={{ transitionDelay: `${420 + idx * 110}ms` }}
                  >
                    <span className="about-stat-value">
                      {stat.numericTarget ? `${countValue}${stat.suffix}` : stat.value}
                    </span>
                    <span className="about-stat-label">{stat.label}</span>
                  </div>
                  {idx < current.stats.length - 1 && (
                    <span className="about-stat-divider" aria-hidden="true" />
                  )}
                </React.Fragment>
              ))}
            </div>

            {/* Read More CTA Button */}
            <div className="about-cta-wrap reveal-item reveal-delay-6">
              <a href="#read-more" className="btn-read-more">
                <span>Read More</span>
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

        {/* Bottom-Right Left/Right Slider Arrow Buttons */}
        <div
          className="about-slider-controls reveal-item reveal-delay-6"
          aria-label="Section slide controls"
        >
          <button
            type="button"
            className="about-arrow-btn"
            onClick={handlePrev}
            aria-label="Previous feature"
            title="Previous"
          >
            <svg viewBox="0 0 14 16" width="10" height="11" aria-hidden="true">
              <path d="M2 8L12 1.5V14.5L2 8Z" fill="currentColor" />
            </svg>
          </button>
          <button
            type="button"
            className="about-arrow-btn"
            onClick={handleNext}
            aria-label="Next feature"
            title="Next"
          >
            <svg viewBox="0 0 14 16" width="10" height="11" aria-hidden="true">
              <path d="M12 8L2 14.5V1.5L12 8Z" fill="currentColor" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
