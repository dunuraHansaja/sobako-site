import React, { useState, useEffect, useRef } from 'react';

const OFFER_ITEMS = [
  {
    id: 'offer-porridge',
    title: 'Porridge',
    description:
      'A modern take on a timeless Sri Lankan morning ritual — nourishing, simple, and comforting.',
    image: '/assets/pouch-cat-2.png',
    bgImage: '/assets/recipe-featured-1.jpg',
  },
  {
    id: 'offer-pasta',
    title: 'Pasta',
    description:
      'Convenient meals made better with thoughtful ingredients for wholesome everyday comfort.',
    image: '/assets/pouch-cat-5.png',
    bgImage: '/assets/blog-platter.jpg',
  },
  {
    id: 'offer-flour',
    title: 'Flour',
    description:
      'Traditional grains, finely milled for everyday family cooking, hoppers, and baking.',
    image: '/assets/pouch-cat-1.png',
    bgImage: '/assets/blog-rice-bowls.jpg',
  },
  {
    id: 'offer-rice',
    title: 'Rice',
    description:
      'Heritage Sri Lankan rice varieties selected for purity, aroma, taste, and nourishment.',
    image: '/assets/pouch-cat-4.png',
    bgImage: '/assets/blog-curry-plate.jpg',
  },
  {
    id: 'offer-herbal',
    title: 'Herbal Kenda',
    description:
      'Authentic village botanical leaves blended with heirloom red rice for daily vitality.',
    image: '/assets/pouch-cat-3.png',
    bgImage: '/assets/blog-featured-tin.jpg',
  },
];

const STAND_FOR_ITEMS = [
  'Premium, authentic traditional ingredients crafted for modern life.',
  'Warm, family-oriented brand voice grounded in health & nutrition.',
  'Premium and refined, deeply connected to our Sri Lankan roots.',
  'Young and energetic, respectful of ancient agricultural wisdom.',
];

const ACHIEVEMENTS = [
  'Best Stall Award winner 2024 & 2025 Pro Food Pack',
  'CMA Sri Lanka MSME Business Excellence Awards 2025',
  'SME Development Awards 2024 — Bronze Award (Food Category)',
  'Golden Award for Outstanding Traditional Food Production',
  'Distributor and Entrepreneur Frontline Leader Quality in Business Award Ceremony — Runners-up (2025)',
  'Suwarnasinha National Business Excellence Award — 2024',
];

function getOfferVisibleCount() {
  if (typeof window === 'undefined') return 4;
  if (window.innerWidth <= 640) return 1;
  if (window.innerWidth <= 1024) return 2;
  return 4;
}

export default function AboutPage({ onOpenProducts, onOpenContact }) {
  const [offerIdx, setOfferIdx] = useState(0);
  const [offerVisible, setOfferVisible] = useState(getOfferVisibleCount);
  const [offerPaused, setOfferPaused] = useState(false);
  const [touchOffset, setTouchOffset] = useState(0);
  const [visibleSections, setVisibleSections] = useState({});
  const sectionRefs = useRef({});
  const touchStartX = useRef(null);
  const touchStartY = useRef(null);
  const isSwiping = useRef(false);

  const registerRef = (key) => (el) => {
    sectionRefs.current[key] = el;
  };

  const maxOfferIdx = Math.max(0, OFFER_ITEMS.length - offerVisible);

  useEffect(() => {
    const onResize = () => {
      const next = getOfferVisibleCount();
      setOfferVisible(next);
      setOfferIdx((prev) => Math.min(prev, Math.max(0, OFFER_ITEMS.length - next)));
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    if (offerPaused || maxOfferIdx === 0) return undefined;
    const timer = setInterval(() => {
      setOfferIdx((prev) => (prev >= maxOfferIdx ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, [offerPaused, maxOfferIdx]);

  useEffect(() => {
    const observers = [];
    Object.entries(sectionRefs.current).forEach(([key, el]) => {
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setVisibleSections((prev) => ({ ...prev, [key]: true }));
              obs.disconnect();
            }
          });
        },
        { threshold: 0.12 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  const handlePrevOffer = () =>
    setOfferIdx((prev) => (prev <= 0 ? maxOfferIdx : prev - 1));
  const handleNextOffer = () =>
    setOfferIdx((prev) => (prev >= maxOfferIdx ? 0 : prev + 1));

  const handleTouchStart = (e) => {
    if (e.touches.length !== 1) return;
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
    isSwiping.current = false;
    setOfferPaused(true);
  };

  const handleTouchMove = (e) => {
    if (touchStartX.current === null) return;
    const dx = e.touches[0].clientX - touchStartX.current;
    const dy = e.touches[0].clientY - touchStartY.current;
    if (!isSwiping.current && Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy)) {
      isSwiping.current = true;
    }
    if (isSwiping.current) setTouchOffset(dx);
  };

  const handleTouchEnd = () => {
    if (isSwiping.current && Math.abs(touchOffset) > 42) {
      if (touchOffset < 0) handleNextOffer();
      else handlePrevOffer();
    }
    touchStartX.current = null;
    touchStartY.current = null;
    isSwiping.current = false;
    setTouchOffset(0);
    setOfferPaused(false);
  };

  return (
    <div className="about-page">
      {/* ====================================================================
          1. Full-Width Hero Banner ("Sri Lankan Goodness Worldwide")
          ==================================================================== */}
      <section className="au-hero" aria-label="About Sobako">
        <div className="au-hero-bg-wrap" aria-hidden="true">
          <img
            src="/assets/hero-bg.jpg"
            alt=""
            className="au-hero-bg-img"
          />
          <div className="au-hero-scrim" />
        </div>

        <div className="au-full-inner au-hero-inner">
          <div className="au-hero-copy">
            <span className="au-kicker">ABOUT SOBAKO</span>
            <h1 className="au-hero-title">
              Sri Lankan
              <br />
              <span className="au-green-accent">Goodness</span> Worldwide
            </h1>
            <p className="au-hero-desc">
              At Sobako Products, we believe that true wellness begins with what we eat.
              Rooted in the rich agricultural heritage of Sri Lanka, Sobako was born with a
              simple yet powerful vision: to bring Ceylon&apos;s authentic taste to the world
              while nurturing a healthier generation.
            </p>
            <div className="au-hero-actions">
              <button
                type="button"
                className="au-btn-primary"
                onClick={() => onOpenProducts && onOpenProducts()}
              >
                <span>Show Products</span>
                <span className="au-btn-arrow" aria-hidden="true">→</span>
              </button>
              <button
                type="button"
                className="au-btn-outline"
                onClick={() => onOpenContact && onOpenContact()}
              >
                Contact Us
              </button>
            </div>
          </div>

          <div className="au-hero-showcase" aria-hidden="true">
            <div className="au-hero-photo-frame">
              <img
                src="/assets/recipe-featured-1.jpg"
                alt="Traditional Sri Lankan rice porridge bowl"
                className="au-hero-feature-img"
              />
              <div className="au-hero-badge-pill">
                <span className="au-badge-dot" />
                <span>100% Natural Sri Lankan Heritage</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          2. Our Story & A Simple Question Split Section
          ==================================================================== */}
      <section
        ref={registerRef('story')}
        className={`au-story-section ${visibleSections.story ? 'is-visible' : ''}`}
        aria-label="Our Story"
      >
        <div className="au-full-inner au-story-grid">
          <div className="au-story-card">
            <h2 className="au-story-heading">Our Story</h2>
            <p className="au-story-text">
              At Sobako Products, we believe that true wellness begins with what we eat.
              Rooted in the rich agricultural heritage of Sri Lanka, Sobako was born with a
              simple yet powerful vision: to bring Ceylon&apos;s authentic taste to modern
              tables without compromise.
            </p>
            <p className="au-story-text">
              Working closely with rural farming communities across the island, we preserve
              time-honoured heirloom grains, herbal porridges, and stone-milled flours so
              every household can enjoy natural Sri Lankan nutrition effortlessly.
            </p>

            <h3 className="au-story-subheading">
              From a kitchen table
              <br />
              to a growing premium brand
            </h3>
            <p className="au-story-text">
              Our journey began with a single goal: making traditional Sri Lankan superfoods
              accessible to busy modern families. Today, Sobako stands where convenience
              meets purity, and centuries-old heritage meets contemporary quality standards.
            </p>

            <svg
              className="au-story-leaf-accent"
              viewBox="0 0 120 80"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M16 68C32 34 66 16 108 14C96 46 64 68 16 68Z"
                fill="currentColor"
                opacity="0.22"
              />
              <path
                d="M8 62C14 38 34 20 62 16C50 42 32 58 8 62Z"
                fill="currentColor"
                opacity="0.16"
              />
            </svg>
          </div>

          <div className="au-question-col">
            <h2 className="au-question-heading">
              A Simple Question
              <br />
              We Asked Ourselves
            </h2>
            <p className="au-question-lead">
              Why can we not make traditional Sri Lankan grains convenient for the 21st
              century lifestyle?
            </p>

            <div className="au-quote-callout">
              <span className="au-quote-mark" aria-hidden="true">“</span>
              <div className="au-quote-body">
                <h3 className="au-quote-title">Sobako is the answer.</h3>
                <p className="au-quote-text">
                  We bridge the gap between traditional nutrition and modern convenience,
                  offering healthy choices for the entire family without compromising taste
                  or affordability.
                </p>
              </div>
            </div>

            <div className="au-stand-block">
              <h3 className="au-stand-heading">What We Stand For</h3>
              <ul className="au-stand-list">
                {STAND_FOR_ITEMS.map((item, idx) => (
                  <li key={item} style={{ '--st-i': idx }}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          3. Full-Bleed Dark Forest Green "Our Philosophy" Banner
          ==================================================================== */}
      <section
        ref={registerRef('philosophy')}
        className={`au-philosophy-section ${visibleSections.philosophy ? 'is-visible' : ''}`}
        aria-label="Our Philosophy, Vision, and Mission"
      >
        <div className="au-philosophy-bg" aria-hidden="true" />
        <div className="au-full-inner au-philosophy-grid">
          <div className="au-philosophy-left">
            <h2 className="au-philosophy-title">Our Philosophy</h2>
            <span className="au-philosophy-rule" aria-hidden="true" />
            <p className="au-philosophy-text">
              Sobako is built on premium, authentic traditional ingredients crafted for the
              modern lifestyle. We represent the strength of Sri Lankan heritage re-imagined
              for contemporary living where convenience meets purity, and tradition meets
              innovation.
            </p>
          </div>

          <div className="au-philosophy-divider" aria-hidden="true" />

          <div className="au-philosophy-right">
            <div className="au-vm-item" style={{ '--vm-i': 0 }}>
              <span className="au-vm-icon" aria-hidden="true">
                <svg viewBox="0 0 28 28" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.9">
                  <circle cx="14" cy="14" r="10" />
                  <circle cx="14" cy="14" r="5.5" />
                  <circle cx="14" cy="14" r="1.8" fill="currentColor" stroke="none" />
                </svg>
              </span>
              <div>
                <h3 className="au-vm-title">Our Vision</h3>
                <p className="au-vm-text">
                  To bring Ceylon&apos;s authentic taste to the world.
                </p>
              </div>
            </div>

            <div className="au-vm-item" style={{ '--vm-i': 1 }}>
              <span className="au-vm-icon" aria-hidden="true">
                <svg viewBox="0 0 28 28" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.9">
                  <path d="M4 22l7-11 4.5 6.5 3.5-4.5 5 9H4z" strokeLinejoin="round" />
                  <path d="M14 5v6m0-6l4 2-4 2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <div>
                <h3 className="au-vm-title">Our Mission</h3>
                <p className="au-vm-text">
                  To share the rich heritage and flavours of traditional Sri Lankan food
                  products with the world through sustainable practices and unwavering
                  dedication to quality, nutrition, and innovation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          4. "What We Offer" Full-Width Interactive Product Range Carousel
          ==================================================================== */}
      <section
        ref={registerRef('offer')}
        className={`au-offer-section ${visibleSections.offer ? 'is-visible' : ''}`}
        aria-label="What We Offer"
        onMouseEnter={() => setOfferPaused(true)}
        onMouseLeave={() => setOfferPaused(false)}
      >
        <div className="au-full-inner">
          <div className="au-offer-header">
            <div>
              <h2 className="au-section-heading">
                What We <span className="au-green-accent">Offer</span>
              </h2>
              <p className="au-section-sub">
                Sobako Products specializes in premium ready-to-cook food made from locally
                sourced natural ingredients.
              </p>
            </div>
            <button
              type="button"
              className="au-btn-primary"
              onClick={() => onOpenProducts && onOpenProducts()}
            >
              <span>Shop Now</span>
              <span className="au-btn-arrow" aria-hidden="true">→</span>
            </button>
          </div>

          <div
            className="au-offer-viewport"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            onTouchCancel={handleTouchEnd}
          >
            <div
              className={`au-offer-track ${touchOffset !== 0 ? 'is-dragging' : ''}`}
              style={{
                transform: `translateX(calc(-${offerIdx} * var(--au-offer-step, 25%) + ${touchOffset}px))`,
              }}
            >
              {OFFER_ITEMS.map((item, idx) => (
                <div key={item.id} className="au-offer-slide">
                  <article
                    className="au-offer-card"
                    style={{ '--au-i': idx }}
                    onClick={() => onOpenProducts && onOpenProducts()}
                  >
                    <div className="au-offer-media">
                      <img
                        src={item.bgImage}
                        alt=""
                        aria-hidden="true"
                        className="au-offer-bg-photo"
                        loading="lazy"
                      />
                      <div className="au-offer-media-tint" aria-hidden="true" />
                      <img
                        src={item.image}
                        alt={item.title}
                        className="au-offer-pouch"
                        loading="lazy"
                      />
                    </div>
                    <div className="au-offer-body">
                      <h3 className="au-offer-title">{item.title}</h3>
                      <p className="au-offer-desc">{item.description}</p>
                      <span className="au-offer-arrow" aria-hidden="true">→</span>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>

          <div className="au-offer-controls">
            <div className="au-offer-dots">
              {Array.from({ length: maxOfferIdx + 1 }, (_, i) => (
                <button
                  key={i}
                  type="button"
                  className={`au-offer-dot ${offerIdx === i ? 'is-active' : ''}`}
                  onClick={() => setOfferIdx(i)}
                  aria-label={`View offer slide ${i + 1}`}
                />
              ))}
            </div>
            <div className="au-offer-arrows">
              <button
                type="button"
                className="products-arrow-btn"
                onClick={handlePrevOffer}
                aria-label="Previous offer category"
              >
                <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor">
                  <path d="M10.5 3.5L5 8l5.5 4.5V3.5z" />
                </svg>
              </button>
              <button
                type="button"
                className="products-arrow-btn"
                onClick={handleNextOffer}
                aria-label="Next offer category"
              >
                <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor">
                  <path d="M5.5 3.5L11 8l-5.5 4.5V3.5z" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          5. "Our Values" + "Sustainability & Responsibility" Full-Width Band
          ==================================================================== */}
      <section
        ref={registerRef('values')}
        className={`au-values-section ${visibleSections.values ? 'is-visible' : ''}`}
        aria-label="Our Values and Sustainability"
      >
        <div className="au-full-inner">
          <h2 className="au-section-heading">
            Our <span className="au-green-accent">Values</span>
          </h2>

          <div className="au-values-grid">
            <div className="au-value-item" style={{ '--val-i': 0 }}>
              <span className="au-value-icon" aria-hidden="true">
                <svg viewBox="0 0 36 36" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.75">
                  <path d="M8 28C10 16 18 8 30 6C28 18 20 26 8 28Z" strokeLinejoin="round" />
                  <path d="M8 28L18 18" strokeLinecap="round" />
                </svg>
              </span>
              <div>
                <h3 className="au-value-title">Grow Pure</h3>
                <p className="au-value-desc">
                  No harmful chemicals. No artificial shortcuts. Just natural goodness.
                </p>
              </div>
            </div>

            <div className="au-value-item" style={{ '--val-i': 1 }}>
              <span className="au-value-icon" aria-hidden="true">
                <svg viewBox="0 0 36 36" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.75">
                  <path
                    d="M18 30C18 30 6 22 6 13.5C6 9.5 9.2 6.5 13 6.5C15.4 6.5 17.2 7.8 18 9.6C18.8 7.8 20.6 6.5 23 6.5C26.8 6.5 30 9.5 30 13.5C30 22 18 30 18 30Z"
                    strokeLinejoin="round"
                  />
                  <path d="M13 17h3l1.5-3 2 6 1.5-3h2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <div>
                <h3 className="au-value-title">Live Healthy</h3>
                <p className="au-value-desc">
                  We make wellness easy with wholesome, practical, and authentic food.
                </p>
              </div>
            </div>

            <div className="au-value-item" style={{ '--val-i': 2 }}>
              <span className="au-value-icon" aria-hidden="true">
                <svg viewBox="0 0 36 36" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.75">
                  <circle cx="18" cy="12" r="4" />
                  <circle cx="9.5" cy="15" r="3" />
                  <circle cx="26.5" cy="15" r="3" />
                  <path d="M11 27c0-3.8 3.1-6.5 7-6.5s7 2.7 7 6.5" strokeLinecap="round" />
                  <path d="M5 27c0-2.7 2-4.8 4.8-4.8M31 27c0-2.7-2-4.8-4.8-4.8" strokeLinecap="round" />
                </svg>
              </span>
              <div>
                <h3 className="au-value-title">Lift Local</h3>
                <p className="au-value-desc">
                  We partner directly with Sri Lankan farmers to support communities and
                  create opportunities.
                </p>
              </div>
            </div>
          </div>

          {/* Sustainability & Responsibility Split Feature Banner */}
          <div className="au-sustain-banner">
            <div className="au-sustain-media">
              <img
                src="/assets/about-paddy.jpg"
                alt="Sri Lankan paddy harvest and sustainable farming"
                className="au-sustain-img"
                loading="lazy"
              />
              <div className="au-sustain-fade" aria-hidden="true" />
            </div>

            <div className="au-sustain-content">
              <div className="au-sustain-title-row">
                <svg viewBox="0 0 28 28" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path d="M6 22C8 12 15 6 24 5C22 15 16 21 6 22Z" strokeLinejoin="round" />
                  <path d="M6 22l8-8" strokeLinecap="round" />
                </svg>
                <h3 className="au-sustain-title">Sustainability &amp; Responsibility</h3>
              </div>
              <p className="au-sustain-desc">
                Sobako is more than a food brand—we are a movement. We actively support
                local farmers and source responsibly grown ingredients. We are committed to
                sustainable practices and eco-friendly packaging, because caring for your
                health must also mean caring for the planet.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          6. "The Sobako Movement" & "Our Achievements" Split Section
          ==================================================================== */}
      <section
        ref={registerRef('movement')}
        className={`au-movement-section ${visibleSections.movement ? 'is-visible' : ''}`}
        aria-label="The Sobako Movement and Achievements"
      >
        <div className="au-full-inner au-movement-grid">
          <div className="au-movement-copy">
            <h2 className="au-section-heading">
              The <span className="au-green-accent">Sobako</span> Movement
            </h2>
            <p className="au-movement-text">
              In Sri Lanka, having a cup of porridge in the morning has been a tradition for
              generations. We believe this nourishing habit deserves a proud revival.
            </p>
            <p className="au-movement-highlight">Our dream is simple yet powerful:</p>
            <p className="au-movement-text">
              To make a cup of porridge every morning a proud daily ritual for every Sri
              Lankan home.
            </p>
            <p className="au-movement-text">
              Sobako is not just a food business. We are building a healthy lifestyle
              movement—one that reconnects people with their roots, strengthens immunity,
              supports local agriculture, and promotes conscious living.
            </p>
          </div>

          <div className="au-achievements-card">
            <div className="au-achievements-head">
              <span className="au-award-badge" aria-hidden="true">
                <svg viewBox="0 0 28 28" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.9">
                  <circle cx="14" cy="11" r="6.5" />
                  <path d="M10.5 16.5L9 24l5-2.5 5 2.5-1.5-7.5" strokeLinejoin="round" />
                </svg>
              </span>
              <h3 className="au-achievements-title">Our Achievements</h3>
            </div>

            <ul className="au-achievements-list">
              {ACHIEVEMENTS.map((award, idx) => (
                <li key={award} style={{ '--aw-i': idx }}>
                  <span className="au-check-circle" aria-hidden="true">✓</span>
                  <span>{award}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
