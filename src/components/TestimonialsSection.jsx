import React, { useState, useEffect, useRef, useCallback } from 'react';

const AUTOPLAY_INTERVAL_MS = 4000;

const TESTIMONIALS = [
  {
    id: 'dulana',
    quote:
      '"Carefully selected rice varieties, naturally nutritious and full of authentic flavour."',
    author: '-Dulana Bandara -',
    pouchPrimary: '/assets/pouch-cat-2.png',
    pouchSecondary: '/assets/pouch-cat-2.png',
    productName: 'Traditional Corn Rice Porridge',
  },
  {
    id: 'kavindi',
    quote:
      '"Our whole family starts every morning with Sobako. Warm, wholesome, and tastes just like home."',
    author: '-Kavindi Perera -',
    pouchPrimary: '/assets/pouch-cat-3.png',
    pouchSecondary: '/assets/pouch-cat-3.png',
    productName: 'Traditional Herbal Rice Porridge',
  },
  {
    id: 'shehan',
    quote:
      '"Ready in minutes without losing any of the traditional Sri Lankan goodness. Truly refreshing!"',
    author: '-Shehan Jayawardena -',
    pouchPrimary: '/assets/pouch-cat-1.png',
    pouchSecondary: '/assets/pouch-cat-1.png',
    productName: 'Traditional Red Rice Blend',
  },
  {
    id: 'nethmi',
    quote:
      '"No preservatives and completely gluten free—it has become my favourite healthy comfort meal."',
    author: '-Nethmi Wijesinghe -',
    pouchPrimary: '/assets/pouch-cat-4.png',
    pouchSecondary: '/assets/pouch-cat-4.png',
    productName: 'Traditional Heenati Rice Porridge',
  },
  {
    id: 'tharindu',
    quote:
      '"Rich aroma, smooth texture, and authentic island grains in every single pack. Highly recommended!"',
    author: '-Tharindu Senanayake -',
    pouchPrimary: '/assets/pouch-cat-5.png',
    pouchSecondary: '/assets/pouch-cat-5.png',
    productName: 'Traditional Golden Rice Porridge',
  },
];

/* Organic Hand-Torn Deckle Paper Path for Authentic Craft Card Look */
function TornPaperBackground() {
  return (
    <svg
      className="testimonial-paper-svg"
      viewBox="0 0 480 265"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M8,6
           L18,3 L29,7 L41,4 L54,6 L66,3 L79,7 L93,4 L106,6 L119,3 L133,6 L147,4
           L160,7 L174,3 L188,6 L202,4 L216,7 L230,3 L244,6 L258,4 L272,7 L286,3
           L300,6 L314,4 L328,7 L342,3 L356,6 L370,4 L384,7 L398,3 L412,6 L426,4
           L440,7 L454,4 L466,6 L474,5
           L476,18 L473,31 L477,45 L474,59 L477,73 L473,88 L476,102 L474,117
           L477,132 L473,147 L476,162 L474,177 L477,192 L473,207 L476,222 L474,237
           L476,251 L473,260
           L462,258 L449,262 L435,259 L421,262 L407,258 L393,262 L379,259 L365,262
           L351,258 L337,262 L323,259 L309,262 L295,258 L281,262 L267,259 L253,262
           L239,258 L225,262 L211,259 L197,262 L183,258 L169,262 L155,259 L141,262
           L127,258 L113,262 L99,259 L85,262 L71,258 L57,262 L43,259 L29,262
           L16,258 L6,260
           L4,246 L7,232 L3,217 L6,202 L4,187 L7,172 L3,157 L6,142 L4,127 L7,112
           L3,97 L6,82 L4,67 L7,52 L3,37 L6,22 L4,11 Z"
        fill="#f9ebd5"
      />
    </svg>
  );
}

export default function TestimonialsSection({ onOpenContact }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  const total = TESTIMONIALS.length;

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  // Scroll-triggered entrance reveal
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
      { threshold: 0.16 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Auto-advance carousel every 4 seconds (pauses smoothly on hover/focus)
  useEffect(() => {
    if (isPaused) return undefined;

    const timer = setInterval(() => {
      goNext();
    }, AUTOPLAY_INTERVAL_MS);

    return () => clearInterval(timer);
  }, [isPaused, activeIndex, goNext]);

  const getCardSlotClass = (idx) => {
    let diff = (idx - activeIndex + total) % total;
    if (diff > Math.floor(total / 2)) {
      diff -= total;
    }

    if (diff === 0) return 'slot-center';
    if (diff === -1) return 'slot-left';
    if (diff === 1) return 'slot-right';
    if (diff < -1) return 'slot-hidden-left';
    return 'slot-hidden-right';
  };

  return (
    <section
      ref={sectionRef}
      className={`testimonials-section ${isVisible ? 'is-visible' : ''}`}
      id="testimonials"
      aria-label="Our Healthier Customers Testimonials"
    >
      {/* Subtle Large Raksha Mask Watermark on Right Side */}
      <img
        src="/assets/raksha-mask.png"
        alt=""
        aria-hidden="true"
        className="testimonials-bg-watermark"
      />

      {/* Ambient Soft Radial Glow Behind Center Stage */}
      <div className="testimonials-ambient-glow" aria-hidden="true" />

      <div className="testimonials-container">
        {/* Centered Header & CTA */}
        <header className="testimonials-header">
          <h2 className="testimonials-heading">
            Our <em className="testimonials-heading-highlight">Healthier</em> Customers
          </h2>
          <p className="testimonials-subheading">
            Simple, wholesome and delicious ways to enjoy
            <br />
            our rice porridge.
          </p>
          <a
            href="#contact-page"
            className="btn-what-about-you"
            onClick={(e) => {
              if (onOpenContact) {
                e.preventDefault();
                onOpenContact();
              }
            }}
          >
            <span>What about You</span>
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
        </header>

        {/* 3D Perspective Depth Carousel Stage */}
        <div
          className="testimonials-carousel-wrapper"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
        >
          <div className="testimonials-stage" role="region" aria-roledescription="carousel">
            {TESTIMONIALS.map((item, idx) => {
              const slotClass = getCardSlotClass(idx);
              const isCenter = slotClass === 'slot-center';
              const isSide = slotClass === 'slot-left' || slotClass === 'slot-right';

              return (
                <article
                  key={item.id}
                  className={`testimonial-slide ${slotClass}`}
                  aria-hidden={!isCenter}
                  onClick={() => {
                    if (slotClass === 'slot-left') goPrev();
                    if (slotClass === 'slot-right') goNext();
                  }}
                  style={{ cursor: isSide ? 'pointer' : 'default' }}
                >
                  {/* Dual Overlapping Product Pouches Rising Above the Torn Paper Card */}
                  <div className="testimonial-pouches">
                    <img
                      src={item.pouchPrimary}
                      alt={item.productName}
                      className="testimonial-pouch pouch-tall"
                    />
                    <img
                      src={item.pouchSecondary}
                      alt=""
                      aria-hidden="true"
                      className="testimonial-pouch pouch-short"
                    />
                  </div>

                  {/* Handmade Torn-Edge Cream Paper Testimonial Card */}
                  <div className="testimonial-paper-card">
                    <TornPaperBackground />
                    <div className="testimonial-paper-content">
                      <blockquote className="testimonial-quote">{item.quote}</blockquote>
                      <cite className="testimonial-author">{item.author}</cite>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Left & Right Circular Arrow Controls Flanking the Center Card */}
          <button
            type="button"
            className="testimonial-nav-btn testimonial-nav-prev"
            onClick={goPrev}
            aria-label="Previous customer testimonial"
            title="Previous"
          >
            <svg viewBox="0 0 14 16" width="10" height="11" aria-hidden="true">
              <path d="M2 8L12 1.5V14.5L2 8Z" fill="currentColor" />
            </svg>
          </button>

          <button
            type="button"
            className="testimonial-nav-btn testimonial-nav-next"
            onClick={goNext}
            aria-label="Next customer testimonial"
            title="Next"
          >
            <svg viewBox="0 0 14 16" width="10" height="11" aria-hidden="true">
              <path d="M12 8L2 14.5V1.5L12 8Z" fill="currentColor" />
            </svg>
          </button>
        </div>

        {/* Minimalist 4-Second Progress Indicator Dots */}
        <div className="testimonials-dots" role="tablist" aria-label="Choose testimonial">
          {TESTIMONIALS.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Show testimonial by ${item.author.replace(/-/g, '').trim()}`}
                className={`testimonial-dot ${isActive ? 'is-active' : ''} ${
                  isPaused ? 'is-paused' : ''
                }`}
                onClick={() => setActiveIndex(idx)}
              >
                {isActive && (
                  <span
                    key={`${activeIndex}-${isPaused ? 'p' : 'r'}`}
                    className="testimonial-dot-progress"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
