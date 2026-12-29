import React, { useState, useEffect, useRef } from 'react';
import {
  WORLD_MAP_VIEWBOX,
  ORIGIN_COORDS,
  EXPORT_DESTINATIONS,
  WORLD_COUNTRIES,
} from '../data/worldMapData.js';

const EXPORT_CATEGORIES = [
  {
    id: 'dehydrated-fruits',
    label: 'Dehydrated Fruits',
    image: '/assets/recipe-featured-1.jpg',
    subtitle: 'Sun-dried tropical mango, pineapple, papaya & jackfruit packs',
  },
  {
    id: 'curry-mixes',
    label: 'Curry Mixes',
    image: '/assets/blog-platter.jpg',
    subtitle: 'Authentic roasted Sri Lankan spice & curry blends for global kitchens',
  },
  {
    id: 'spices',
    label: 'Spices',
    image: '/assets/blog-biryani-bowl.jpg',
    subtitle: 'Ceylon cinnamon, black pepper, cardamom & cloves direct from origin',
  },
  {
    id: 'ready-to-eat',
    label: 'Ready to Eat',
    image: '/assets/blog-curry-plate.jpg',
    subtitle: 'Convenient retort & heat-and-eat Sri Lankan heritage meals',
  },
  {
    id: 'kithul-coconut',
    label: 'Kithul & Coconut Based Products',
    image: '/assets/blog-feature-2.jpg',
    subtitle: 'Pure kithul treacle, jaggery, virgin coconut oil & coconut milk powder',
  },
  {
    id: 'traditional-rice-porridge',
    label: 'Traditional Rice Porridge',
    image: '/assets/blog-featured-tin.jpg',
    subtitle: 'Heenbovitiya, Gotukola & Corn heritage rice porridge in export packs',
  },
  {
    id: 'rice',
    label: 'Rice',
    image: '/assets/blog-rice-bowls.jpg',
    subtitle: 'Suwandel, Kalu Heenati, Madathawalu & Batapolal heirloom grains',
  },
  {
    id: 'brine',
    label: 'Brine',
    image: '/assets/blog-shelf-pouches.jpg',
    subtitle: 'Young jackfruit (Polos) & green mango preserved in natural brine',
  },
];

const WHY_PARTNER_ITEMS = [
  {
    title: 'Reliable Export Supply',
    description:
      'We understand your business needs and provide consistent export solutions with reliable, on-time international delivery.',
  },
  {
    title: 'Product Variety',
    description:
      'Over 8 authentic Sri Lankan food lines—from heirloom rice and herbal porridges to spices, coconut, and ready-to-eat packs.',
  },
  {
    title: 'Long-Term Business Growth',
    description:
      'Flexible private-label, bulk wholesale, and distributor support backed by ISO 22000, HACCP, USDA Organic, and FDA certifications.',
  },
];

export default function B2BPage({ onOpenCategory }) {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    companyName: '',
    country: '',
    email: '',
    comment: '',
  });
  const [selectedProducts, setSelectedProducts] = useState([]);
  const [submitted, setSubmitted] = useState(false);
  const [catsVisible, setCatsVisible] = useState(false);
  const [whyVisible, setWhyVisible] = useState(false);

  const formRef = useRef(null);
  const catsRef = useRef(null);
  const whyRef = useRef(null);

  useEffect(() => {
    const observeOnce = (el, onVisible, threshold = 0.14) => {
      if (!el) return () => { };
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              onVisible(true);
              obs.disconnect();
            }
          });
        },
        { threshold }
      );
      obs.observe(el);
      return () => obs.disconnect();
    };

    const cleanCats = observeOnce(catsRef.current, setCatsVisible, 0.08);
    const cleanWhy = observeOnce(whyRef.current, setWhyVisible, 0.16);
    return () => {
      cleanCats();
      cleanWhy();
    };
  }, []);

  const toggleProductInterest = (label) => {
    setSelectedProducts((prev) =>
      prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label]
    );
  };

  const handleBannerClick = (cat) => {
    if (onOpenCategory) {
      onOpenCategory(cat.id);
      return;
    }
    setSelectedProducts((prev) =>
      prev.includes(cat.label) ? prev : [...prev, cat.label]
    );
    if (formRef.current && window.innerWidth <= 960) {
      formRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.firstName.trim() || !formData.email.trim()) return;
    setSubmitted(true);
    setFormData({
      firstName: '',
      lastName: '',
      companyName: '',
      country: '',
      email: '',
      comment: '',
    });
    setSelectedProducts([]);
    setTimeout(() => setSubmitted(false), 5000);
  };

  const scrollToQuoteForm = () => {
    if (formRef.current) {
      formRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="b2b-page">
      {/* ====================================================================
          1. Global Export Map Hero ("Exporting Since 2021")
          ==================================================================== */}
      <section className="b2b-map-hero" aria-label="Sobako Global Export Network">
        <div className="b2b-map-canvas">
          <svg
            className="b2b-world-svg"
            viewBox={WORLD_MAP_VIEWBOX}
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            aria-label="World map highlighting Sobako export routes from Sri Lanka to Canada, UK, UAE, Qatar, Israel, Australia, and New Zealand"
          >
            {/* Real World Countries (Light Grey) & Sobako Export Destinations (Green) */}
            <g>
              {WORLD_COUNTRIES.map((country) => (
                <path
                  key={country.id}
                  d={country.d}
                  className={
                    country.isExport || country.isOrigin
                      ? 'b2b-land-export'
                      : 'b2b-land-neutral'
                  }
                >
                  {country.name ? <title>{country.name}</title> : null}
                </path>
              ))}
            </g>

            {/* Animated Dashed Export Route Arcs Originating from Sri Lanka */}
            <g className="b2b-export-routes" stroke="#5b8c52" strokeWidth="1.45" strokeDasharray="5 5" fill="none">
              {EXPORT_DESTINATIONS.map((dest) => {
                const [ox, oy] = ORIGIN_COORDS;
                const [dx, dy] = dest.coords;
                const mx = (ox + dx) / 2;
                const dist = Math.hypot(dx - ox, dy - oy);
                const lift = Math.min(115, Math.max(26, dist * 0.22));
                const cy = Math.min(oy, dy) - lift;
                return (
                  <path
                    key={dest.name}
                    d={`M${ox} ${oy} Q${mx.toFixed(1)} ${cy.toFixed(1)} ${dx} ${dy}`}
                  />
                );
              })}
            </g>

            {/* Destination Beacon Dots & Ripples */}
            <g>
              {EXPORT_DESTINATIONS.map((dest, idx) => (
                <g key={dest.name} style={{ '--dest-i': idx }}>
                  <circle
                    cx={dest.coords[0]}
                    cy={dest.coords[1]}
                    r="8.5"
                    fill="#1b5e34"
                    opacity="0.22"
                    className="b2b-dest-pulse"
                  />
                  <circle
                    cx={dest.coords[0]}
                    cy={dest.coords[1]}
                    r="3.6"
                    fill="#1b5e34"
                    stroke="#ffffff"
                    strokeWidth="1.3"
                    className="b2b-dest-dot"
                  >
                    <title>{dest.name}</title>
                  </circle>
                </g>
              ))}
            </g>

            {/* Sri Lanka Origin Beacon */}
            <g className="b2b-origin-pin">
              <circle
                cx={ORIGIN_COORDS[0]}
                cy={ORIGIN_COORDS[1]}
                r="11"
                fill="#0d6835"
                opacity="0.24"
                className="b2b-origin-pulse"
              />
              <circle
                cx={ORIGIN_COORDS[0]}
                cy={ORIGIN_COORDS[1]}
                r="4.8"
                fill="#0d6835"
                stroke="#ffffff"
                strokeWidth="1.6"
              >
                <title>Sri Lanka (Sobako Origin)</title>
              </circle>
            </g>
          </svg>

          {/* 3-Card Hero Highlight Strip */}
          <div className="b2b-hero-cards">
            <div className="b2b-since-card" style={{ '--hero-i': 0 }}>
              <div className="b2b-since-icon" aria-hidden="true">
                <svg viewBox="0 0 48 48" width="42" height="42" fill="none" stroke="currentColor" strokeWidth="2.1">
                  <circle cx="21" cy="21" r="14" />
                  <ellipse cx="21" cy="21" rx="6.5" ry="14" />
                  <path d="M7 21h28M9.5 13.5h23M9.5 28.5h16" strokeLinecap="round" />
                  <rect x="24" y="25" width="16" height="13" rx="2" fill="#f3f8f2" stroke="currentColor" strokeWidth="2.1" />
                  <path d="M29 25v3.5h6V25" strokeLinecap="round" />
                </svg>
              </div>
              <h2 className="b2b-since-title">Exporting Since 2021</h2>
              <p className="b2b-since-sub">
                Building international market presence with growing global partnerships.
              </p>
            </div>

            <div className="b2b-since-card" style={{ '--hero-i': 1 }}>
              <div className="b2b-since-icon" aria-hidden="true">
                <svg viewBox="0 0 48 48" width="44" height="44" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="24" cy="18" r="11" />
                  <ellipse cx="24" cy="18" rx="4.5" ry="11" />
                  <path d="M13 18h22M15 12h18" strokeLinecap="round" />
                  <circle cx="24" cy="18" r="4.2" fill="#f3f8f2" stroke="currentColor" strokeWidth="2" />
                  <circle cx="24" cy="18" r="1.6" fill="currentColor" stroke="none" />
                  <path
                    d="M11 33.5l5.5-4.2c1.2-.9 2.8-1 4.1-.2l5.2 2.8c1.1.6 2.5.4 3.4-.5l5.5-5.2c1-.9 2.5-.8 3.3.3.7.9.6 2.2-.3 3l-8.4 7.7c-1.3 1.2-3.1 1.7-4.8 1.3l-8.2-1.8-4.5 3.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <h2 className="b2b-since-title is-green">Serving 7 Countries</h2>
              <p className="b2b-since-sub">
                Trusted by overseas buyers across multiple international professional markets.
              </p>
            </div>

            <div className="b2b-since-card" style={{ '--hero-i': 2 }}>
              <div className="b2b-since-icon" aria-hidden="true">
                <svg viewBox="0 0 56 56" width="48" height="48" fill="none">
                  <circle cx="28" cy="28" r="24" stroke="currentColor" strokeWidth="2" />
                  <circle cx="28" cy="28" r="17.5" stroke="currentColor" strokeWidth="1.2" />
                  <path
                    d="M27.6 15.5c1.5 1.8 3.2 4.5 3.6 7.5.4 2.7-.2 5.4-1.7 7.1-1.3 1.5-3.4 1.6-4.7.3-1.2-1.2-1.2-3.4-.7-5.6.5-2.1 1.3-4.6 2.3-7.6.3-.9.7-1.4 1.2-1.7z"
                    fill="currentColor"
                  />
                  <circle cx="13.5" cy="28" r="1.4" fill="currentColor" />
                  <circle cx="42.5" cy="28" r="1.4" fill="currentColor" />
                  <text
                    x="28"
                    y="12.5"
                    textAnchor="middle"
                    fontSize="5.2"
                    fontWeight="700"
                    fill="currentColor"
                    letterSpacing="0.5"
                  >
                    MADE IN
                  </text>
                  <text
                    x="28"
                    y="47.2"
                    textAnchor="middle"
                    fontSize="4.8"
                    fontWeight="700"
                    fill="currentColor"
                    letterSpacing="0.4"
                  >
                    SRI LANKA
                  </text>
                </svg>
              </div>
              <h2 className="b2b-since-title is-green">Sri Lankan Origin Products</h2>
              <p className="b2b-since-sub">
                Authentic, high-quality food products sourced with care.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          2. "Our Global Presence" Header Bar + Main 2-Column Export Section
          ==================================================================== */}
      <section className="b2b-main-section" aria-label="Global Presence and Export Inquiry">
        <div className="b2b-container">
          {/* Top Presence Header + Become a Partner CTA */}
          <header className="b2b-presence-header">
            <div className="b2b-presence-text">
              <h1 className="b2b-presence-title">
                Our <span className="b2b-green-text">Global</span> Presence
              </h1>
              <p className="b2b-presence-countries">
                UK | Canada | Australia | New Zealand | UAE | Qatar | Israel
              </p>
            </div>

            <button
              type="button"
              className="b2b-partner-btn"
              onClick={scrollToQuoteForm}
            >
              Become a Partner
            </button>
          </header>

          {/* 2-Column Grid: Left Quote Form + Right 8 Product Category Banners */}
          <div className="b2b-grid">
            {/* Left Sidebar: Request a Quote Form + Direct Export Contacts */}
            <aside className="b2b-left-col" ref={formRef}>
              <div className="b2b-quote-card">
                <h2 className="b2b-quote-heading">Request a Quote</h2>

                {submitted ? (
                  <div className="b2b-quote-success" role="status">
                    <div className="b2b-success-badge">✓</div>
                    <h3>Quote Request Sent</h3>
                    <p>
                      Thank you! Our export partnerships team will respond within 24 business hours.
                    </p>
                  </div>
                ) : (
                  <form className="b2b-quote-form" onSubmit={handleSubmit}>
                    <div className="b2b-field">
                      <label className="b2b-label" htmlFor="b2b-first-name">
                        Full Name
                      </label>
                      <div className="b2b-name-split">
                        <input
                          id="b2b-first-name"
                          type="text"
                          required
                          placeholder="First"
                          value={formData.firstName}
                          onChange={(e) =>
                            setFormData((p) => ({ ...p, firstName: e.target.value }))
                          }
                          className="b2b-input"
                        />
                        <input
                          id="b2b-last-name"
                          type="text"
                          placeholder="Last"
                          aria-label="Last Name"
                          value={formData.lastName}
                          onChange={(e) =>
                            setFormData((p) => ({ ...p, lastName: e.target.value }))
                          }
                          className="b2b-input"
                        />
                      </div>
                    </div>

                    <div className="b2b-field">
                      <label className="b2b-label" htmlFor="b2b-company">
                        Company Name
                      </label>
                      <input
                        id="b2b-company"
                        type="text"
                        placeholder="Your company"
                        value={formData.companyName}
                        onChange={(e) =>
                          setFormData((p) => ({ ...p, companyName: e.target.value }))
                        }
                        className="b2b-input"
                      />
                    </div>

                    <div className="b2b-field">
                      <label className="b2b-label" htmlFor="b2b-country">
                        Country
                      </label>
                      <input
                        id="b2b-country"
                        type="text"
                        placeholder="Destination country"
                        value={formData.country}
                        onChange={(e) =>
                          setFormData((p) => ({ ...p, country: e.target.value }))
                        }
                        className="b2b-input"
                      />
                    </div>

                    <div className="b2b-field">
                      <label className="b2b-label" htmlFor="b2b-email">
                        Email
                      </label>
                      <input
                        id="b2b-email"
                        type="email"
                        required
                        placeholder="you@company.com"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData((p) => ({ ...p, email: e.target.value }))
                        }
                        className="b2b-input"
                      />
                    </div>

                    {/* Select Products of Interest Checkboxes */}
                    <div className="b2b-field">
                      <span className="b2b-label">Select Products of Interest</span>
                      <div className="b2b-checkbox-list">
                        {EXPORT_CATEGORIES.map((cat) => {
                          const checked = selectedProducts.includes(cat.label);
                          return (
                            <label
                              key={cat.id}
                              className={`b2b-checkbox-row ${checked ? 'is-checked' : ''}`}
                            >
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => toggleProductInterest(cat.label)}
                                className="b2b-checkbox-native"
                              />
                              <span className="b2b-checkbox-dot" aria-hidden="true">
                                {checked && (
                                  <svg viewBox="0 0 14 14" width="10" height="10" fill="none" stroke="currentColor" strokeWidth="2.4">
                                    <path d="M2.5 7.2l3 3 6-6" strokeLinecap="round" strokeLinejoin="round" />
                                  </svg>
                                )}
                              </span>
                              <span className="b2b-checkbox-text">{cat.label}</span>
                            </label>
                          );
                        })}
                      </div>
                    </div>

                    <div className="b2b-field">
                      <label className="b2b-label" htmlFor="b2b-comment">
                        Comment or Message
                      </label>
                      <textarea
                        id="b2b-comment"
                        rows={4}
                        placeholder="Order volume, packaging preferences or inquiry..."
                        value={formData.comment}
                        onChange={(e) =>
                          setFormData((p) => ({ ...p, comment: e.target.value }))
                        }
                        className="b2b-input b2b-textarea"
                      />
                    </div>

                    <button type="submit" className="b2b-send-btn">
                      Send
                    </button>
                  </form>
                )}
              </div>

              {/* Direct Export Contacts Below Form */}
              <div className="b2b-direct-card" aria-label="Direct Export Contact Channels">
                <div className="b2b-direct-header">
                  <span className="b2b-direct-title">Direct Export Desk</span>
                  <span className="b2b-direct-badge">24h Response</span>
                </div>

                <div className="b2b-direct-list">
                  <a href="mailto:exports@sobakoproducts.com" className="b2b-contact-item">
                    <span className="b2b-contact-badge" aria-hidden="true">
                      <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor">
                        <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" />
                      </svg>
                    </span>
                    <span className="b2b-contact-meta">
                      <span className="b2b-contact-kicker">Email</span>
                      <span className="b2b-contact-value">exports@sobakoproducts.com</span>
                    </span>
                    <span className="b2b-contact-arrow" aria-hidden="true">→</span>
                  </a>

                  <a href="tel:+94112682684" className="b2b-contact-item">
                    <span className="b2b-contact-badge" aria-hidden="true">
                      <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor">
                        <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z" />
                      </svg>
                    </span>
                    <span className="b2b-contact-meta">
                      <span className="b2b-contact-kicker">Hotline</span>
                      <span className="b2b-contact-value">011 268 2684</span>
                    </span>
                    <span className="b2b-contact-arrow" aria-hidden="true">→</span>
                  </a>

                  <a
                    href="https://wa.me/94765841236"
                    target="_blank"
                    rel="noreferrer"
                    className="b2b-contact-item"
                  >
                    <span className="b2b-contact-badge is-whatsapp" aria-hidden="true">
                      <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor">
                        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.79 14.01c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.17-4.94-4.36-.14-.2-1.18-1.57-1.18-3 0-1.43.75-2.13 1.01-2.42.27-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.59.82 2.01.89 2.16.07.15.12.32.02.52-.1.19-.15.32-.29.49-.15.17-.3.38-.43.51-.14.15-.3.31-.13.6.17.29.75 1.24 1.61 2.01 1.11.99 2.04 1.29 2.33 1.44.29.15.46.12.63-.07.17-.19.72-.84.91-1.13.2-.29.39-.24.66-.15.27.1 1.7.8 1.99.95.29.14.48.21.55.33.08.13.08.73-.16 1.41z" />
                      </svg>
                    </span>
                    <span className="b2b-contact-meta">
                      <span className="b2b-contact-kicker">WhatsApp</span>
                      <span className="b2b-contact-value">+94 76 584 1236</span>
                    </span>
                    <span className="b2b-contact-arrow" aria-hidden="true">→</span>
                  </a>
                </div>
              </div>
            </aside>

            {/* Right Column: 8 Export Category Banners + "Why Partner With Sobako Products" */}
            <div className="b2b-right-col">
              <div
                ref={catsRef}
                className={`b2b-categories-stack ${catsVisible ? 'is-visible' : ''}`}
              >
                {EXPORT_CATEGORIES.map((cat, idx) => {
                  const isSelected = selectedProducts.includes(cat.label);
                  return (
                    <article
                      key={cat.id}
                      className={`b2b-cat-banner ${isSelected ? 'is-selected' : ''}`}
                      style={{ '--b2b-i': idx }}
                      onClick={() => handleBannerClick(cat)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          handleBannerClick(cat);
                        }
                      }}
                      aria-label={`View ${cat.label} export catalog`}
                    >
                      <img
                        src={cat.image}
                        alt={cat.label}
                        className="b2b-cat-bg"
                        loading="lazy"
                      />
                      <div className="b2b-cat-scrim" aria-hidden="true" />
                      <div className="b2b-cat-pill">
                        {isSelected && (
                          <svg viewBox="0 0 14 14" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
                            <path d="M2.5 7.2l3 3 6-6" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        )}
                        <span>{cat.label}</span>
                      </div>
                    </article>
                  );
                })}
              </div>

              {/* "Why Partner With Sobako Products" Section */}
              <div
                ref={whyRef}
                className={`b2b-why-section ${whyVisible ? 'is-visible' : ''}`}
              >
                <h2 className="b2b-why-heading">
                  Why Partner With <span className="b2b-green-text">Sobako</span> Products
                </h2>

                <div className="b2b-why-grid">
                  {WHY_PARTNER_ITEMS.map((item, idx) => (
                    <div
                      key={item.title}
                      className="b2b-why-item"
                      style={{ '--why-i': idx }}
                    >
                      <h3 className="b2b-why-title">{item.title}</h3>
                      <p className="b2b-why-desc">{item.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
