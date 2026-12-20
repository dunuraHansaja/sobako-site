import React, { useState, useEffect, useMemo } from 'react';

const BLOG_CATEGORIES = [
  'All',
  'Wellness & Nutrition',
  'Product Stories',
  'Company News',
  'News',
  'Food',
  'Lifestyle & Heritage',
];

const HERO_TALL_CAROUSEL = [
  {
    id: 'tall-1',
    isNew: true,
    category: 'Food',
    title: 'Traditional Rice Varieties You Should Try',
    excerpt:
      'Explore traditional Sri Lankan rice varieties and their unique flavours, nutrition, and everyday uses.',
    date: 'Nov 28, 2026',
    readTime: '6 min read',
    image: '/assets/blog-featured-tin.jpg',
    author: 'Sobako Editorial',
    views: 239,
    paragraphs: [
      'A traditional Sri Lankan grain, Heen Bovitiya (Osbeckia octandra) paired with heirloom red rice offers remarkable natural wellness benefits for your everyday diet. For generations, Sri Lankan households have cherished these unpolished grains for their slow-releasing energy, rich mineral profile, and comforting aroma.',
      'Unlike heavily refined modern grains, traditional varieties such as Suwandel, Kalu Heenati, Madathawalu, and Kuruluthuda retain their outer bran layers packed with dietary fiber, iron, zinc, and natural plant antioxidants.',
      'Whether enjoyed as a warm morning porridge or a wholesome lunchtime rice and curry platter, introducing Sobako’s carefully selected traditional grains into your kitchen reconnects your family with authentic Sri Lankan culinary heritage.',
    ],
    highlights: [
      'Naturally gluten-free and rich in slow-digesting complex carbohydrates.',
      'Supports healthy liver function and gentle morning digestion with Heen Bovitiya.',
      'Packed with natural iron, B-vitamins, and protective plant antioxidants.',
      'Cultivated using sustainable Sri Lankan farming traditions with zero preservatives.',
    ],
  },
  {
    id: 'tall-2',
    isNew: true,
    category: 'Wellness & Nutrition',
    title: 'Morning Kola Kenda: Sri Lanka’s Herbal Tonic',
    excerpt:
      'How tender botanical leaves and heirloom red rice come together for gentle, lasting morning vitality.',
    date: 'Nov 24, 2026',
    readTime: '5 min read',
    image: '/assets/blog-feature-2.jpg',
    author: 'Dr. Kavindi Perera',
    views: 312,
    paragraphs: [
      'Known across Sri Lanka as a cornerstone of traditional Ayurvedic morning nourishment, Heen Bovitiya Kola Kenda combines tender botanical leaves with heirloom red rice and creamy coconut milk.',
      'With Sobako’s Traditional Rice Porridge range, you can enjoy that authentic village taste and nutritional density in just minutes—without artificial flavours or preservatives.',
    ],
    highlights: [
      'Made with authentic Sri Lankan botanical leaves and heirloom red rice.',
      'Zero artificial flavors, zero added colors, and 100% preservative-free.',
      'Ready to serve in under 5 minutes for effortless nutritious breakfasts.',
    ],
  },
];

const HERO_WIDE_CAROUSEL = [
  {
    id: 'wide-1',
    isNew: true,
    category: 'Lifestyle & Heritage',
    title: 'The Heritage of Sri Lankan Rice',
    excerpt:
      'A look into Sri Lanka’s rich rice heritage, farming traditions and cultural significance.',
    date: 'Nov 10, 2026',
    readTime: '5 min read',
    image: '/assets/about-paddy.jpg',
    author: 'Sobako Heritage Desk',
    views: 418,
    paragraphs: [
      'For over two thousand years, Sri Lanka’s ancient irrigation tanks and lush terraced paddy valleys sustained hundreds of indigenous rice cultivars—each adapted to local soil, monsoon rhythms, and seasonal wellness needs.',
      'Working hand in hand with local farming families, Sobako helps preserve rare heirloom seeds such as Suwandel, Batapolal, and Madathawalu so every pack carries forward living agricultural heritage.',
    ],
    highlights: [
      'Direct partnerships with traditional Sri Lankan paddy growers.',
      'Preserves biodiversity of ancient indigenous rice varieties.',
      'Sustainably harvested without synthetic shortcuts.',
    ],
  },
  {
    id: 'wide-2',
    isNew: true,
    category: 'Company News',
    title: 'From Village Paddy to Global Kitchens',
    excerpt:
      'How Sobako brings certified organic Sri Lankan goodness from rural harvests to families worldwide.',
    date: 'Nov 02, 2026',
    readTime: '4 min read',
    image: '/assets/hero-bg.jpg',
    author: 'Sobako Press',
    views: 285,
    paragraphs: [
      'Every Sobako pack undergoes strict quality and food safety verification—holding ISO 22000:2018, HACCP, USDA Organic, JAS Organic, and FDA registrations.',
      'Our mission remains simple: honouring Sri Lankan farmers while making wholesome traditional nutrition effortless for modern households everywhere.',
    ],
    highlights: [
      'Certified ISO 22000:2018, HACCP, USDA Organic & JAS Organic.',
      'Full farm-to-pack traceability across Sri Lanka.',
    ],
  },
];

const BENTO_CARDS = [
  {
    id: 'bento-2',
    isNew: true,
    area: 'card-2',
    variant: 'compact',
    category: 'Food',
    title: 'Discover the Goodness of Heen Bovitiya Rice Porridge',
    date: 'Nov 20, 2026',
    readTime: '4 min read',
    image: '/assets/blog-rice-bowls.jpg',
    author: 'Sobako Nutrition',
    views: 215,
    paragraphs: [
      'Modern polished white rice strips away the most nutrient-dense bran layer. Traditional Sri Lankan heirloom varieties retain their natural bran, delivering essential iron, fibre, and micronutrients with every spoonful.',
    ],
    highlights: [
      'Higher dietary fiber than refined polished white rice.',
      'Natural source of iron, magnesium, and antioxidants.',
    ],
  },
  {
    id: 'bento-3',
    isNew: true,
    area: 'card-3',
    variant: 'compact',
    category: 'Food',
    title: 'Rice & Spice: Everyday Sri Lankan Flavours',
    date: 'Nov 18, 2026',
    readTime: '4 min read',
    image: '/assets/blog-platter.jpg',
    author: 'Chef Nalin Silva',
    views: 274,
    paragraphs: [
      'A classic Sri Lankan rice and curry plate brings together heirloom carbohydrates, lentil proteins, leafy mallung greens, and warming digestive spices in natural harmony.',
    ],
    highlights: [
      'Naturally gluten-free and dairy-free family meal.',
      'Pairs effortlessly with Sobako Suwandel and Red Rice.',
    ],
  },
  {
    id: 'bento-5',
    isNew: true,
    area: 'card-5',
    variant: 'compact',
    category: 'Product Stories',
    title: 'Meet the Sobako Porridge Range',
    date: 'Nov 05, 2026',
    readTime: '4 min read',
    image: '/assets/pouch-cat-1.png',
    isProductPack: true,
    author: 'Sobako Team',
    views: 196,
    paragraphs: [
      'From creamy Corn & Rice Porridge to restorative Heen Bovitiya Herbal Kenda, our five signature blends bring authentic Sri Lankan breakfasts to your table in minutes.',
    ],
    highlights: [
      '10 wholesome servings in every 200g airtight pouch.',
      'Zero artificial colours or preservatives.',
    ],
  },
  {
    id: 'bento-6',
    area: 'card-6',
    variant: 'compact',
    category: 'Food',
    title: 'A Wholesome Breakfast with Rice Porridge',
    date: 'Oct 28, 2026',
    readTime: '4 min read',
    image: '/assets/blog-biryani-bowl.jpg',
    author: 'Sobako Kitchen',
    views: 204,
    paragraphs: [
      'Starting your morning with warm, unrefined complex grains keeps energy steady through busy workdays without midday sugar crashes.',
    ],
    highlights: [
      'Prepares in 5 minutes with water or coconut milk.',
      'Loved by both children and elders.',
    ],
  },
  {
    id: 'bento-7',
    area: 'card-7',
    variant: 'superfood',
    category: 'Wellness & Nutrition',
    title: 'Why Traditional Grains Are a Modern Superfood',
    excerpt:
      'The amazing health benefits of indigenous Sri Lankan rice varieties, natural bran fibre, and why they belong on your family table today.',
    date: 'Oct 15, 2026',
    readTime: '6 min read',
    image: '/assets/blog-feature-2.jpg',
    author: 'Dr. Kavindi Perera',
    views: 356,
    paragraphs: [
      'Rediscovered by nutritionists worldwide, indigenous Sri Lankan grains naturally pack anthocyanins, resistant starch, and trace minerals that support gut health and balanced blood sugar.',
      'Adding just two servings of heirloom rice or porridge each week makes a meaningful difference to everyday family wellness.',
    ],
    highlights: [
      'Rich in natural plant anthocyanins and bran fiber.',
      'Low glycemic response for sustained daily energy.',
      '100% gluten-free whole-grain nutrition.',
    ],
  },
  {
    id: 'bento-8',
    area: 'card-8',
    variant: 'compact',
    category: 'News',
    title: 'Supporting Local Farmers',
    date: 'Oct 10, 2026',
    readTime: '4 min read',
    image: '/assets/about-paddy.jpg',
    author: 'Sobako Community',
    views: 179,
    paragraphs: [
      'Through fair farm-gate pricing and seed preservation programs, Sobako partners directly with Sri Lankan paddy growers across rural districts.',
    ],
    highlights: [
      'Fair, transparent partnerships with rural farming families.',
      'Encourages eco-friendly traditional cultivation.',
    ],
  },
  {
    id: 'bento-9',
    area: 'card-9',
    variant: 'compact',
    category: 'Food',
    title: 'A Nourishing Start to Your Day',
    date: 'Oct 08, 2026',
    readTime: '3 min read',
    image: '/assets/recipe-featured-2.jpg',
    author: 'Sobako Wellness',
    views: 228,
    paragraphs: [
      'Light, hydrating, and rich in gentle herbal goodness—a warm bowl of green kola kenda wakes up digestion naturally every morning.',
    ],
    highlights: [
      'Made with real Sri Lankan herbal greens.',
      'Zero artificial green dyes or thickeners.',
    ],
  },
  {
    id: 'bento-10',
    area: 'card-10',
    variant: 'compact',
    category: 'Wellness & Nutrition',
    title: 'The Natural Goodness of Heen Bovitiya',
    date: 'Oct 05, 2026',
    readTime: '5 min read',
    image: '/assets/blog-feature-1.jpg',
    author: 'Sobako Editorial',
    views: 263,
    paragraphs: [
      'Cherished in traditional Sri Lankan wellness practices for centuries, Heen Bovitiya blossoms and leaves offer natural antioxidant support.',
    ],
    highlights: [
      'Authentic Sri Lankan botanical heritage.',
      'Blended cleanly with creamy red rice.',
    ],
  },
  {
    id: 'bento-11',
    area: 'card-11',
    variant: 'horizontal-sm',
    category: 'Product Stories',
    title: 'Discover the Goodness of Heen Bovitiya Rice Porridge',
    date: 'Oct 30, 2026',
    readTime: '4 min read',
    image: '/assets/blog-shelf-pouches.jpg',
    author: 'Sobako Team',
    views: 184,
    paragraphs: [
      'Now stocked across leading Sri Lankan supermarkets including Cargills, Keells, and Arpico—making daily wellness easier to pick up on every grocery run.',
    ],
    highlights: [
      'Available islandwide in supermarkets and online.',
      'Hygienically sealed for lasting freshness.',
    ],
  },
  {
    id: 'bento-12',
    area: 'card-12',
    variant: 'horizontal-md',
    category: 'Food',
    title: 'Easy Porridge Recipes for the Whole Family',
    excerpt: 'Three quick healthy porridge ideas for your everyday routine.',
    date: 'Oct 02, 2026',
    readTime: '5 min read',
    image: '/assets/recipe-featured-1.jpg',
    author: 'Sobako Kitchen',
    views: 242,
    paragraphs: [
      'Whether topped with roasted cashews and kithul treacle or served savoury with tempered onions and sea salt, Sobako porridge adapts to every craving in minutes.',
    ],
    highlights: [
      'Sweet and savoury variations in under 5 minutes.',
      'Kid-friendly creamy texture.',
    ],
  },
  {
    id: 'bento-13',
    area: 'card-13',
    variant: 'horizontal-lg',
    category: 'Lifestyle & Heritage',
    title: 'Ceylon Cinnamon and Traditional Wellness',
    excerpt:
      'Discover the benefits of Sri Lankan cinnamon and its place in our traditional lifestyle.',
    date: 'Sep 28, 2026',
    readTime: '5 min read',
    image: '/assets/blog-curry-plate.jpg',
    author: 'Sobako Editorial',
    views: 294,
    paragraphs: [
      'True Ceylon cinnamon pairs beautifully with warm Sri Lankan rice porridges and spiced curries—adding delicate sweetness and natural aromatic warmth without refined sugar.',
    ],
    highlights: [
      'Authentic Sri Lankan spice pairing.',
      'Naturally supports balanced daily wellness.',
    ],
  },
];

function MetaRow({ date, readTime, light = false }) {
  return (
    <div className={`bp-meta-row ${light ? 'is-light' : ''}`}>
      <span className="bp-meta-item">
        <svg viewBox="0 0 20 20" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
          <rect x="3" y="4.5" width="14" height="12.5" rx="2" />
          <path d="M6.5 2.5v3M13.5 2.5v3M3 8.5h14" strokeLinecap="round" />
        </svg>
        {date}
      </span>
      <span className="bp-meta-item">
        <svg viewBox="0 0 20 20" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
          <circle cx="10" cy="10" r="7" />
          <path d="M10 6.5V10l2.4 1.5" strokeLinecap="round" />
        </svg>
        {readTime}
      </span>
    </div>
  );
}

function splitEditorialTitle(title) {
  const words = title.trim().split(/\s+/);
  if (words.length <= 2) {
    return { lead: '', highlight: title };
  }
  return {
    lead: `${words.slice(0, -2).join(' ')} `,
    highlight: words.slice(-2).join(' '),
  };
}

function ArrowCircle({ light = false }) {
  return (
    <span className={`bp-arrow-circle ${light ? 'is-light' : ''}`} aria-hidden="true">
      <svg viewBox="0 0 20 20" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M4.5 10H15.5M15.5 10L11 5.5M15.5 10L11 14.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

export default function BlogsPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [tallSlideIdx, setTallSlideIdx] = useState(0);
  const [wideSlideIdx, setWideSlideIdx] = useState(0);
  const [tallPaused, setTallPaused] = useState(false);
  const [widePaused, setWidePaused] = useState(false);
  const [activePost, setActivePost] = useState(null);
  const [viewCounts, setViewCounts] = useState(() => {
    const initial = {};
    [...HERO_TALL_CAROUSEL, ...HERO_WIDE_CAROUSEL, ...BENTO_CARDS].forEach((p) => {
      initial[p.id] = p.views;
    });
    return initial;
  });

  // Auto-cycle carousels for continuous page liveness (pauses on hover)
  useEffect(() => {
    if (tallPaused) return undefined;
    const timer = setInterval(() => {
      setTallSlideIdx((prev) => (prev + 1) % HERO_TALL_CAROUSEL.length);
    }, 5200);
    return () => clearInterval(timer);
  }, [tallPaused]);

  useEffect(() => {
    if (widePaused) return undefined;
    const timer = setInterval(() => {
      setWideSlideIdx((prev) => (prev + 1) % HERO_WIDE_CAROUSEL.length);
    }, 6400);
    return () => clearInterval(timer);
  }, [widePaused]);

  // Modal Escape key & body scroll lock
  useEffect(() => {
    if (!activePost) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActivePost(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activePost]);

  const modalDialogRef = React.useRef(null);

  const allReadablePosts = useMemo(
    () => [...HERO_TALL_CAROUSEL, ...HERO_WIDE_CAROUSEL, ...BENTO_CARDS],
    []
  );

  const openPost = (post) => {
    setViewCounts((prev) => ({
      ...prev,
      [post.id]: (prev[post.id] || post.views) + 1,
    }));
    setActivePost(post);
    if (modalDialogRef.current) {
      modalDialogRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const activeIndex = activePost
    ? allReadablePosts.findIndex((p) => p.id === activePost.id)
    : -1;
  const nextPost =
    activeIndex >= 0
      ? allReadablePosts[(activeIndex + 1) % allReadablePosts.length]
      : null;
  const prevPost =
    activeIndex >= 0
      ? allReadablePosts[(activeIndex - 1 + allReadablePosts.length) % allReadablePosts.length]
      : null;

  const handleCardMouseMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = (((e.clientX - rect.left) / rect.width) * 100).toFixed(1);
    const y = (((e.clientY - rect.top) / rect.height) * 100).toFixed(1);
    card.style.setProperty('--mx', `${x}%`);
    card.style.setProperty('--my', `${y}%`);
  };

  const handleCardMouseLeave = (e) => {
    const card = e.currentTarget;
    card.style.setProperty('--mx', '50%');
    card.style.setProperty('--my', '50%');
  };

  const allPosts = useMemo(
    () => [HERO_TALL_CAROUSEL[0], ...BENTO_CARDS.slice(0, 2), HERO_WIDE_CAROUSEL[0], ...BENTO_CARDS.slice(2)],
    []
  );

  const filteredPosts = useMemo(() => {
    if (selectedCategory === 'All') return allPosts;
    return allPosts.filter((p) => p.category === selectedCategory);
  }, [selectedCategory, allPosts]);

  const tallPost = HERO_TALL_CAROUSEL[tallSlideIdx];
  const widePost = HERO_WIDE_CAROUSEL[wideSlideIdx];

  return (
    <div className="blogs-page">
      <div className="bp-container">
        {/* Centered Category Filter Pills */}
        <header className="bp-header">
          <div className="bp-filter-pills" role="tablist" aria-label="Filter blogs by category">
            {BLOG_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat}
                className={`bp-pill-btn ${selectedCategory === cat ? 'is-active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </header>

        {selectedCategory === 'All' ? (
          <div className="bp-bento-grid">
            {/* 1. Tall Left Feature Carousel (3 cols x 2 rows) */}
            <article
              key={tallPost.id}
              className="bp-bento-card bp-area-tall bp-overlay-card"
              onMouseEnter={() => setTallPaused(true)}
              onMouseLeave={(e) => {
                setTallPaused(false);
                handleCardMouseLeave(e);
              }}
              onMouseMove={handleCardMouseMove}
              onClick={() => openPost(tallPost)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  openPost(tallPost);
                }
              }}
            >
              <img src={tallPost.image} alt={tallPost.title} className="bp-overlay-img" />
              <div className="bp-overlay-scrim" aria-hidden="true" />
              {tallPost.isNew && <span className="bp-latest-badge">Latest</span>}

              {/* Live Carousel Dots */}
              <div className="bp-carousel-dots" onClick={(e) => e.stopPropagation()}>
                {HERO_TALL_CAROUSEL.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    className={`bp-carousel-dot ${idx === tallSlideIdx ? 'is-active' : ''}`}
                    aria-label={`Featured story ${idx + 1}`}
                    onClick={() => setTallSlideIdx(idx)}
                  />
                ))}
              </div>

              <div className="bp-overlay-content">
                <span className="bp-cat-badge">{tallPost.category}</span>
                <h2 className="bp-overlay-title">{tallPost.title}</h2>
                <p className="bp-overlay-excerpt">{tallPost.excerpt}</p>
                <div className="bp-overlay-footer">
                  <MetaRow date={tallPost.date} readTime={tallPost.readTime} light />
                  <ArrowCircle light />
                </div>
              </div>
            </article>

            {/* 2. Wide Top-Right Heritage Carousel (4 cols x 1 row) */}
            <article
              key={widePost.id}
              className="bp-bento-card bp-area-wide bp-overlay-card bp-overlay-card--wide"
              onMouseEnter={() => setWidePaused(true)}
              onMouseLeave={(e) => {
                setWidePaused(false);
                handleCardMouseLeave(e);
              }}
              onMouseMove={handleCardMouseMove}
              onClick={() => openPost(widePost)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  openPost(widePost);
                }
              }}
            >
              <img src={widePost.image} alt={widePost.title} className="bp-overlay-img" />
              <div className="bp-overlay-scrim bp-overlay-scrim--wide" aria-hidden="true" />
              {widePost.isNew && <span className="bp-latest-badge">Latest</span>}

              <div className="bp-carousel-dots" onClick={(e) => e.stopPropagation()}>
                {HERO_WIDE_CAROUSEL.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    className={`bp-carousel-dot ${idx === wideSlideIdx ? 'is-active' : ''}`}
                    aria-label={`Heritage story ${idx + 1}`}
                    onClick={() => setWideSlideIdx(idx)}
                  />
                ))}
              </div>

              <div className="bp-overlay-content">
                <span className="bp-cat-badge">{widePost.category}</span>
                <h2 className="bp-overlay-title bp-overlay-title--sm">{widePost.title}</h2>
                <p className="bp-overlay-excerpt">{widePost.excerpt}</p>
                <div className="bp-overlay-footer">
                  <MetaRow date={widePost.date} readTime={widePost.readTime} light />
                  <ArrowCircle light />
                </div>
              </div>
            </article>

            {/* 3. All 11 Bento Story Cards (Unified Full-Bleed Overlay Style, Varied Bento Sizes) */}
            {BENTO_CARDS.map((card, idx) => {
              const showExcerpt = Boolean(card.excerpt);
              return (
                <article
                  key={card.id}
                  className={`bp-bento-card bp-area-${card.area} bp-overlay-card bp-overlay-card--${card.variant}`}
                  style={{ '--bp-i': idx }}
                  onMouseMove={handleCardMouseMove}
                  onMouseLeave={handleCardMouseLeave}
                  onClick={() => openPost(card)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      openPost(card);
                    }
                  }}
                >
                  <img
                    src={card.image}
                    alt={card.title}
                    className={`bp-overlay-img ${card.isProductPack ? 'is-pack-img' : ''}`}
                    loading="lazy"
                  />
                  <div className="bp-overlay-scrim" aria-hidden="true" />
                  {card.isNew && <span className="bp-latest-badge">Latest</span>}

                  <div className="bp-overlay-content">
                    <span className="bp-cat-badge">{card.category}</span>
                    <h3 className="bp-overlay-title">{card.title}</h3>
                    {showExcerpt && <p className="bp-overlay-excerpt">{card.excerpt}</p>}
                    <div className="bp-overlay-footer">
                      <MetaRow date={card.date} readTime={card.readTime} light />
                      <ArrowCircle light />
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="bp-filtered-grid">
            {filteredPosts.map((post, idx) => (
              <article
                key={post.id}
                className="bp-bento-card bp-overlay-card bp-overlay-card--filtered"
                style={{ '--bp-i': idx }}
                onMouseMove={handleCardMouseMove}
                onMouseLeave={handleCardMouseLeave}
                onClick={() => openPost(post)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openPost(post);
                  }
                }}
              >
                <img src={post.image} alt={post.title} className="bp-overlay-img" loading="lazy" />
                <div className="bp-overlay-scrim" aria-hidden="true" />
                {post.isNew && <span className="bp-latest-badge">Latest</span>}
                <div className="bp-overlay-content">
                  <span className="bp-cat-badge">{post.category}</span>
                  <h3 className="bp-overlay-title bp-overlay-title--sm">{post.title}</h3>
                  {post.excerpt && <p className="bp-overlay-excerpt">{post.excerpt}</p>}
                  <div className="bp-overlay-footer">
                    <MetaRow date={post.date} readTime={post.readTime} light />
                    <ArrowCircle light />
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Blurred-Backdrop Blog Reader Modal */}
      {activePost && (
        <div
          className="bp-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="bp-modal-title"
          onClick={() => setActivePost(null)}
        >
          <div
            ref={modalDialogRef}
            className="bp-modal-dialog"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="bp-modal-close"
              onClick={() => setActivePost(null)}
              aria-label="Close blog article"
              title="Close"
            >
              <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M5 5l10 10M15 5L5 15" strokeLinecap="round" />
              </svg>
            </button>

            <div className="bp-modal-media">
              <img src={activePost.image} alt={activePost.title} className="bp-modal-img" />
            </div>

            <div className="bp-modal-content">
              {/* Subtle Golden Paddy Stalk Decorative Sketch on Right */}
              <svg
                className="bp-modal-rice-art"
                viewBox="0 0 180 180"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M20 155C65 110 112 76 168 42M46 132C42 110 48 92 60 80M66 116C64 94 72 78 86 68M88 100C88 80 96 66 112 58M112 85C114 68 122 56 136 50M54 128C74 130 90 124 102 112M78 110C98 112 112 106 124 94M102 92C120 94 134 88 144 76"
                  stroke="#b99a64"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
                <ellipse cx="64" cy="76" rx="4" ry="8" transform="rotate(-24 64 76)" stroke="#b99a64" strokeWidth="1.3" />
                <ellipse cx="89" cy="64" rx="4" ry="8" transform="rotate(-18 89 64)" stroke="#b99a64" strokeWidth="1.3" />
                <ellipse cx="115" cy="54" rx="4" ry="8" transform="rotate(-14 115 54)" stroke="#b99a64" strokeWidth="1.3" />
                <ellipse cx="105" cy="109" rx="4" ry="8" transform="rotate(36 105 109)" stroke="#b99a64" strokeWidth="1.3" />
                <ellipse cx="127" cy="91" rx="4" ry="8" transform="rotate(34 127 91)" stroke="#b99a64" strokeWidth="1.3" />
              </svg>

              {(() => {
                const { lead, highlight } = splitEditorialTitle(activePost.title);
                return (
                  <h2 id="bp-modal-title" className="bp-modal-title">
                    {lead}
                    <em className="bp-modal-title-highlight">{highlight}</em>
                  </h2>
                );
              })()}
              <div className="bp-modal-accent-bar" aria-hidden="true" />

              <div className="bp-modal-paragraphs">
                {activePost.paragraphs.map((para, idx) => (
                  <p key={idx} className="bp-modal-para">
                    {para}
                  </p>
                ))}
                {activePost.paragraphs.length < 2 && (
                  <>
                    <p className="bp-modal-para">
                      Prepared using traditional Sri Lankan methods passed down through generations,
                      every Sobako blend keeps natural dietary fibre, trace minerals, and authentic
                      island aroma intact—free from artificial colours or preservatives.
                    </p>
                    <p className="bp-modal-para">
                      Beyond its comforting taste, incorporating heirloom grains into your daily
                      routine supports balanced digestion, steady energy, and wholesome family
                      wellness naturally.
                    </p>
                  </>
                )}
              </div>

              <div className="bp-modal-footer">
                <div className="bp-modal-meta-left">
                  <span className="bp-modal-meta-item">
                    <svg viewBox="0 0 20 20" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                      <rect x="3" y="4.5" width="14" height="12.5" rx="2" />
                      <path d="M6.5 2.5v3M13.5 2.5v3M3 8.5h14" strokeLinecap="round" />
                    </svg>
                    {activePost.date}
                  </span>
                  <span className="bp-modal-meta-sep" aria-hidden="true" />
                  <span className="bp-modal-meta-item">
                    <svg viewBox="0 0 20 20" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                      <circle cx="10" cy="10" r="7" />
                      <path d="M10 6.5V10l2.4 1.5" strokeLinecap="round" />
                    </svg>
                    {activePost.readTime}
                  </span>
                  <span className="bp-modal-meta-sep" aria-hidden="true" />
                  <span className="bp-modal-meta-item">
                    <svg viewBox="0 0 20 20" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                      <path d="M17.2 11.2 11.2 17.2a1.7 1.7 0 0 1-2.4 0L2.5 11V2.5H11l6.2 6.3a1.7 1.7 0 0 1 0 2.4z" strokeLinejoin="round" />
                      <circle cx="6.2" cy="6.2" r="1" fill="currentColor" />
                    </svg>
                    {activePost.author}
                  </span>
                </div>
                <span className="bp-modal-views">
                  <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                  <span>{viewCounts[activePost.id] || activePost.views} views</span>
                </span>
              </div>

              {/* Symmetric Editorial Previous / Next Article Navigation */}
              {nextPost && prevPost && (
                <nav className="bp-modal-next-bar" aria-label="Article navigation">
                  <button
                    type="button"
                    className="bp-modal-nav-card bp-modal-nav-card--prev"
                    onClick={() => openPost(prevPost)}
                    aria-label={`Previous article: ${prevPost.title}`}
                  >
                    <span className="bp-modal-nav-icon" aria-hidden="true">
                      <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M15.5 10H4.5M4.5 10L9 5.5M4.5 10L9 14.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    <div className="bp-modal-nav-meta">
                      <span className="bp-modal-nav-label">Previous Article</span>
                      <span className="bp-modal-nav-title">{prevPost.title}</span>
                    </div>
                  </button>

                  <button
                    type="button"
                    className="bp-modal-nav-card bp-modal-nav-card--next"
                    onClick={() => openPost(nextPost)}
                    aria-label={`View next article: ${nextPost.title}`}
                  >
                    <img
                      src={nextPost.image}
                      alt={nextPost.title}
                      className="bp-modal-nav-thumb"
                    />
                    <div className="bp-modal-nav-meta">
                      <span className="bp-modal-nav-label is-accent">View Next</span>
                      <span className="bp-modal-nav-title">{nextPost.title}</span>
                    </div>
                    <span className="bp-modal-nav-icon is-accent" aria-hidden="true">
                      <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M4.5 10H15.5M15.5 10L11 5.5M15.5 10L11 14.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  </button>
                </nav>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
