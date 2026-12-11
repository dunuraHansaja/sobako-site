import React, { useState, useEffect, useMemo } from 'react';

const BLOG_CATEGORIES = [
  'All',
  'Wellness & Nutrition',
  'Product Stories',
  'Company News',
  'News',
  'Food',
];

const BLOG_POSTS = [
  // Center Featured #1
  {
    id: 'featured-1',
    slot: 'center-1',
    category: 'Food',
    title: 'Traditional Rice Varieties You Should Try',
    excerptLead:
      'A traditional Sri Lankan grain, Heen Bovitiya (Osbeckia) offers natural wellness benefits for your everyday diet. A traditional Sri Lankan grain, Heen Bovitiya (Osbeckia) offers natural wellness benefits for your everyday diet. Cultivated for generations across Sri Lanka’s fertile paddy valleys, heritage grains retain their natural bran fiber, essential minerals, and earthy aroma. Slow-cooked into a creamy morning porridge, Heen Bovitiya delivers gentle, lasting energy and a comforting taste of home. A traditional Sri Lankan grain, Heen Bovitiya (Osbeckia) offers natural wellness benefits for your everyday diet. Exploring ',
    excerptLink: 'Bovitiya (Osbeckia)',
    excerptTail: ' offers natural wellness benefits for your everyday diet.',
    image: '/assets/blog-featured-tin.jpg',
    updatedAt: '2026/09/25 10:30 AM',
    author: 'Sobako Editorial',
    views: 239,
    paragraphs: [
      'A traditional Sri Lankan grain, Heen Bovitiya (Osbeckia octandra) paired with heirloom red rice offers remarkable natural wellness benefits for your everyday diet. For generations, Sri Lankan households have cherished these unpolished grains for their slow-releasing energy, rich mineral profile, and comforting aroma.',
      'Unlike heavily refined modern grains, traditional varieties such as Suwandel, Kalu Heenati, Madathawalu, and Kuruluthuda retain their outer bran layers packed with dietary fiber, iron, zinc, and natural plant antioxidants that support balanced digestion and sustained daily vitality.',
      'Whether enjoyed as a warm morning porridge or a wholesome lunchtime rice and curry platter, introducing Sobako’s carefully selected traditional grains into your kitchen reconnects your family with authentic Sri Lankan culinary heritage—without artificial preservatives or additives.',
    ],
    highlights: [
      'Naturally gluten-free and rich in slow-digesting complex carbohydrates.',
      'Supports healthy liver function and gentle morning digestion with Heen Bovitiya.',
      'Packed with natural iron, B-vitamins, and protective plant antioxidants.',
      'Cultivated using sustainable Sri Lankan farming traditions with zero preservatives.',
      'Quick and effortless to prepare for busy weekday breakfasts or family dinners.',
      'Certified under ISO 22000:2018, HACCP, USDA Organic, and JAS Organic standards.',
    ],
  },
  // Center Featured #2
  {
    id: 'featured-2',
    slot: 'center-2',
    category: 'Food',
    title: 'Traditional Rice Varieties You Should Try',
    excerptLead:
      'A traditional Sri Lankan grain, Heen Bovitiya (Osbeckia) offers natural wellness benefits for your everyday diet. Known across Sri Lanka as a cornerstone of traditional Ayurvedic morning nourishment, heirloom rice porridge delivers slow-releasing energy and natural antioxidants in every wholesome bowl. A traditional Sri Lankan grain, Heen Bovitiya (Osbeckia) offers natural wellness benefits for your everyday diet. Simmered with creamy coconut milk and fresh herbal leaves, it is a gentle, nourishing start for the whole family. Adding ',
    excerptLink: 'Bovitiya (Osbeckia)',
    excerptTail: ' offers natural wellness benefits for your everyday diet.',
    image: '/assets/blog-feature-2.jpg',
    updatedAt: '2026/09/22 09:15 AM',
    author: 'Dr. Kavindi Perera',
    views: 318,
    paragraphs: [
      'Known across Sri Lanka as a cornerstone of traditional Ayurvedic morning nourishment, Heen Bovitiya Kola Kenda combines tender purple-blossomed botanical leaves with heirloom red rice and creamy coconut milk for a restorative bowl of daily goodness.',
      'With Sobako’s Traditional Heen Bovitiya Rice Porridge, you can experience that exact authentic village taste and nutritional density in just minutes—perfect for modern households who refuse to compromise on natural ingredients.',
      'Rich in anthocyanins and natural herbal phytonutrients, each serving helps keep your energy steady through the morning while supporting holistic family wellness naturally.',
    ],
    highlights: [
      'Made with authentic Sri Lankan Heen Bovitiya leaves and heirloom red rice.',
      'Zero artificial flavors, zero added colors, and 100% preservative-free.',
      'Ready to serve in under 5 minutes for effortless nutritious breakfasts.',
      'Naturally low glycemic index ideal for balanced everyday energy.',
      'Gentle on the stomach and suitable for children and elders alike.',
      'Sourced directly from trusted local Sri Lankan farming communities.',
    ],
  },
  // Left Column Cards (4)
  {
    id: 'left-1',
    slot: 'left',
    category: 'Food',
    title: 'Discover the Goodness of Heen Bovitiya Rice Porridge',
    excerpt:
      'A traditional Sri Lankan grain, Heen Bovitiya (Osbeckia) offers natural wellness benefits for your everyday diet.',
    image: '/assets/blog-shelf-pouches.jpg',
    updatedAt: '2026/09/19 11:40 AM',
    author: 'Sobako Team',
    views: 184,
    paragraphs: [
      'Every Sobako pack begins in fertile Sri Lankan paddy fields where generations of farmers nurture heirloom seed varieties with patience and care.',
      'Our gentle milling and hygienic packaging preserve the natural bran nutrients and fragrant aroma of freshly harvested grain, ensuring every meal tastes authentically Sri Lankan.',
      'Available across leading supermarkets and online with islandwide delivery, bringing traditional wellness home has never been simpler.',
    ],
    highlights: [
      'Carefully cleaned and stone-free traditional rice varieties.',
      'Airtight packaging locks in natural freshness and heirloom aroma.',
      'Available in convenient 200g porridge packs and 800g family rice packs.',
      'Trusted by Sri Lankan families at Cargills, Keells, and Arpico.',
      '100% traceable to local Sri Lankan paddy harvests.',
      'Backed by international food safety and organic certifications.',
    ],
  },
  {
    id: 'left-2',
    slot: 'left',
    category: 'Food',
    title: 'Discover the Goodness of Heen Bovitiya Rice Porridge',
    excerpt:
      'A traditional Sri Lankan grain, Heen Bovitiya (Osbeckia) offers natural wellness benefits for your everyday diet.',
    image: '/assets/blog-rice-bowls.jpg',
    updatedAt: '2026/09/16 02:10 PM',
    author: 'Sobako Nutrition',
    views: 215,
    paragraphs: [
      'Modern polished white rice strips away the most nutrient-dense layer of the grain. Traditional Sri Lankan heirloom varieties retain their natural bran, delivering essential micronutrients with every spoonful.',
      'Incorporating heirloom red and golden rice varieties into your weekly meals promotes sustained fullness, better digestive health, and richer culinary flavor.',
      'Pair Sobako heirloom rice with simple lentil curries and leafy mallung for a balanced, timeless Sri Lankan meal.',
    ],
    highlights: [
      'Higher dietary fiber compared to refined polished white rice.',
      'Natural source of iron, magnesium, and plant-based antioxidants.',
      'Lower glycemic response for steady afternoon energy.',
      'Naturally aromatic—enhances simple curries and stir-fries.',
      'Supports biodiversity of ancient Sri Lankan rice cultivars.',
      'Ideal for daily family lunches and wholesome meal prep.',
    ],
  },
  {
    id: 'left-3',
    slot: 'left',
    category: 'Food',
    title: 'Discover the Goodness of Heen Bovitiya Rice Porridge',
    excerpt:
      'A traditional Sri Lankan grain, Heen Bovitiya (Osbeckia) offers natural wellness benefits for your everyday diet.',
    image: '/assets/blog-biryani-bowl.jpg',
    updatedAt: '2026/09/14 04:05 PM',
    author: 'Chef Nalin Silva',
    views: 274,
    paragraphs: [
      'A classic Sri Lankan rice and curry plate is one of the world’s most naturally balanced meals—bringing together complex heirloom carbohydrates, plant proteins, leafy greens, and warming spices.',
      'Start with a generous base of steamed Sobako Madathawalu or Suwandel rice, then layer golden parippu (dhal), crisp gotukola sambol, and coconut-rich vegetable curries.',
      'This colorful harmony of flavors satisfies every palate while nourishing the body with wholesome, natural ingredients.',
    ],
    highlights: [
      'Combines heirloom grains, legumes, and fresh leafy greens.',
      'Naturally rich in warming digestive spices like turmeric and curry leaves.',
      'Completely dairy-free and naturally gluten-free.',
      'Easy to customize for weekday meal prep or Sunday family gatherings.',
      'Pairs beautifully with Sobako Red Rice and Suwandel varieties.',
      'Authentic island taste loved across generations.',
    ],
  },
  {
    id: 'left-4',
    slot: 'left',
    category: 'Food',
    title: 'Discover the Goodness of Heen Bovitiya Rice Porridge',
    excerpt:
      'A traditional Sri Lankan grain, Heen Bovitiya (Osbeckia) offers natural wellness benefits for your everyday diet.',
    image: '/assets/blog-kraft-pouches.jpg',
    updatedAt: '2026/09/10 09:00 AM',
    author: 'Sobako Editorial',
    views: 162,
    paragraphs: [
      'Behind every pack of Sobako traditional rice is a community of dedicated Sri Lankan farmers preserving ancient heirloom seeds that have thrived on this island for centuries.',
      'Through fair partnerships, agricultural guidance, and consistent market access, Sobako empowers farming families to continue growing chemical-free, high-nutrition traditional rice varieties.',
      'Every purchase you make directly supports sustainable rural livelihoods and keeps Sri Lanka’s rich grain heritage alive for future generations.',
    ],
    highlights: [
      'Direct partnerships with Sri Lankan heirloom paddy growers.',
      'Encourages eco-friendly, chemical-free traditional farming practices.',
      'Fair farm-gate pricing supporting rural farming communities.',
      'Preserves rare indigenous rice seeds from disappearing.',
      'Rigorous quality testing from harvest to final packaging.',
      'Bringing Sri Lankan Goodness Worldwide with pride.',
    ],
  },
  // Right Column Cards (3 — first card has extended multi-line excerpt matching the exact mockup!)
  {
    id: 'right-1',
    slot: 'right',
    extendedExcerpt: true,
    category: 'Food',
    title: 'Discover the Goodness of Heen Bovitiya Rice Porridge',
    excerpt:
      'A traditional Sri Lankan grain, Heen Bovitiya (Osbeckia) offers natural wellness benefits for your everyday diet. Cultivated naturally across fertile Sri Lankan paddy fields, traditional red rice and herbal porridge blends deliver slow-releasing energy, natural dietary fiber, and authentic island flavour for busy mornings. A traditional Sri Lankan grain, Heen Bovitiya (Osbeckia) offers natural wellness benefits for your everyday diet. Rich in plant antioxidants and completely free from artificial preservatives or colours, Sobako makes wholesome Sri Lankan nutrition effortless for your everyday diet while preserving generations of culinary heritage.',
    image: '/assets/blog-platter.jpg',
    updatedAt: '2026/09/20 08:30 AM',
    author: 'Sobako Kitchen',
    views: 291,
    paragraphs: [
      'Busy weekday mornings shouldn’t mean settling for sugary processed cereals. Sobako’s Traditional Rice Porridge gives your family a warm, creamy, nutrient-dense breakfast in just five minutes.',
      'Simply simmer with water or light coconut milk, add a pinch of salt or a drizzle of kithul treacle, and top with toasted cashews or fresh fruit for an energizing start.',
      'With 10 servings in every 200g pack, it’s an economical and deeply nourishing staple for every Sri Lankan kitchen.',
    ],
    highlights: [
      'Cooks to a smooth, velvety porridge in under 5 minutes.',
      'Delicious both savory (with jaggery/coconut) or lightly salted.',
      '100% gluten-free with zero artificial thickeners or preservatives.',
      'Rich in natural heirloom rice fiber for lasting fullness.',
      'Kid-friendly creamy taste loved by the whole household.',
      '10 wholesome servings in every convenient 200g pouch.',
    ],
  },
  {
    id: 'right-2',
    slot: 'right',
    category: 'Food',
    title: 'Discover the Goodness of Heen Bovitiya Rice Porridge',
    excerpt:
      'A traditional Sri Lankan grain, Heen Bovitiya (Osbeckia) offers natural wellness benefits for your everyday diet.',
    image: '/assets/blog-curry-plate.jpg',
    updatedAt: '2026/09/15 10:20 AM',
    author: 'Sobako Wellness',
    views: 248,
    paragraphs: [
      'Few breakfasts in the world rival the restorative power of traditional Sri Lankan Kola Kenda. Blending fresh leafy herbs with slow-cooked heirloom rice creates a naturally detoxifying, vitamin-rich tonic.',
      'Sobako captures this heritage wisdom in clean, ready-to-cook herbal porridge blends—preserving the vibrant color, fresh aroma, and wholesome plant nutrients of real leaves.',
      'Enjoy a steaming cup with a piece of pure kithul jaggery to awaken your senses gently every morning.',
    ],
    highlights: [
      'Infused with authentic Sri Lankan medicinal greens and herbs.',
      'Supports mental clarity, immunity, and natural hydration.',
      'Zero artificial green dyes—100% real plant goodness.',
      'Balanced with creamy heirloom rice for gentle sustained energy.',
      'Effortless preparation without hours of leaf grinding.',
      'A cherished Sri Lankan wellness ritual made modern.',
    ],
  },
  {
    id: 'right-3',
    slot: 'right',
    category: 'Food',
    title: 'Discover the Goodness of Heen Bovitiya Rice Porridge',
    excerpt:
      'A traditional Sri Lankan grain, Heen Bovitiya (Osbeckia) offers natural wellness benefits for your everyday diet.',
    image: '/assets/recipe-featured-3.jpg',
    updatedAt: '2026/09/08 03:45 PM',
    author: 'Sobako Press',
    views: 197,
    paragraphs: [
      'We are proud to share that Sobako continues to be recognized both locally and internationally for excellence in traditional food manufacturing, food safety, and authentic Sri Lankan quality.',
      'With FDA registration, USDA Organic, JAS Certified Organic, ISO 22000:2018, and HACCP certifications, every pack leaving our facility meets the highest global standards.',
      'Thank you to our loyal customers across Sri Lanka and abroad for making Sobako part of your daily wellness journey.',
    ],
    highlights: [
      'Multiple national excellence awards for traditional food innovation.',
      'Full compliance with ISO 22000:2018 and HACCP food safety systems.',
      'USDA Organic and JAS Organic certified grain sourcing.',
      'Expanding presence across supermarkets and international markets.',
      'Commitment to 100% natural, preservative-free Sri Lankan products.',
      'New healthy snacking and pasta ranges launching this season.',
    ],
  },
];

export default function BlogsPage({ onOpenProducts }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activePost, setActivePost] = useState(null);
  const [viewCounts, setViewCounts] = useState(() =>
    BLOG_POSTS.reduce((acc, p) => ({ ...acc, [p.id]: p.views }), {})
  );
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    if (!activePost) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setActivePost(null);
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activePost]);

  const openBlogPost = (post) => {
    setViewCounts((prev) => ({
      ...prev,
      [post.id]: (prev[post.id] || post.views) + 1,
    }));
    setActivePost(post);
  };

  const filteredPosts = useMemo(() => {
    if (selectedCategory === 'All' || selectedCategory === 'Food') return BLOG_POSTS;
    return BLOG_POSTS.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  const leftPosts = BLOG_POSTS.filter((p) => p.slot === 'left');
  const centerPost1 = BLOG_POSTS.find((p) => p.slot === 'center-1');
  const centerPost2 = BLOG_POSTS.find((p) => p.slot === 'center-2');
  const rightPosts = BLOG_POSTS.filter((p) => p.slot === 'right');

  const renderBlogCard = (post, variant = 'compact') => (
    <article
      key={post.id}
      className={`bp-card bp-card--${variant} ${post.extendedExcerpt ? 'bp-card--extended' : ''}`}
      onClick={() => openBlogPost(post)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openBlogPost(post);
        }
      }}
      tabIndex={0}
      role="button"
      aria-label={`Read blog: ${post.title}`}
    >
      <div className="bp-card-media">
        <img
          src={post.image}
          alt={post.title}
          className="bp-card-img"
          loading="lazy"
        />
        <span className="bp-card-badge">{post.category}</span>
      </div>
      <div className="bp-card-body">
        <h3 className="bp-card-title">{post.title}</h3>
        {post.excerptLead ? (
          <p className="bp-card-excerpt">
            {post.excerptLead}
            <span className="bp-excerpt-link">{post.excerptLink}</span>
            {post.excerptTail}
          </p>
        ) : (
          <p className="bp-card-excerpt">{post.excerpt}</p>
        )}
      </div>
    </article>
  );

  return (
    <div className="blogs-page">
      <div className="bp-container">
        {/* Top Heading & Category Filter Pills */}
        <header className="bp-header">
          <h1 className="bp-heading">
            Latest <em className="bp-heading-highlight">Blogs</em>
          </h1>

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

        {/* Exact 3-Column Magazine Grid */}
        {selectedCategory === 'All' || selectedCategory === 'Food' ? (
          <div className="bp-magazine-grid">
            {/* Left Column: 4 Compact Cards + Bottom Special Offer */}
            <div className="bp-col-left">
              {leftPosts.map((post) => renderBlogCard(post, 'compact'))}

              <div
                className="bp-promo-card bp-promo-card--bundle"
                role="button"
                tabIndex={0}
                onClick={() => onOpenProducts && onOpenProducts()}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    if (onOpenProducts) onOpenProducts();
                  }
                }}
                aria-label="Special Offer — Shop Sobako Bundles"
              >
                <span className="bp-offer-ribbon">
                  SPECIAL
                  <br />
                  OFFER
                </span>
                <div className="bp-promo-pouches bp-promo-pouches--4">
                  <img src="/assets/pouch-cat-5.png" alt="Sobako Pack 1" className="bp-promo-pouch" />
                  <img src="/assets/pouch-cat-3.png" alt="Sobako Pack 2" className="bp-promo-pouch is-front" />
                  <img src="/assets/pouch-cat-2.png" alt="Sobako Pack 3" className="bp-promo-pouch is-front" />
                  <img src="/assets/pouch-cat-1.png" alt="Sobako Pack 4" className="bp-promo-pouch" />
                </div>
              </div>
            </div>

            {/* Center Feature Column: Hero Story 1 + Official Promo Banner + Hero Story 2 */}
            <div className="bp-col-center">
              {centerPost1 && renderBlogCard(centerPost1, 'featured')}

              <div
                className="bp-inline-banner"
                role="button"
                tabIndex={0}
                onClick={() => onOpenProducts && onOpenProducts()}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    if (onOpenProducts) onOpenProducts();
                  }
                }}
                aria-label="Explore Up to 15% Off Bundles"
              >
                <img
                  src="/assets/products-banner-1.png"
                  alt="Sobako Up to 15% Off Bundles with Islandwide Delivery"
                  className="bp-inline-banner-img"
                  loading="lazy"
                />
              </div>

              {centerPost2 && renderBlogCard(centerPost2, 'featured')}
            </div>

            {/* Right Column: Top Special Offer (SAVE RS 500/=) + 3 Compact Cards + Pagination */}
            <div className="bp-col-right">
              <div
                className="bp-promo-card bp-promo-card--save"
                role="button"
                tabIndex={0}
                onClick={() => onOpenProducts && onOpenProducts()}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    if (onOpenProducts) onOpenProducts();
                  }
                }}
                aria-label="Special Offer — Save Rs 500"
              >
                <span className="bp-offer-ribbon">
                  SPECIAL
                  <br />
                  OFFER
                </span>
                <span className="bp-save-badge">
                  <svg className="bp-save-badge-bg" viewBox="0 0 100 100" aria-hidden="true">
                    <path
                      fill="#c81e1e"
                      d="M50 2 L57.5 11.2 L68.8 5.6 L71.5 17.3 L84.2 16.5 L81.8 28.4 L93.6 32.5 L86.6 42.4 L95.9 50 L86.6 57.6 L93.6 67.5 L81.8 71.6 L84.2 83.5 L71.5 82.7 L68.8 94.4 L57.5 88.8 L50 98 L42.5 88.8 L31.2 94.4 L28.5 82.7 L15.8 83.5 L18.2 71.6 L6.4 67.5 L13.4 57.6 L4.1 50 L13.4 42.4 L6.4 32.5 L18.2 28.4 L15.8 16.5 L28.5 17.3 L31.2 5.6 L42.5 11.2 Z"
                    />
                  </svg>
                  <span className="bp-save-badge-text">
                    SAVE
                    <strong>RS 500/=</strong>
                  </span>
                </span>
                <div className="bp-promo-pouches">
                  <img src="/assets/pouch-cat-2.png" alt="Sobako Herbal Tin" className="bp-promo-pouch is-front" />
                  <img src="/assets/pouch-cat-4.png" alt="Sobako Rasam Pack" className="bp-promo-pouch is-front" />
                </div>
              </div>

              <div className="bp-divider" aria-hidden="true" />

              {rightPosts.map((post) => renderBlogCard(post, 'compact'))}

              <nav className="bp-pagination" aria-label="Blog pages">
                <button
                  type="button"
                  className="pp-page-arrow"
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  aria-label="Previous blog page"
                >
                  <svg viewBox="0 0 14 16" width="9" height="10" aria-hidden="true">
                    <path d="M2 8L12 1.5V14.5L2 8Z" fill="currentColor" />
                  </svg>
                </button>
                {[1, 2, 3].map((num) => (
                  <button
                    key={num}
                    type="button"
                    className={`pp-page-num ${currentPage === num ? 'is-active' : ''}`}
                    onClick={() => setCurrentPage(num)}
                  >
                    {num}
                  </button>
                ))}
                <span className="bp-page-ellipsis">…</span>
                <button
                  type="button"
                  className={`pp-page-num ${currentPage === 7 ? 'is-active' : ''}`}
                  onClick={() => setCurrentPage(7)}
                >
                  7
                </button>
                <button
                  type="button"
                  className="pp-page-arrow is-accent"
                  disabled={currentPage === 7}
                  onClick={() => setCurrentPage((p) => (p === 3 ? 7 : Math.min(7, p + 1)))}
                  aria-label="Next blog page"
                >
                  <svg viewBox="0 0 14 16" width="9" height="10" aria-hidden="true">
                    <path d="M12 8L2 14.5V1.5L12 8Z" fill="currentColor" />
                  </svg>
                </button>
              </nav>
            </div>
          </div>
        ) : (
          <div className="bp-filtered-grid">
            {filteredPosts.length > 0 ? (
              filteredPosts.map((post) => renderBlogCard(post, 'compact'))
            ) : (
              <p className="bp-empty-category">No articles found in this category yet.</p>
            )}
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
          <div className="bp-modal-dialog" onClick={(e) => e.stopPropagation()}>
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
              <img
                src={activePost.image}
                alt={activePost.title}
                className="bp-modal-img"
              />
            </div>

            <div className="bp-modal-content">
              <h2 id="bp-modal-title" className="bp-modal-title">
                {activePost.title}
              </h2>

              <div className="bp-modal-paragraphs">
                {activePost.paragraphs.map((para, idx) => (
                  <p key={idx} className="bp-modal-para">
                    {para}
                  </p>
                ))}
              </div>

              {activePost.highlights && activePost.highlights.length > 0 && (
                <ol className="bp-modal-list">
                  {activePost.highlights.map((point, idx) => (
                    <li key={idx}>{point}</li>
                  ))}
                </ol>
              )}

              <div className="bp-modal-footer">
                <span className="bp-modal-date">
                  Updated Date {activePost.updatedAt} · {activePost.author}
                </span>
                <span className="bp-modal-views">
                  <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                  <span>{viewCounts[activePost.id] || activePost.views} views</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

