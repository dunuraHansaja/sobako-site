import React, { useState, useEffect, useRef } from 'react';

const B2B_CATALOG_SECTIONS = [
  {
    id: 'dehydrated-fruits',
    title: 'Dehydrated Fruits',
    countLabel: '7 products',
    description:
      'Building international market presence with growing global partnerships.',
    bgImage: '/assets/recipe-featured-1.jpg',
    products: [
      {
        id: 'df-1',
        title: 'Dehydrated Kohila – 100g',
        desc: 'Carefully dried kohila (Lasia root) slices, known for their nutritional benefits. Perfect for traditional dishes and healthy meals.',
        image: '/assets/blog-rice-bowls.jpg',
      },
      {
        id: 'df-2',
        title: 'Dehydrated Jackfruit – 100g',
        desc: 'Sun-dried Sri Lankan young jackfruit pieces crafted to preserve natural sweetness, fibre, and authentic tropical aroma.',
        image: '/assets/blog-platter.jpg',
      },
      {
        id: 'df-3',
        title: 'Dehydrated Mango – 100g',
        desc: 'Ripe Ceylon mango slices gently dehydrated without added sugar or preservatives for export retail and bulk supply.',
        image: '/assets/recipe-featured-1.jpg',
      },
      {
        id: 'df-4',
        title: 'Dehydrated Pineapple – 100g',
        desc: 'Golden Sri Lankan pineapple rings naturally dried to lock in bright tangy flavour and long shelf stability.',
        image: '/assets/blog-feature-2.jpg',
      },
      {
        id: 'df-5',
        title: 'Dehydrated Papaya – 100g',
        desc: 'Naturally sweet Ceylon red papaya strips prepared under ISO 22000 & HACCP export food safety standards.',
        image: '/assets/blog-featured-tin.jpg',
      },
    ],
  },
  {
    id: 'curry-mixes',
    title: 'Curry Mixes',
    countLabel: '7 products',
    description:
      'Building international market presence with growing global partnerships.',
    bgImage: '/assets/blog-platter.jpg',
    products: [
      {
        id: 'cm-1',
        title: 'Meat Curry Mix – 350g',
        desc: 'Roasted Sri Lankan spice blend crafted with Ceylon cinnamon, coriander, cumin, and black pepper for rich authentic curries.',
        image: '/assets/blog-platter.jpg',
      },
      {
        id: 'cm-2',
        title: 'Biryani Mix – 350g',
        desc: 'Aromatic heritage biryani spice mix balanced with cardamom, cloves, star anise, and toasted fennel for global kitchens.',
        image: '/assets/blog-biryani-bowl.jpg',
      },
      {
        id: 'cm-3',
        title: 'Fish Ambul Thiyal Mix – 250g',
        desc: 'Traditional southern Sri Lankan black pepper & goraka spice blend formulated for authentic sour fish curry.',
        image: '/assets/blog-curry-plate.jpg',
      },
      {
        id: 'cm-4',
        title: 'Roasted Curry Powder – 350g',
        desc: 'Slow-roasted Ceylon curry powder milled in small batches to preserve volatile spice oils and deep colour.',
        image: '/assets/blog-rice-bowls.jpg',
      },
      {
        id: 'cm-5',
        title: 'Unroasted Curry Powder – 350g',
        desc: 'Light, fragrant everyday Sri Lankan curry powder ideal for vegetable, dhal, and coconut-milk based dishes.',
        image: '/assets/recipe-featured-2.jpg',
      },
    ],
  },
  {
    id: 'spices',
    title: 'Spices',
    countLabel: '7 products',
    description:
      'Building international market presence with growing global partnerships.',
    bgImage: '/assets/blog-biryani-bowl.jpg',
    products: [
      {
        id: 'sp-1',
        title: 'Ceylon Goraka (Garcinia) – 200g',
        desc: 'Naturally sun-cured Sri Lankan garcinia cambogia prized for its tangy depth in traditional seafood and meat dishes.',
        image: '/assets/blog-curry-plate.jpg',
      },
      {
        id: 'sp-2',
        title: 'Black Pepper Whole – 350g',
        desc: 'High-piperine Sri Lankan estate black peppercorns cleaned, graded, and packed for international wholesale markets.',
        image: '/assets/blog-rice-bowls.jpg',
      },
      {
        id: 'sp-3',
        title: 'Ceylon Cinnamon Quills – 250g',
        desc: 'True Alba & C5 grade Ceylon cinnamon quills hand-peeled by heritage artisans in southern Sri Lanka.',
        image: '/assets/blog-platter.jpg',
      },
      {
        id: 'sp-4',
        title: 'Pure Turmeric Powder – 300g',
        desc: 'Vibrant golden Sri Lankan heirloom turmeric rich in natural curcumin, stone-milled with zero fillers.',
        image: '/assets/blog-biryani-bowl.jpg',
      },
      {
        id: 'sp-5',
        title: 'Green Cardamom Pods – 150g',
        desc: 'Hand-picked highland Ceylon cardamom pods delivering intense sweet-spicy aroma for culinary and tea blends.',
        image: '/assets/recipe-featured-3.jpg',
      },
    ],
  },
  {
    id: 'ready-to-eat',
    title: 'Ready to Eat',
    countLabel: '7 products',
    description:
      'Building international market presence with growing global partnerships.',
    bgImage: '/assets/blog-curry-plate.jpg',
    products: [
      {
        id: 'rte-1',
        title: 'Polos (Young Jackfruit) Curry – 350g',
        desc: 'Slow-simmered traditional Sri Lankan young jackfruit curry in roasted spices, retort-packed for convenient heat-and-eat meals.',
        image: '/assets/blog-curry-plate.jpg',
      },
      {
        id: 'rte-2',
        title: 'Brinjal Moju – 300g',
        desc: 'Sweet, tangy, and spiced Sri Lankan eggplant pickle prepared with caramelized onions, mustard, and Ceylon spices.',
        image: '/assets/blog-platter.jpg',
      },
      {
        id: 'rte-3',
        title: 'Seeni Sambol – 250g',
        desc: 'Caramelized red onion relish infused with tamarind, cinnamon, and curry leaves — ready to serve with rice or bread.',
        image: '/assets/blog-biryani-bowl.jpg',
      },
      {
        id: 'rte-4',
        title: 'Tempered Dhal Curry – 350g',
        desc: 'Creamy red lentil curry simmered in pure coconut milk and tempered with mustard seeds and roasted curry leaves.',
        image: '/assets/recipe-featured-1.jpg',
      },
      {
        id: 'rte-5',
        title: 'Ambul Thiyal Ready Pack – 300g',
        desc: 'Authentic southern-style black pepper & goraka curry prepared for effortless serving anywhere in the world.',
        image: '/assets/blog-feature-2.jpg',
      },
    ],
  },
  {
    id: 'kithul-coconut',
    title: 'Kithul & Coconut Based Products',
    countLabel: '6 products',
    description:
      'Building international market presence with growing global partnerships.',
    bgImage: '/assets/blog-feature-2.jpg',
    products: [
      {
        id: 'kc-1',
        title: 'Pure Kithul Treacle – 350ml',
        desc: '100% pure Sri Lankan fishtail palm nectar tapped by rural village artisans — low-GI natural sweetener for desserts and porridge.',
        image: '/assets/blog-feature-2.jpg',
      },
      {
        id: 'kc-2',
        title: 'Organic Virgin Coconut Oil – 500ml',
        desc: 'Cold-pressed from fresh Ceylon coconuts to preserve natural lauric acid, crisp aroma, and culinary versatility.',
        image: '/assets/recipe-featured-2.jpg',
      },
      {
        id: 'kc-3',
        title: 'Coconut Milk Powder – 300g',
        desc: 'Rich, creamy spray-dried Ceylon coconut milk powder for instant curries, kenda, and plant-based baking.',
        image: '/assets/blog-featured-tin.jpg',
      },
      {
        id: 'kc-4',
        title: 'Kithul Jaggery – 250g',
        desc: 'Traditional solid kithul palm jaggery with rich caramel notes, hand-poured in small heritage batches.',
        image: '/assets/blog-rice-bowls.jpg',
      },
    ],
  },
  {
    id: 'traditional-rice-porridge',
    title: 'Traditional Rice Porridge',
    countLabel: '7 products',
    description:
      'Building international market presence with growing global partnerships.',
    bgImage: '/assets/blog-featured-tin.jpg',
    products: [
      {
        id: 'trp-1',
        title: 'Heenbovitiya Rice Porridge – 200g',
        desc: 'Authentic herbal porridge crafted with Sri Lankan heirloom red rice and restorative Heenbovitiya leaf extract.',
        image: '/assets/blog-featured-tin.jpg',
      },
      {
        id: 'trp-2',
        title: 'Corn & Rice Porridge – 200g',
        desc: 'Creamy, gluten-free Sri Lankan breakfast porridge combining heritage rice and golden sweet corn.',
        image: '/assets/recipe-featured-1.jpg',
      },
      {
        id: 'trp-3',
        title: 'Gotukola Herbal Porridge – 200g',
        desc: 'Time-honoured green kola kenda blend made with fresh Gotukola leaves and whole-grain heirloom rice.',
        image: '/assets/recipe-featured-3.jpg',
      },
      {
        id: 'trp-4',
        title: 'Kalu Heenati Porridge – 200g',
        desc: 'Antioxidant-rich dark heirloom rice porridge offering sustained natural energy for modern lifestyles.',
        image: '/assets/blog-feature-2.jpg',
      },
    ],
  },
  {
    id: 'rice',
    title: 'Rice',
    countLabel: '7 products',
    description:
      'Building international market presence with growing global partnerships.',
    bgImage: '/assets/blog-rice-bowls.jpg',
    products: [
      {
        id: 'rc-1',
        title: 'Suwandel Fragrant Rice – 800g',
        desc: 'Prized aromatic Sri Lankan white heirloom rice celebrated for its delicate floral fragrance and soft texture.',
        image: '/assets/blog-rice-bowls.jpg',
      },
      {
        id: 'rc-2',
        title: 'Batapolal Red Rice – 800g',
        desc: 'Unpolished traditional red rice packed with natural bran fibre, earthy aroma, and essential minerals.',
        image: '/assets/blog-kraft-pouches.jpg',
      },
      {
        id: 'rc-3',
        title: 'Kalu Heenati Rice – 800g',
        desc: 'Nutrient-dense dark red heirloom rice cherished in Sri Lankan Ayurvedic tradition for daily nourishment.',
        image: '/assets/blog-shelf-pouches.jpg',
      },
      {
        id: 'rc-4',
        title: 'Madathawalu Red Rice – 800g',
        desc: 'Wholesome classic Sri Lankan family red rice harvested by partner smallholder farmers across the island.',
        image: '/assets/blog-platter.jpg',
      },
    ],
  },
  {
    id: 'brine',
    title: 'Brine',
    countLabel: '5 products',
    description:
      'Building international market presence with growing global partnerships.',
    bgImage: '/assets/blog-shelf-pouches.jpg',
    products: [
      {
        id: 'br-1',
        title: 'Young Jackfruit in Brine – 400g',
        desc: 'Tender Sri Lankan young jackfruit (Polos) chunks preserved in light natural brine for curries and plant-based dishes.',
        image: '/assets/blog-shelf-pouches.jpg',
      },
      {
        id: 'br-2',
        title: 'Green Mango in Brine – 400g',
        desc: 'Crisp Sri Lankan green mango slices preserved in natural brine for tangy curries, salads, and pickles.',
        image: '/assets/blog-kraft-pouches.jpg',
      },
      {
        id: 'br-3',
        title: 'Breadfruit in Brine – 400g',
        desc: 'Authentic Sri Lankan breadfruit (Del) pieces packed fresh in brine for quick traditional coconut curries.',
        image: '/assets/blog-curry-plate.jpg',
      },
      {
        id: 'br-4',
        title: 'Kohila Stalks in Brine – 400g',
        desc: 'High-fibre Sri Lankan lasia stalks ready to cook straight from the pack with zero artificial preservatives.',
        image: '/assets/blog-rice-bowls.jpg',
      },
    ],
  },
];

function B2BCatalogBand({ section, onRequestQuote }) {
  const [slideIdx, setSlideIdx] = useState(0);
  const [touchOffset, setTouchOffset] = useState(0);
  const touchStartX = useRef(null);
  const maxIdx = Math.max(0, section.products.length - 2);

  const handlePrev = () =>
    setSlideIdx((prev) => (prev <= 0 ? maxIdx : prev - 1));
  const handleNext = () =>
    setSlideIdx((prev) => (prev >= maxIdx ? 0 : prev + 1));

  const handleTouchStart = (e) => {
    if (e.touches.length === 1) touchStartX.current = e.touches[0].clientX;
  };
  const handleTouchMove = (e) => {
    if (touchStartX.current !== null) {
      setTouchOffset(e.touches[0].clientX - touchStartX.current);
    }
  };
  const handleTouchEnd = () => {
    if (Math.abs(touchOffset) > 40) {
      if (touchOffset < 0) handleNext();
      else handlePrev();
    }
    touchStartX.current = null;
    setTouchOffset(0);
  };

  return (
    <section
      id={`b2b-cat-${section.id}`}
      className="b2bc-band"
      aria-label={section.title}
    >
      <div
        className="b2bc-band-bg"
        style={{ backgroundImage: `url(${section.bgImage})` }}
        aria-hidden="true"
      />
      <div className="b2bc-band-wash" aria-hidden="true" />

      <div className="b2bc-band-inner">
        {/* Left Info Column */}
        <div className="b2bc-info-col">
          <span className="b2bc-count">{section.countLabel}</span>
          <h2 className="b2bc-title">{section.title}</h2>
          <p className="b2bc-desc">{section.description}</p>
          <button
            type="button"
            className="b2bc-quote-btn"
            onClick={() => onRequestQuote && onRequestQuote(section.title)}
          >
            Request a Quote
          </button>
        </div>

        {/* Right Peek Carousel Column */}
        <div className="b2bc-carousel-col">
          <div
            className="b2bc-viewport"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            onTouchCancel={handleTouchEnd}
          >
            <div
              className={`b2bc-track ${touchOffset !== 0 ? 'is-dragging' : ''}`}
              style={{
                transform: `translateX(calc(-${slideIdx} * var(--b2bc-step, 29%) + ${touchOffset}px))`,
              }}
            >
              {section.products.map((prod) => (
                <div key={prod.id} className="b2bc-slide">
                  <article className="b2bc-card">
                    <div className="b2bc-card-media">
                      <img src={prod.image} alt={prod.title} loading="lazy" />
                    </div>
                    <div className="b2bc-card-body">
                      <h3 className="b2bc-card-title">{prod.title}</h3>
                      <p className="b2bc-card-desc">{prod.desc}</p>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>

          {/* Centered Pagination Dots + Right Cream Circular Arrows */}
          <div className="b2bc-controls">
            <div className="b2bc-dots" role="tablist" aria-label={`${section.title} slides`}>
              {Array.from({ length: maxIdx + 1 }, (_, i) => (
                <button
                  key={i}
                  type="button"
                  role="tab"
                  aria-selected={slideIdx === i}
                  aria-label={`Slide ${i + 1}`}
                  className={`b2bc-dot ${slideIdx === i ? 'is-active' : ''}`}
                  onClick={() => setSlideIdx(i)}
                />
              ))}
            </div>

            <div className="b2bc-arrows">
              <button
                type="button"
                className="products-arrow-btn"
                onClick={handlePrev}
                aria-label={`Previous ${section.title}`}
              >
                <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor">
                  <path d="M10.5 3.5L5 8l5.5 4.5V3.5z" />
                </svg>
              </button>
              <button
                type="button"
                className="products-arrow-btn"
                onClick={handleNext}
                aria-label={`Next ${section.title}`}
              >
                <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor">
                  <path d="M5.5 3.5L11 8l-5.5 4.5V3.5z" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function B2BCatalogPage({
  targetCategoryId,
  onBackToB2B,
}) {
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [quoteCategory, setQuoteCategory] = useState('');
  const [selectedInterests, setSelectedInterests] = useState([]);
  const [quoteSubmitted, setQuoteSubmitted] = useState(false);
  const [quoteForm, setQuoteForm] = useState({
    firstName: '',
    lastName: '',
    company: '',
    country: '',
    email: '',
    phone: '',
    message: '',
  });

  useEffect(() => {
    if (!targetCategoryId) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const timer = setTimeout(() => {
      const el = document.getElementById(`b2b-cat-${targetCategoryId}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 90);
    return () => clearTimeout(timer);
  }, [targetCategoryId]);

  useEffect(() => {
    if (!quoteModalOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setQuoteModalOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [quoteModalOpen]);

  const openQuoteModal = (categoryTitle) => {
    setQuoteCategory(categoryTitle);
    setSelectedInterests([categoryTitle]);
    setQuoteSubmitted(false);
    setQuoteModalOpen(true);
  };

  const toggleInterest = (title) => {
    setSelectedInterests((prev) =>
      prev.includes(title) ? prev.filter((item) => item !== title) : [...prev, title]
    );
  };

  const handleQuoteSubmit = (e) => {
    e.preventDefault();
    if (!quoteForm.firstName.trim() || !quoteForm.email.trim()) return;
    setQuoteSubmitted(true);
    setQuoteForm({
      firstName: '',
      lastName: '',
      company: '',
      country: '',
      email: '',
      phone: '',
      message: '',
    });
  };

  return (
    <div className="b2bc-page">
      <div className="b2bc-top-bar">
        <button
          type="button"
          className="pd-back-link"
          onClick={() => onBackToB2B && onBackToB2B()}
        >
          <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
            <path d="M12.5 5L7.5 10l5 5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span>Back to B2B Global Presence</span>
        </button>
      </div>

      {B2B_CATALOG_SECTIONS.map((sec) => (
        <B2BCatalogBand
          key={sec.id}
          section={sec}
          onRequestQuote={openQuoteModal}
        />
      ))}

      {/* Request a Quote Pop-up Modal */}
      {quoteModalOpen && (
        <div
          className="b2bc-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="b2bc-quote-title"
          onClick={() => setQuoteModalOpen(false)}
        >
          <div
            className="b2bc-modal-dialog"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="b2bc-modal-close"
              onClick={() => setQuoteModalOpen(false)}
              aria-label="Close quote modal"
            >
              ×
            </button>

            {quoteSubmitted ? (
              <div className="b2bc-modal-success" role="status">
                <div className="chk-success-icon" aria-hidden="true">✓</div>
                <span className="chk-success-kicker">EXPORT INQUIRY RECEIVED</span>
                <h2 className="b2bc-modal-title">Quote Request Submitted</h2>
                <p className="b2bc-modal-sub">
                  Thank you for your interest in <strong>{quoteCategory || 'Sobako Export Products'}</strong>.
                  Our Sri Lankan export partnerships team will respond with FOB/CIF pricing
                  within 24 business hours.
                </p>
                <button
                  type="button"
                  className="cart-primary-btn"
                  onClick={() => setQuoteModalOpen(false)}
                >
                  Back to Export Catalog
                </button>
              </div>
            ) : (
              <>
                <div className="b2bc-modal-head">
                  <div className="b2bc-modal-pills">
                    <span className="b2bc-modal-kicker">B2B EXPORT INQUIRY</span>
                    {quoteCategory && (
                      <span className="b2bc-modal-cat-pill">{quoteCategory}</span>
                    )}
                  </div>
                  <h2 id="b2bc-quote-title" className="b2bc-modal-title">
                    Request a Quote
                  </h2>
                  <p className="b2bc-modal-sub">
                    Share your requirements and our export desk will reply within 24 hours.
                  </p>
                </div>

                <form className="b2bc-modal-form" onSubmit={handleQuoteSubmit}>
                  <div className="chk-fields-grid">
                    <div className="chk-field">
                      <label htmlFor="qm-first">First Name *</label>
                      <input
                        id="qm-first"
                        type="text"
                        required
                        placeholder="First name"
                        value={quoteForm.firstName}
                        onChange={(e) =>
                          setQuoteForm((p) => ({ ...p, firstName: e.target.value }))
                        }
                      />
                    </div>
                    <div className="chk-field">
                      <label htmlFor="qm-last">Last Name</label>
                      <input
                        id="qm-last"
                        type="text"
                        placeholder="Last name"
                        value={quoteForm.lastName}
                        onChange={(e) =>
                          setQuoteForm((p) => ({ ...p, lastName: e.target.value }))
                        }
                      />
                    </div>

                    <div className="chk-field">
                      <label htmlFor="qm-company">Company Name *</label>
                      <input
                        id="qm-company"
                        type="text"
                        required
                        placeholder="Your business / distributor name"
                        value={quoteForm.company}
                        onChange={(e) =>
                          setQuoteForm((p) => ({ ...p, company: e.target.value }))
                        }
                      />
                    </div>
                    <div className="chk-field">
                      <label htmlFor="qm-country">Destination Country *</label>
                      <input
                        id="qm-country"
                        type="text"
                        required
                        placeholder="e.g. UK, Canada, UAE, Australia"
                        value={quoteForm.country}
                        onChange={(e) =>
                          setQuoteForm((p) => ({ ...p, country: e.target.value }))
                        }
                      />
                    </div>

                    <div className="chk-field">
                      <label htmlFor="qm-email">Business Email *</label>
                      <input
                        id="qm-email"
                        type="email"
                        required
                        placeholder="buyer@company.com"
                        value={quoteForm.email}
                        onChange={(e) =>
                          setQuoteForm((p) => ({ ...p, email: e.target.value }))
                        }
                      />
                    </div>
                    <div className="chk-field">
                      <label htmlFor="qm-phone">Phone / WhatsApp</label>
                      <input
                        id="qm-phone"
                        type="tel"
                        placeholder="+44 / +94 ..."
                        value={quoteForm.phone}
                        onChange={(e) =>
                          setQuoteForm((p) => ({ ...p, phone: e.target.value }))
                        }
                      />
                    </div>
                  </div>

                  <div className="b2bc-modal-interests">
                    <span className="b2bc-interests-label">Products of Interest</span>
                    <div className="b2bc-interests-pills">
                      {B2B_CATALOG_SECTIONS.map((sec) => {
                        const active = selectedInterests.includes(sec.title);
                        return (
                          <button
                            key={sec.id}
                            type="button"
                            className={`b2bc-interest-chip ${active ? 'is-selected' : ''}`}
                            onClick={() => toggleInterest(sec.title)}
                          >
                            {active && <span aria-hidden="true">✓ </span>}
                            {sec.title}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="chk-field">
                    <label htmlFor="qm-msg">Order Volume / Packaging Notes</label>
                    <textarea
                      id="qm-msg"
                      rows={3}
                      className="b2bc-modal-textarea"
                      placeholder="Estimated quantity, private-label or bulk pack preferences, target shipping port..."
                      value={quoteForm.message}
                      onChange={(e) =>
                        setQuoteForm((p) => ({ ...p, message: e.target.value }))
                      }
                    />
                  </div>

                  <div className="b2bc-modal-footer">
                    <button
                      type="button"
                      className="b2bc-modal-cancel"
                      onClick={() => setQuoteModalOpen(false)}
                    >
                      Cancel
                    </button>
                    <button type="submit" className="cart-primary-btn">
                      Send Quote Request →
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
