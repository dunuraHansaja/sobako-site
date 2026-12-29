import React, { useState, useMemo, useEffect } from 'react';

const FEATURED_SLIDES = [
  {
    id: 'feat-red-rice-porridge',
    badge: 'Featured Recipe',
    titleLine1: 'Red Rice',
    titleLine2: 'Porridge',
    subtitle: 'A nourishing Sri Lankan classic, rich in flavour and natural goodness.',
    image: '/assets/blog-feature-1.jpg',
    recipeId: 'rec-1',
  },
  {
    id: 'feat-kalu-heenati',
    badge: 'Featured Recipe',
    titleLine1: 'Kalu Heenati',
    titleLine2: 'Porridge',
    subtitle: 'A wholesome heirloom blend packed with antioxidants and creamy coconut warmth.',
    image: '/assets/recipe-featured-1.jpg',
    recipeId: 'rec-2',
  },
  {
    id: 'feat-herbal-kola',
    badge: 'Featured Recipe',
    titleLine1: 'Herbal Green',
    titleLine2: 'Kola Kenda',
    subtitle: 'Fresh Sri Lankan botanical leaves simmered gently with traditional rice.',
    image: '/assets/recipe-featured-2.jpg',
    recipeId: 'rec-5',
  },
];

const RECIPE_COLLECTIONS = [
  { id: 'All Recipes', label: 'All Recipes', count: 24 },
  { id: 'Rice-Based Recipes', label: 'Rice-Based Recipes', count: 6 },
  { id: 'Herbal Porridges', label: 'Herbal Porridges', count: 5 },
  { id: 'Breakfast Ideas', label: 'Breakfast Ideas', count: 4 },
  { id: 'Quick & Easy', label: 'Quick & Easy', count: 4 },
  { id: 'Healthy Snacks', label: 'Healthy Snacks', count: 3 },
  { id: 'Beverages', label: 'Beverages', count: 2 },
];

const ALL_RECIPES = [
  {
    id: 'rec-1',
    title: 'Heen Bovitiya Rice Porridge',
    description:
      'A traditional Sri Lankan porridge made with Heen Bovitiya rice, known for its natural nutrition and light, comforting taste.',
    timeMinutes: 20,
    timeLabel: '20 min',
    servings: '2 servings',
    difficulty: 'Easy',
    difficultyRank: 1,
    collection: 'Herbal Porridges',
    tags: ['Herbal Porridges', 'Breakfast Ideas', 'Quick & Easy'],
    image: '/assets/recipe-featured-1.jpg',
    ingredients: [
      '1/2 cup Sobako Heen Bovitiya Rice Porridge Mix',
      '2 cups water + 1 cup fresh coconut milk',
      '1/4 tsp sea salt (or kithul jaggery to taste)',
      '2 tbsp roasted cashews & puffed rice for garnish',
    ],
    steps: [
      'Whisk Sobako Heen Bovitiya Rice Porridge Mix into 2 cups of room-temperature water until smooth.',
      'Bring to a gentle simmer over medium-low heat, stirring continuously for 8–10 minutes.',
      'Pour in the fresh coconut milk and sea salt, simmering for another 5 minutes until velvety.',
      'Ladle into warm bowls and top with toasted cashews and a drizzle of kithul treacle.',
    ],
  },
  {
    id: 'rec-2',
    title: 'Kalu Heenati Porridge',
    description:
      'A wholesome and flavourful porridge made with Kalu Heenati rice, rich in antioxidants and natural goodness.',
    timeMinutes: 25,
    timeLabel: '25 min',
    servings: '3 servings',
    difficulty: 'Easy',
    difficultyRank: 1,
    collection: 'Rice-Based Recipes',
    tags: ['Rice-Based Recipes', 'Breakfast Ideas'],
    image: '/assets/blog-feature-1.jpg',
    ingredients: [
      '3/4 cup Sobako Kalu Heenati Traditional Rice',
      '3.5 cups water + 1 cup thick coconut milk',
      '2 cloves garlic & 1 sprig curry leaves',
      'Pinch of sea salt and freshly cracked black pepper',
    ],
    steps: [
      'Rinse Sobako Kalu Heenati rice lightly and simmer in water with garlic and curry leaves for 18 minutes.',
      'Gently mash a few grains against the pot side for a naturally creamy texture.',
      'Stir in coconut milk and salt, cooking for 4 more minutes on low heat.',
      'Serve warm with a piece of Sri Lankan jaggery on the side.',
    ],
  },
  {
    id: 'rec-3',
    title: 'Butterfly Pea Porridge',
    description:
      'A vibrant, nutrient-rich porridge with the natural goodness of Butterfly Pea, perfect for a healthy start to your day.',
    timeMinutes: 20,
    timeLabel: '20 min',
    servings: '2 servings',
    difficulty: 'Easy',
    difficultyRank: 1,
    collection: 'Breakfast Ideas',
    tags: ['Breakfast Ideas', 'Herbal Porridges', 'Beverages'],
    image: '/assets/recipe-featured-3.jpg',
    ingredients: [
      '1/2 cup Sobako Traditional Rice Porridge Blend',
      '8–10 dried Butterfly Pea flowers steeped in 1.5 cups hot water',
      '1 cup light coconut milk',
      '1 tbsp toasted peanuts & grated coconut',
    ],
    steps: [
      'Steep Butterfly Pea blossoms in hot water for 5 minutes and strain the vibrant blue-violet infusion.',
      'Simmer Sobako porridge blend in the steeped infusion for 10 minutes until tender.',
      'Fold in coconut milk and cook gently for 3–4 minutes.',
      'Garnish with toasted peanuts and shredded coconut before serving.',
    ],
  },
  {
    id: 'rec-4',
    title: 'Corn Pasta Salad',
    description:
      'A light and healthy pasta salad made with Sobako Corn Pasta, fresh vegetables and a simple homemade dressing.',
    timeMinutes: 15,
    timeLabel: '15 min',
    servings: '2 servings',
    difficulty: 'Easy',
    difficultyRank: 1,
    collection: 'Quick & Easy',
    tags: ['Quick & Easy', 'Healthy Snacks'],
    image: '/assets/blog-biryani-bowl.jpg',
    ingredients: [
      '200g Sobako Gluten-Free Corn Pasta',
      '1 cup diced cucumber, cherry tomatoes & bell pepper',
      '2 tbsp extra-virgin olive oil + 1 tbsp fresh lime juice',
      'Fresh coriander, sea salt & cracked black pepper',
    ],
    steps: [
      'Boil Sobako Corn Pasta in salted water for 7–8 minutes until al dente, then rinse under cool water.',
      'Toss the cooled pasta with crisp diced vegetables and fresh coriander.',
      'Whisk olive oil, lime juice, salt, and pepper, then drizzle evenly over the bowl.',
      'Serve chilled or at room temperature for a refreshing lunch or snack.',
    ],
  },
  {
    id: 'rec-5',
    title: 'Moringa Pasta with Coconut Sauce',
    description:
      'A wholesome and creamy pasta dish made with Sobako Moringa Pasta, blended with aromatic Sri Lankan flavours.',
    timeMinutes: 20,
    timeLabel: '20 min',
    servings: '2 servings',
    difficulty: 'Easy',
    difficultyRank: 1,
    collection: 'Rice-Based Recipes',
    tags: ['Rice-Based Recipes', 'Quick & Easy', 'Healthy Snacks'],
    image: '/assets/recipe-featured-2.jpg',
    ingredients: [
      '200g Sobako Moringa Pasta',
      '1 cup rich Sri Lankan coconut cream',
      '3 cloves minced garlic, 1/2 tsp turmeric & curry leaves',
      'Crushed red chili flakes & lime zest',
    ],
    steps: [
      'Cook Sobako Moringa Pasta in boiling salted water for 7 minutes and reserve 1/4 cup pasta water.',
      'Sauté garlic and curry leaves in a pan, then pour in coconut cream and turmeric.',
      'Simmer for 3 minutes until silky, then toss in the Moringa pasta and reserved water.',
      'Finish with chili flakes and fresh lime zest.',
    ],
  },
  {
    id: 'rec-6',
    title: 'Red Rice Bowl',
    description:
      'A colourful and nutritious bowl made with Red Rice, fresh vegetables and a light, flavourful dressing.',
    timeMinutes: 25,
    timeLabel: '25 min',
    servings: '2 servings',
    difficulty: 'Easy',
    difficultyRank: 1,
    collection: 'Rice-Based Recipes',
    tags: ['Rice-Based Recipes', 'Healthy Snacks', 'Beverages'],
    image: '/assets/blog-platter.jpg',
    ingredients: [
      '1 cup steamed Sobako Red Rice (Madathawalu / Batapolal)',
      '1/2 cup tempered dhal & sautéed leafy greens',
      '1/4 cup fresh pol sambol & roasted pumpkin cubes',
      '1 tsp toasted sesame & lime dressing',
    ],
    steps: [
      'Steam Sobako Red Rice until fluffy and aromatic.',
      'Arrange warm rice at the center of a wide stoneware bowl.',
      'Surround with tempered dhal, crisp greens, roasted pumpkin, and pol sambol.',
      'Drizzle lightly with lime dressing and serve immediately.',
    ],
  },
];

export default function RecipesPage({ onOpenProducts }) {
  const [featuredIdx, setFeaturedIdx] = useState(0);
  const [selectedCollection, setSelectedCollection] = useState('All Recipes');
  const [sortBy, setSortBy] = useState('latest');
  const [activeRecipe, setActiveRecipe] = useState(null);

  // Auto-advance featured carousel every 5.5s
  useEffect(() => {
    const timer = setInterval(() => {
      setFeaturedIdx((prev) => (prev + 1) % FEATURED_SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  // Lock body scroll & close on Escape when recipe modal is open
  useEffect(() => {
    if (!activeRecipe) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') setActiveRecipe(null);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [activeRecipe]);

  const prevSlideIdx = (featuredIdx - 1 + FEATURED_SLIDES.length) % FEATURED_SLIDES.length;
  const nextSlideIdx = (featuredIdx + 1) % FEATURED_SLIDES.length;

  const filteredRecipes = useMemo(() => {
    let list =
      selectedCollection === 'All Recipes'
        ? [...ALL_RECIPES]
        : ALL_RECIPES.filter(
          (r) => r.collection === selectedCollection || r.tags.includes(selectedCollection)
        );

    if (sortBy === 'quickest') {
      list.sort((a, b) => a.timeMinutes - b.timeMinutes);
    } else if (sortBy === 'az') {
      list.sort((a, b) => a.title.localeCompare(b.title));
    }
    return list;
  }, [selectedCollection, sortBy]);

  const openFeaturedRecipe = (recipeId) => {
    const found = ALL_RECIPES.find((r) => r.id === recipeId) || ALL_RECIPES[0];
    setActiveRecipe(found);
  };

  return (
    <div className="recipes-page">
      {/* ====================================================================
          1. Featured Recipe Peek Carousel (Center Card + Edge-to-Edge Peeks)
          ==================================================================== */}
      <section className="rp-carousel-section" aria-label="Featured Recipes">
        <h1 className="rp-hero-heading">
          Simple Ways To Enjoy <span className="rp-hero-heading-highlight">Sobako</span>
        </h1>

        <div className="rp-carousel-stage">
          {/* Left Side Preview Card */}
          <div
            key={`peek-left-${FEATURED_SLIDES[prevSlideIdx].id}`}
            className="rp-peek-card rp-peek-left"
            onClick={() => setFeaturedIdx(prevSlideIdx)}
            role="button"
            tabIndex={0}
            aria-label={`Previous recipe: ${FEATURED_SLIDES[prevSlideIdx].titleLine1} ${FEATURED_SLIDES[prevSlideIdx].titleLine2}`}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setFeaturedIdx(prevSlideIdx);
              }
            }}
          >
            <img
              src={FEATURED_SLIDES[prevSlideIdx].image}
              alt={`${FEATURED_SLIDES[prevSlideIdx].titleLine1} ${FEATURED_SLIDES[prevSlideIdx].titleLine2}`}
              className="rp-peek-img"
            />
            <div className="rp-peek-scrim" aria-hidden="true" />
          </div>

          {/* Center Featured Card + Bottom-Outside Corner Prev/Next Arrows */}
          <div className="rp-featured-wrap">
            <button
              type="button"
              className="rp-carousel-arrow rp-arrow-prev rp-carousel-arrow-desktop"
              onClick={() => setFeaturedIdx(prevSlideIdx)}
              aria-label="Previous featured recipe"
            >
              <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.4">
                <path d="M12.5 5L7.5 10l5 5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>

            <article key={FEATURED_SLIDES[featuredIdx].id} className="rp-featured-card">
              <img
                src={FEATURED_SLIDES[featuredIdx].image}
                alt={`${FEATURED_SLIDES[featuredIdx].titleLine1} ${FEATURED_SLIDES[featuredIdx].titleLine2}`}
                className="rp-featured-bg"
              />
              <div className="rp-featured-scrim" aria-hidden="true" />

              <div className="rp-featured-content">
                <span className="rp-featured-badge">
                  {FEATURED_SLIDES[featuredIdx].badge}
                </span>
                <h2 className="rp-featured-title">
                  <span>{FEATURED_SLIDES[featuredIdx].titleLine1}</span>
                  <span>{FEATURED_SLIDES[featuredIdx].titleLine2}</span>
                </h2>
                <p className="rp-featured-sub">{FEATURED_SLIDES[featuredIdx].subtitle}</p>
                <button
                  type="button"
                  className="rp-view-recipe-btn"
                  onClick={() => openFeaturedRecipe(FEATURED_SLIDES[featuredIdx].recipeId)}
                >
                  <span>View Recipe</span>
                  <svg className="arrow-icon" viewBox="0 0 20 20" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4.5 10H15.5M15.5 10L11 5.5M15.5 10L11 14.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </div>
            </article>

            <button
              type="button"
              className="rp-carousel-arrow rp-arrow-next rp-carousel-arrow-desktop"
              onClick={() => setFeaturedIdx(nextSlideIdx)}
              aria-label="Next featured recipe"
            >
              <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.4">
                <path d="M7.5 5l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>

          {/* Right Side Preview Card */}
          <div
            key={`peek-right-${FEATURED_SLIDES[nextSlideIdx].id}`}
            className="rp-peek-card rp-peek-right"
            onClick={() => setFeaturedIdx(nextSlideIdx)}
            role="button"
            tabIndex={0}
            aria-label={`Next recipe: ${FEATURED_SLIDES[nextSlideIdx].titleLine1} ${FEATURED_SLIDES[nextSlideIdx].titleLine2}`}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setFeaturedIdx(nextSlideIdx);
              }
            }}
          >
            <img
              src={FEATURED_SLIDES[nextSlideIdx].image}
              alt={`${FEATURED_SLIDES[nextSlideIdx].titleLine1} ${FEATURED_SLIDES[nextSlideIdx].titleLine2}`}
              className="rp-peek-img"
            />
            <div className="rp-peek-scrim" aria-hidden="true" />
          </div>
        </div>

        {/* Pagination Dots + Mobile/Tablet Arrows */}
        <div className="rp-carousel-controls-bar">
          <button
            type="button"
            className="rp-carousel-arrow-mobile"
            onClick={() => setFeaturedIdx(prevSlideIdx)}
            aria-label="Previous featured recipe"
          >
            <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.4">
              <path d="M12.5 5L7.5 10l5 5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          <div className="rp-carousel-dots" role="tablist" aria-label="Featured recipe slides">
            {FEATURED_SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={idx === featuredIdx}
                aria-label={`Slide ${idx + 1}: ${slide.titleLine1} ${slide.titleLine2}`}
                className={`rp-dot ${idx === featuredIdx ? 'is-active' : ''}`}
                onClick={() => setFeaturedIdx(idx)}
              />
            ))}
          </div>

          <button
            type="button"
            className="rp-carousel-arrow-mobile"
            onClick={() => setFeaturedIdx(nextSlideIdx)}
            aria-label="Next featured recipe"
          >
            <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.4">
              <path d="M7.5 5l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </section>

      {/* ====================================================================
          2. Two-Column Layout: Recipe Collections Sidebar + All Recipes List
          ==================================================================== */}
      <section className="rp-catalog-section" aria-label="Recipe Collections and Directory">
        <div className="rp-container">
          <div className="rp-layout-grid">
            {/* Left Sidebar: Recipe Collections + Cook with Sobako Promo */}
            <aside className="rp-sidebar">
              <div className="rp-collections-block">
                <h2 className="rp-sidebar-heading">Recipe Collections</h2>
                <ul className="rp-collection-list" role="tablist" aria-label="Filter by recipe collection">
                  {RECIPE_COLLECTIONS.map((col) => {
                    const isActive = selectedCollection === col.id;
                    return (
                      <li key={col.id}>
                        <button
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          className={`rp-collection-btn ${isActive ? 'is-active' : ''}`}
                          onClick={() => setSelectedCollection(col.id)}
                        >
                          <span>
                            {col.label} ({col.count})
                          </span>
                          {isActive && (
                            <svg viewBox="0 0 20 20" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                              <path d="M4.5 10H15.5M15.5 10L11 5.5M15.5 10L11 14.5" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          )}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Cook with Sobako Promo */}
              <div className="rp-cook-promo">
                <h3 className="rp-cook-heading">
                  <span>Cook with</span>
                  <strong>Sobako</strong>
                </h3>
                <p className="rp-cook-copy">
                  Explore our range of traditional rice, porridge mixes and wholesome foods for your
                  everyday recipes.
                </p>

                <div className="rp-cook-pouch-wrap">
                  <img
                    src="/assets/pouch-cat-1.png"
                    alt="Sobako Red Rice Porridge Pack"
                    className="rp-cook-pouch"
                    loading="lazy"
                  />
                </div>

                <button
                  type="button"
                  className="rp-explore-btn"
                  onClick={() => onOpenProducts && onOpenProducts()}
                >
                  <span>Explore Products</span>
                  <svg className="arrow-icon" viewBox="0 0 20 20" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4.5 10H15.5M15.5 10L11 5.5M15.5 10L11 14.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </div>
            </aside>

            {/* Right Main Column: Header + Sort + Horizontal Recipe Cards */}
            <div className="rp-main-col">
              <div className="rp-list-header">
                <h2 className="rp-list-heading">{selectedCollection}</h2>

                <label className="rp-sort-wrap">
                  <span className="rp-sort-label">Sort by:</span>
                  <select
                    className="rp-sort-select"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    aria-label="Sort recipes"
                  >
                    <option value="latest">Latest</option>
                    <option value="quickest">Quickest</option>
                    <option value="az">A – Z</option>
                  </select>
                </label>
              </div>

              <div className="rp-cards-list">
                {filteredRecipes.map((recipe, idx) => (
                  <article
                    key={recipe.id}
                    className="rp-recipe-card"
                    style={{ '--rp-i': idx }}
                    onClick={() => setActiveRecipe(recipe)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveRecipe(recipe);
                      }
                    }}
                    tabIndex={0}
                    role="button"
                    aria-label={`View recipe: ${recipe.title}`}
                  >
                    <div className="rp-recipe-thumb-wrap">
                      <img
                        src={recipe.image}
                        alt={recipe.title}
                        className="rp-recipe-thumb"
                        loading="lazy"
                      />
                      <span className="rp-thumb-play-badge" aria-hidden="true">
                        <svg viewBox="0 0 20 20" width="16" height="16" fill="currentColor">
                          <path d="M6.5 4.8l9.2 5.2-9.2 5.2V4.8z" />
                        </svg>
                      </span>
                    </div>

                    <div className="rp-recipe-body">
                      <h3 className="rp-recipe-title">{recipe.title}</h3>
                      <p className="rp-recipe-desc">{recipe.description}</p>

                      <div className="rp-recipe-meta">
                        <span className="rp-meta-item">
                          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                            <circle cx="12" cy="12" r="9" />
                            <path d="M12 7v5l3 2" strokeLinecap="round" />
                          </svg>
                          {recipe.timeLabel}
                        </span>

                        <span className="rp-meta-item">
                          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                            <path d="M4 3v7a3 3 0 0 0 6 0V3M7 3v18M17 3v18M17 11c2.2 0 3.5-2 3.5-4.5S19.2 3 17 3" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                          {recipe.servings}
                        </span>

                        <span className="rp-meta-item">
                          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                            <path d="M12 21c-4-4-6-8-6-12a6 6 0 0 1 12 0c0 4-2 8-6 12z" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                          {recipe.difficulty}
                        </span>
                      </div>
                    </div>

                    <span className="rp-card-arrow-btn" aria-hidden="true">
                      <svg viewBox="0 0 20 20" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M4.5 10H15.5M15.5 10L11 5.5M15.5 10L11 14.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          3. Recipe Reader Modal (Opens on View Recipe or Card Click)
          ==================================================================== */}
      {activeRecipe && (
        <div
          className="bp-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="rp-modal-title"
          onClick={() => setActiveRecipe(null)}
        >
          <div className="bp-modal-dialog rp-modal-dialog" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="bp-modal-close"
              onClick={() => setActiveRecipe(null)}
              aria-label="Close recipe"
              title="Close"
            >
              <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M5 5l10 10M15 5L5 15" strokeLinecap="round" />
              </svg>
            </button>

            <div className="rp-modal-video-wrap">
              <video
                key={activeRecipe.id}
                className="rp-modal-video"
                src={
                  activeRecipe.videoUrl ||
                  'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4'
                }
                poster={activeRecipe.image}
                controls
                autoPlay
                playsInline
              >
                Your browser does not support video playback.
              </video>
              <span className="rp-video-live-pill">▶ Recipe Video</span>
            </div>

            <div className="bp-modal-content">
              <span className="rp-modal-pill">{activeRecipe.collection}</span>
              <h2 id="rp-modal-title" className="bp-modal-title">
                {activeRecipe.title}
              </h2>
              <p className="rp-modal-desc">{activeRecipe.description}</p>

              <div className="rp-modal-stats">
                <span>⏱ {activeRecipe.timeLabel}</span>
                <span>🍽 {activeRecipe.servings}</span>
                <span>🌿 {activeRecipe.difficulty}</span>
              </div>

              <h3 className="rp-modal-subhead">Ingredients</h3>
              <ul className="rp-modal-ingredients">
                {activeRecipe.ingredients.map((ing, i) => (
                  <li key={i}>{ing}</li>
                ))}
              </ul>

              <h3 className="rp-modal-subhead">Preparation Steps</h3>
              <ol className="bp-modal-list">
                {activeRecipe.steps.map((step, i) => (
                  <li key={i}>{step}</li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
