import React, { useState, useMemo, useEffect, useRef } from 'react';
import ProductDetailView from './ProductDetailView.jsx';

const ALL_PRODUCTS = [
  {
    id: 'p-1',
    title: 'Rice Mix Porridge Sri Lanka',
    subtitle: 'Nutritious Rice Blend',
    category: 'Porridge',
    weight: '200g',
    meta: '200g | 10 servings',
    price: 495,
    image: '/assets/pouch-cat-2.png',
    tags: ['Most Selling', 'Special Offers'],
    dietary: ['Gluten Free', 'No Preservatives'],
  },
  {
    id: 'p-2',
    title: 'Heenbovitiya Herbal Porridge',
    subtitle: 'Traditional Herbal Blend',
    category: 'Herbal Porridge',
    weight: '200g',
    meta: '200g | 10 servings',
    price: 540,
    image: '/assets/pouch-cat-3.png',
    tags: ['New', 'Most Selling'],
    dietary: ['Gluten Free', 'Organic', 'No Preservatives'],
  },
  {
    id: 'p-3',
    title: 'Corn Rice Porridge Blend',
    subtitle: 'Wholesome Corn & Rice',
    category: 'Porridge',
    weight: '200g',
    meta: '200g | 10 servings',
    price: 495,
    image: '/assets/pouch-cat-2.png',
    tags: ['Most Selling'],
    dietary: ['Gluten Free', 'No Preservatives'],
  },
  {
    id: 'p-4',
    title: 'Red Rice Heritage Porridge',
    subtitle: 'Nutritious Red Rice Blend',
    category: 'Porridge',
    weight: '200g',
    meta: '200g | 10 servings',
    price: 520,
    image: '/assets/pouch-cat-1.png',
    tags: ['Special Offers', 'New'],
    dietary: ['Gluten Free', 'Organic'],
  },
  {
    id: 'p-5',
    title: 'Suwandel Traditional Rice',
    subtitle: 'Aromatic Heirloom Rice',
    category: 'Rice',
    weight: '800g',
    meta: '800g | 12 servings',
    price: 980,
    image: '/assets/pouch-cat-5.png',
    tags: ['Most Selling', 'Packages'],
    dietary: ['Gluten Free', 'Organic', 'No Preservatives'],
  },
  {
    id: 'p-6',
    title: 'Kalu Heenati Porridge Mix',
    subtitle: 'Antioxidant Rich Blend',
    category: 'Herbal Porridge',
    weight: '200g',
    meta: '200g | 10 servings',
    price: 560,
    image: '/assets/pouch-cat-4.png',
    tags: ['New'],
    dietary: ['Gluten Free', 'Organic', 'Sugar Free'],
  },
  {
    id: 'p-7',
    title: 'Traditional Red Rice Flour',
    subtitle: 'Stone-Milled Heirloom Flour',
    category: 'Flour',
    weight: '400g',
    meta: '400g | Family Pack',
    price: 620,
    image: '/assets/pouch-cat-1.png',
    tags: ['Special Offers'],
    dietary: ['Gluten Free', 'No Preservatives'],
  },
  {
    id: 'p-8',
    title: 'Heirloom Rice Fusilli Pasta',
    subtitle: 'Wholesome Gluten-Free Pasta',
    category: 'Pasta',
    weight: '400g',
    meta: '400g | 6 servings',
    price: 750,
    image: '/assets/pouch-cat-5.png',
    tags: ['New', 'Special Offers'],
    dietary: ['Gluten Free', 'No Preservatives'],
  },
  {
    id: 'p-9',
    title: 'Sobako Family Gift Hamper',
    subtitle: 'Assorted Porridge & Rice Pack',
    category: 'Porridge',
    weight: '1kg',
    meta: '1kg | 5 Assorted Packs',
    price: 2250,
    image: '/assets/pouch-cat-2.png',
    tags: ['Packages', 'Special Offers'],
    dietary: ['Gluten Free', 'Organic', 'No Preservatives'],
  },
  {
    id: 'p-10',
    title: 'Gotukola Herbal Porridge',
    subtitle: 'Fresh Leaf Herbal Blend',
    category: 'Herbal Porridge',
    weight: '200g',
    meta: '200g | 10 servings',
    price: 510,
    image: '/assets/pouch-cat-3.png',
    tags: ['Most Selling'],
    dietary: ['Gluten Free', 'Organic', 'Sugar Free'],
  },
  {
    id: 'p-11',
    title: 'Madathawalu Traditional Rice',
    subtitle: 'Low-GI Heritage Red Rice',
    category: 'Rice',
    weight: '800g',
    meta: '800g | 12 servings',
    price: 940,
    image: '/assets/pouch-cat-1.png',
    tags: ['Most Selling'],
    dietary: ['Gluten Free', 'Organic', 'No Preservatives'],
  },
  {
    id: 'p-12',
    title: 'Kurakkan & Rice Porridge',
    subtitle: 'Finger Millet Nutritious Mix',
    category: 'Porridge',
    weight: '200g',
    meta: '200g | 10 servings',
    price: 495,
    image: '/assets/pouch-cat-4.png',
    tags: ['New'],
    dietary: ['Gluten Free', 'Sugar Free'],
  },
  {
    id: 'p-13',
    title: 'Mavee Traditional Rice',
    subtitle: 'Wholesome Everyday Grain',
    category: 'Rice',
    weight: '800g',
    meta: '800g | 12 servings',
    price: 890,
    image: '/assets/pouch-cat-3.png',
    tags: ['Special Offers'],
    dietary: ['Gluten Free', 'No Preservatives'],
  },
  {
    id: 'p-14',
    title: 'Golden Kuruluthuda Flour',
    subtitle: 'Fine Traditional Rice Flour',
    category: 'Flour',
    weight: '400g',
    meta: '400g | Family Pack',
    price: 650,
    image: '/assets/pouch-cat-5.png',
    tags: ['New'],
    dietary: ['Gluten Free', 'Organic'],
  },
  {
    id: 'p-15',
    title: 'Heirloom Rice Penne Pasta',
    subtitle: 'Artisanal Sri Lankan Pasta',
    category: 'Pasta',
    weight: '400g',
    meta: '400g | 6 servings',
    price: 780,
    image: '/assets/pouch-cat-2.png',
    tags: ['Packages'],
    dietary: ['Gluten Free', 'No Preservatives'],
  },
  {
    id: 'p-16',
    title: 'Polpala Wellness Porridge',
    subtitle: 'Soothing Ayurvedic Blend',
    category: 'Herbal Porridge',
    weight: '200g',
    meta: '200g | 10 servings',
    price: 530,
    image: '/assets/pouch-cat-3.png',
    tags: ['Special Offers'],
    dietary: ['Gluten Free', 'Organic', 'Sugar Free'],
  },
  {
    id: 'p-17',
    title: 'Sobako Morning Starter Pack',
    subtitle: '3-Pack Porridge Bundle',
    category: 'Porridge',
    weight: '1kg',
    meta: '600g | 30 servings',
    price: 1390,
    image: '/assets/pouch-cat-2.png',
    tags: ['Packages', 'Most Selling'],
    dietary: ['Gluten Free', 'No Preservatives'],
  },
  {
    id: 'p-18',
    title: 'Pachchaperumal Heritage Rice',
    subtitle: 'Rich Purple-Red Grain',
    category: 'Rice',
    weight: '800g',
    meta: '800g | 12 servings',
    price: 960,
    image: '/assets/pouch-cat-4.png',
    tags: ['New', 'Most Selling'],
    dietary: ['Gluten Free', 'Organic'],
  },
];

const QUICK_TAGS = ['Special Offers', 'New', 'Most Selling', 'Packages'];
const CATEGORIES = ['All', 'Herbal Porridge', 'Porridge', 'Flour', 'Pasta', 'Rice'];
const WEIGHTS = ['200g', '400g', '800g', '1kg'];
const DIETARY_OPTIONS = ['Gluten Free', 'Organic', 'No Preservatives', 'Sugar Free'];
const BANNER_SLIDES = [
  {
    id: 'bundle-offer',
    image: '/assets/products-banner-1.png',
    alt: 'Sobako Up to 15% Off Bundles — Explore Wellness Duo, Healthy Starter Pack, and Wonder Pack with Islandwide Delivery',
  },
  {
    id: 'gift-hamper',
    image: '/assets/products-banner-2.png',
    alt: 'Traditional Goodness, Wrapped With Love — Choose Your Favourites, Build Your Hamper, Send With Love',
  },
];

const ITEMS_PER_PAGE = 9;

export default function ProductsPage({
  wishlistIds: sharedWishlistIds,
  onToggleWishlist,
  onAddToCart,
  onBuyNow,
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTags, setSelectedTags] = useState([]);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedWeights, setSelectedWeights] = useState([]);
  const [selectedDietary, setSelectedDietary] = useState([]);
  const [priceSort, setPriceSort] = useState(null); // 'desc' | 'asc' | null
  const [maxPrice, setMaxPrice] = useState(2500);
  const [currentPage, setCurrentPage] = useState(1);

  const toggleMulti = (setter, value) => {
    setter((prev) =>
      prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]
    );
  };

  const formatMultiSummary = (arr) => {
    if (!arr.length) return '';
    return arr.length === 1 ? arr[0] : `${arr[0]} +${arr.length - 1}`;
  };

  // Accordion states
  const [openPrice, setOpenPrice] = useState(true);
  const [openCategories, setOpenCategories] = useState(true);
  const [openWeight, setOpenWeight] = useState(false);
  const [openDietary, setOpenDietary] = useState(false);

  // Mobile filter drawer toggle
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Banner slide state & hover pause
  const [bannerSlideIdx, setBannerSlideIdx] = useState(0);
  const [bannerPaused, setBannerPaused] = useState(false);

  // Interactive wishlist & cart states
  const [wishlistIds, setWishlistIds] = useState([]);
  const [cartFeedbackId, setCartFeedbackId] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Scroll-reveal for snacking banner
  const [snackingVisible, setSnackingVisible] = useState(false);
  const snackingRef = useRef(null);

  // Auto-cycle top banners smoothly every 5s (pauses on hover)
  useEffect(() => {
    if (bannerPaused) return undefined;
    const timer = setInterval(() => {
      setBannerSlideIdx((prev) => (prev + 1) % BANNER_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [bannerPaused, bannerSlideIdx]);

  useEffect(() => {
    const node = snackingRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setSnackingVisible(true);
        });
      },
      { threshold: 0.2 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Filtered & sorted products
  const filteredProducts = useMemo(() => {
    let list = ALL_PRODUCTS.filter((p) => {
      if (
        searchQuery.trim() &&
        !`${p.title} ${p.subtitle} ${p.category}`
          .toLowerCase()
          .includes(searchQuery.toLowerCase())
      ) {
        return false;
      }
      if (
        selectedTags.length > 0 &&
        !selectedTags.some((tag) => p.tags.includes(tag))
      ) {
        return false;
      }
      if (
        selectedCategories.length > 0 &&
        !selectedCategories.includes(p.category)
      ) {
        return false;
      }
      if (selectedWeights.length > 0 && !selectedWeights.includes(p.weight)) {
        return false;
      }
      if (
        selectedDietary.length > 0 &&
        !selectedDietary.some((opt) => p.dietary.includes(opt))
      ) {
        return false;
      }
      if (p.price > maxPrice) return false;
      return true;
    });

    if (priceSort === 'desc') {
      list = [...list].sort((a, b) => b.price - a.price);
    } else if (priceSort === 'asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    }

    return list;
}, [searchQuery, selectedTags, selectedCategories, selectedWeights, selectedDietary, priceSort, maxPrice]);

// Reset to page 1 when filters change
useEffect(() => {
  setCurrentPage(1);
  }, [searchQuery, selectedTags, selectedCategories, selectedWeights, selectedDietary, priceSort, maxPrice]);

const totalPages = Math.max(1, Math.ceil(filteredProducts.length / ITEMS_PER_PAGE));
const paginatedProducts = filteredProducts.slice(
  (currentPage - 1) * ITEMS_PER_PAGE,
  currentPage * ITEMS_PER_PAGE
);

const activeWishlistIds = onToggleWishlist ? sharedWishlistIds || [] : wishlistIds;

const toggleWishlist = (id) => {
  if (onToggleWishlist) {
    const prod = ALL_PRODUCTS.find((p) => p.id === id);
    if (prod) onToggleWishlist(prod);
    return;
  }
  setWishlistIds((prev) =>
    prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
  );
};

const handleAddToCart = (id) => {
  const prod = ALL_PRODUCTS.find((p) => p.id === id);
  if (prod && onAddToCart) {
    onAddToCart(prod, 1, false);
  }
  setCartFeedbackId(id);
  setTimeout(() => {
    setCartFeedbackId((curr) => (curr === id ? null : curr));
  }, 1100);
};

const clearAllFilters = () => {
  setSearchQuery('');
  setSelectedTags([]);
  setSelectedCategories([]);
  setSelectedWeights([]);
  setSelectedDietary([]);
  setPriceSort(null);
  setMaxPrice(2500);
};

const hasActiveFilters =
  Boolean(searchQuery.trim()) ||
  selectedTags.length > 0 ||
  selectedCategories.length > 0 ||
  selectedWeights.length > 0 ||
  selectedDietary.length > 0 ||
  Boolean(priceSort) ||
  maxPrice < 2500;

const handleCardMouseMove = (e) => {
  const card = e.currentTarget;
  const rect = card.getBoundingClientRect();
  const x = (e.clientX - rect.left) / rect.width;
  const y = (e.clientY - rect.top) / rect.height;
  const rotateY = ((x - 0.5) * 9).toFixed(2);
  const rotateX = ((0.5 - y) * 9).toFixed(2);
  card.style.setProperty('--mx', `${(x * 100).toFixed(1)}%`);
  card.style.setProperty('--my', `${(y * 100).toFixed(1)}%`);
  card.style.setProperty('--rx', `${rotateX}deg`);
  card.style.setProperty('--ry', `${rotateY}deg`);
};

const handleCardMouseLeave = (e) => {
  const card = e.currentTarget;
  card.style.setProperty('--rx', '0deg');
  card.style.setProperty('--ry', '0deg');
  card.style.setProperty('--mx', '50%');
  card.style.setProperty('--my', '40%');
};

if (selectedProduct) {
  return (
    <ProductDetailView
      product={selectedProduct}
      allProducts={ALL_PRODUCTS}
      wishlistIds={activeWishlistIds}
      onToggleWishlist={toggleWishlist}
      onSelectProduct={(prod) => setSelectedProduct(prod)}
      onAddToCart={onAddToCart}
      onBuyNow={onBuyNow}
      onBackToProducts={() => {
        setSelectedProduct(null);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }}
    />
  );
}

return (
  <div className="products-page">
    {/* ====================================================================
          Top Promotional Hero Banner Carousel (2 Official Full-Bleed Banners)
          ==================================================================== */}
    <section
      className="pp-hero-banner"
      aria-label="Sobako Promotional Banners"
      onMouseEnter={() => setBannerPaused(true)}
      onMouseLeave={() => setBannerPaused(false)}
    >
      <div className="pp-hero-slides-track">
        {BANNER_SLIDES.map((slide, idx) => (
          <div
            key={slide.id}
            className={`pp-hero-slide ${idx === bannerSlideIdx ? 'is-active' : ''}`}
            aria-hidden={idx !== bannerSlideIdx}
          >
            <img
              src={slide.image}
              alt=""
              aria-hidden="true"
              className="pp-hero-slide-blur-bg"
            />
            <img
              src={slide.image}
              alt={slide.alt}
              className="pp-hero-slide-img"
            />
          </div>
        ))}
      </div>

      {/* Subtle Left / Right Banner Arrow Controls */}
      <button
        type="button"
        className="pp-banner-arrow pp-banner-arrow--prev"
        onClick={() =>
          setBannerSlideIdx(
            (prev) => (prev - 1 + BANNER_SLIDES.length) % BANNER_SLIDES.length
          )
        }
        aria-label="Previous banner"
      >
        <svg viewBox="0 0 14 16" width="10" height="11" aria-hidden="true">
          <path d="M2 8L12 1.5V14.5L2 8Z" fill="currentColor" />
        </svg>
      </button>

      <button
        type="button"
        className="pp-banner-arrow pp-banner-arrow--next"
        onClick={() =>
          setBannerSlideIdx((prev) => (prev + 1) % BANNER_SLIDES.length)
        }
        aria-label="Next banner"
      >
        <svg viewBox="0 0 14 16" width="10" height="11" aria-hidden="true">
          <path d="M12 8L2 14.5V1.5L12 8Z" fill="currentColor" />
        </svg>
      </button>

      {/* Bottom-Center Banner Pagination Dots */}
      <div className="pp-hero-dots" role="tablist" aria-label="Banner slides">
        {BANNER_SLIDES.map((s, idx) => (
          <button
            key={s.id}
            type="button"
            role="tab"
            aria-selected={idx === bannerSlideIdx}
            aria-label={`Show banner ${idx + 1}`}
            className={`pp-hero-dot ${idx === bannerSlideIdx ? 'is-active' : ''}`}
            onClick={() => setBannerSlideIdx(idx)}
          />
        ))}
      </div>
    </section>

    {/* ====================================================================
          Main Products Catalog (Left Filter Sidebar + Right 3x3 Product Grid)
          ==================================================================== */}
    <section className="pp-catalog-section" aria-label="Sobako Product Catalog">
      <div className="pp-catalog-container">
        {/* Mobile Filter Bar Button */}
        <div className="pp-mobile-toolbar">
          <button
            type="button"
            className="pp-mobile-filter-btn"
            onClick={() => setMobileFiltersOpen((prev) => !prev)}
            aria-expanded={mobileFiltersOpen}
          >
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 6h16M7 12h10M10 18h4" strokeLinecap="round" />
            </svg>
            <span>{mobileFiltersOpen ? 'Hide Filters' : 'Filters & Search'}</span>
          </button>
          <span className="pp-result-count">
            {filteredProducts.length} {filteredProducts.length === 1 ? 'Product' : 'Products'}
          </span>
        </div>

        <div className="pp-catalog-layout">
          {/* Left Sidebar */}
          <aside className={`pp-sidebar ${mobileFiltersOpen ? 'is-open' : ''}`} aria-label="Product filters">
            {/* Search Box */}
            <div className="pp-search-box">
              <svg
                className="pp-search-icon"
                viewBox="0 0 24 24"
                width="16"
                height="16"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-3.5-3.5" strokeLinecap="round" />
              </svg>
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search"
                aria-label="Search products"
                className="pp-search-input"
              />
            </div>

            {/* 2x2 Quick Filter Pills (Multi-Select) */}
            <div className="pp-quick-tags">
              {QUICK_TAGS.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  className={`pp-quick-tag-btn ${selectedTags.includes(tag) ? 'is-active' : ''}`}
                  onClick={() => toggleMulti(setSelectedTags, tag)}
                >
                  {tag}
                </button>
              ))}
            </div>

            {/* Filters Heading + Optional Reset */}
            <div className="pp-filters-title-row">
              <h2 className="pp-filters-heading">Filters</h2>
              {hasActiveFilters && (
                <button type="button" className="pp-clear-filters-btn" onClick={clearAllFilters}>
                  Reset
                </button>
              )}
            </div>

            {/* Price Accordion */}
            {(() => {
              const priceParts = [];
              if (priceSort === 'desc') priceParts.push('Max – Min');
              else if (priceSort === 'asc') priceParts.push('Min – Max');
              if (maxPrice < 2500) priceParts.push(`≤ LKR ${maxPrice}`);
              const priceSummary = priceParts.join(' · ');
              const isCollapsedActive = !openPrice && priceParts.length > 0;
              return (
                <div className={`pp-filter-card ${isCollapsedActive ? 'is-collapsed-active' : ''}`}>
                  <button
                    type="button"
                    className="pp-filter-card-header"
                    onClick={() => setOpenPrice((prev) => !prev)}
                    aria-expanded={openPrice}
                  >
                    <span className="pp-filter-header-left">
                      <span>Price</span>
                      {isCollapsedActive && (
                        <span className="pp-filter-active-pill">
                          <span className="pp-filter-active-dot" aria-hidden="true" />
                          {priceSummary}
                        </span>
                      )}
                    </span>
                    <svg
                      className={`pp-chevron ${openPrice ? 'is-open' : ''}`}
                      viewBox="0 0 16 16"
                      width="14"
                      height="14"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M4 6l4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                  {openPrice && (
                    <div className="pp-filter-card-body">
                      <div className="pp-price-sort-row">
                        <button
                          type="button"
                          className={`pp-chip-btn ${priceSort === 'desc' ? 'is-active' : ''}`}
                          onClick={() => setPriceSort((p) => (p === 'desc' ? null : 'desc'))}
                        >
                          Max - Min
                        </button>
                        <button
                          type="button"
                          className={`pp-chip-btn ${priceSort === 'asc' ? 'is-active' : ''}`}
                          onClick={() => setPriceSort((p) => (p === 'asc' ? null : 'asc'))}
                        >
                          Min - Max
                        </button>
                      </div>
                      <div className="pp-price-slider-wrap">
                        <input
                          type="range"
                          min="450"
                          max="2500"
                          step="25"
                          value={maxPrice}
                          onChange={(e) => setMaxPrice(Number(e.target.value))}
                          aria-label="Maximum price"
                          className="pp-price-slider"
                        />
                        <div className="pp-price-range-labels">
                          <span>Min</span>
                          <span className="pp-price-current">Up to LKR {maxPrice}</span>
                          <span>Max</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })()}

              {/* Categories Accordion (Multi-Select) */}
              <div className={`pp-filter-card ${!openCategories && selectedCategories.length > 0 ? 'is-collapsed-active' : ''}`}>
                <button
                  type="button"
                  className="pp-filter-card-header"
                  onClick={() => setOpenCategories((prev) => !prev)}
                  aria-expanded={openCategories}
                >
                  <span className="pp-filter-header-left">
                    <span>Categories</span>
                      {!openCategories && selectedCategories.length > 0 && (
                    <span className="pp-filter-active-pill">
                      <span className="pp-filter-active-dot" aria-hidden="true" />
                      {formatMultiSummary(selectedCategories)}
                    </span>
                    )}
                  </span>
                  <svg
                    className={`pp-chevron ${openCategories ? 'is-open' : ''}`}
                    viewBox="0 0 16 16"
                    width="14"
                    height="14"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M4 6l4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
                {openCategories && (
                  <div className="pp-filter-card-body">
                    <div className="pp-chips-wrap">
                      {CATEGORIES.map((cat) => {
                        const isActive =
                          cat === 'All'
                            ? selectedCategories.length === 0
                            : selectedCategories.includes(cat);
                        return (
                          <button
                            key={cat}
                            type="button"
                            className={`pp-chip-btn ${isActive ? 'is-active' : ''}`}
                            onClick={() => {
                              if (cat === 'All') {
                                setSelectedCategories([]);
                              } else {
                                toggleMulti(setSelectedCategories, cat);
                              }
                            }}
                          >
                            {cat}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

                {/* Weight Accordion (Multi-Select) */}
                <div className={`pp-filter-card ${!openWeight && selectedWeights.length > 0 ? 'is-collapsed-active' : ''}`}>
                  <button
                    type="button"
                    className="pp-filter-card-header"
                    onClick={() => setOpenWeight((prev) => !prev)}
                    aria-expanded={openWeight}
                  >
                    <span className="pp-filter-header-left">
                      <span>Weight</span>
                        {!openWeight && selectedWeights.length > 0 && (
                      <span className="pp-filter-active-pill">
                        <span className="pp-filter-active-dot" aria-hidden="true" />
                        {formatMultiSummary(selectedWeights)}
                      </span>
                    )}
                    </span>
                    <svg
                      className={`pp-chevron ${openWeight ? 'is-open' : ''}`}
                      viewBox="0 0 16 16"
                      width="14"
                      height="14"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M4 6l4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                  {openWeight && (
                    <div className="pp-filter-card-body">
                      <div className="pp-chips-wrap">
                        {WEIGHTS.map((w) => (
                          <button
                            key={w}
                            type="button"
                            className={`pp-chip-btn ${selectedWeights.includes(w) ? 'is-active' : ''}`}
                            onClick={() => toggleMulti(setSelectedWeights, w)}
                          >
                            {w}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                  {/* Dietary Accordion (Multi-Select) */}
                  <div className={`pp-filter-card ${!openDietary && selectedDietary.length > 0 ? 'is-collapsed-active' : ''}`}>
                    <button
                      type="button"
                      className="pp-filter-card-header"
                      onClick={() => setOpenDietary((prev) => !prev)}
                      aria-expanded={openDietary}
                    >
                      <span className="pp-filter-header-left">
                        <span>Dietary</span>
                          {!openDietary && selectedDietary.length > 0 && (
                        <span className="pp-filter-active-pill">
                          <span className="pp-filter-active-dot" aria-hidden="true" />
                          {formatMultiSummary(selectedDietary)}
                        </span>
                    )}
                      </span>
                      <svg
                        className={`pp-chevron ${openDietary ? 'is-open' : ''}`}
                        viewBox="0 0 16 16"
                        width="14"
                        height="14"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M4 6l4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                    {openDietary && (
                      <div className="pp-filter-card-body">
                        <div className="pp-chips-wrap">
                          {DIETARY_OPTIONS.map((opt) => (
                            <button
                              key={opt}
                              type="button"
                              className={`pp-chip-btn ${selectedDietary.includes(opt) ? 'is-active' : ''}`}
                              onClick={() => toggleMulti(setSelectedDietary, opt)}
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </aside>

                {/* Right Main Product Grid + Pagination */}
                <div className="pp-grid-column">
                  {paginatedProducts.length === 0 ? (
                    <div className="pp-empty-state">
                      <p>No products match your selected filters.</p>
                      <button type="button" className="pp-reset-empty-btn" onClick={clearAllFilters}>
                        Clear All Filters
                      </button>
                    </div>
                  ) : (
                    <div key={`${currentPage}-${selectedCategories.join(',')}-${selectedTags.join(',')}-${priceSort}`} className="pp-products-grid">
                      {paginatedProducts.map((product, idx) => {
                        const isWishlisted = activeWishlistIds.includes(product.id);
                        const isAdded = cartFeedbackId === product.id;
                        const installment = (product.price / 3).toFixed(2);

                        return (
                          <article
                            key={product.id}
                            className="pp-product-card"
                            style={{ '--card-i': idx, animationDelay: `${idx * 55}ms`, cursor: 'pointer' }}
                            onClick={() => setSelectedProduct(product)}
                            onMouseMove={handleCardMouseMove}
                            onMouseLeave={handleCardMouseLeave}
                          >
                            {/* Subtle Raksha Watermark Reveal on Hover */}
                            <img
                              src="/assets/card-raksha-watermark.png"
                              alt=""
                              aria-hidden="true"
                              className="pp-card-watermark"
                            />

                            {/* Top-Right Green Category Pill */}
                            <div className="pp-card-top">
                              <span className="pp-card-badge">{product.category}</span>
                            </div>

                            {/* Product Pouch Image */}
                            <div className="pp-card-img-wrap">
                              <img
                                src={product.image}
                                alt={product.title}
                                className="pp-card-img"
                                loading="lazy"
                              />
                            </div>

                            {/* Card Info & Footer */}
                            <div className="pp-card-body">
                              <h3 className="pp-card-title">{product.title}</h3>
                              <p className="pp-card-subtitle">{product.subtitle}</p>

                              <div className="pp-card-footer">
                                <div className="pp-card-price-block">
                                  <span className="pp-card-meta">{product.meta}</span>
                                  <span className="pp-card-price">
                                    LKR {product.price.toFixed(2)}
                                  </span>
                                  <span className="pp-card-installment">
                                    3 X Rs. {installment} with <strong>mintpay</strong>
                                  </span>
                                </div>

                                <div className="pp-card-actions">
                                  {/* Wishlist Heart */}
                                  <button
                                    type="button"
                                    className={`pp-icon-action ${isWishlisted ? 'is-wishlisted' : ''}`}
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      toggleWishlist(product.id);
                                    }}
                                    aria-label="Toggle wishlist"
                                    title="Wishlist"
                                  >
                                    <svg
                                      viewBox="0 0 24 24"
                                      width="19"
                                      height="19"
                                      fill={isWishlisted ? 'currentColor' : 'none'}
                                      stroke="currentColor"
                                      strokeWidth="1.6"
                                    >
                                      <path
                                        d="M12 20.5C12 20.5 3.5 14.8 3.5 8.6C3.5 5.8 5.7 3.6 8.4 3.6C10.1 3.6 11.4 4.5 12 5.7C12.6 4.5 13.9 3.6 15.6 3.6C18.3 3.6 20.5 5.8 20.5 8.6C20.5 14.8 12 20.5 12 20.5Z"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                      />
                                    </svg>
                                  </button>

                                  {/* Cart+ Button */}
                                  <button
                                    type="button"
                                    className={`pp-icon-action ${isAdded ? 'is-added' : ''}`}
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleAddToCart(product.id);
                                    }}
                                    aria-label="Add to cart"
                                    title="Add to cart"
                                  >
                                    {isAdded ? (
                                      <svg
                                        viewBox="0 0 24 24"
                                        width="20"
                                        height="20"
                                        fill="none"
                                        stroke="#0e6c37"
                                        strokeWidth="2.4"
                                      >
                                        <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                                      </svg>
                                    ) : (
                                      <svg
                                        viewBox="0 0 26 24"
                                        width="21"
                                        height="19"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                      >
                                        <path
                                          d="M2 3.5H4.6L6.8 14.5H18.4L20.4 7H6"
                                          stroke="currentColor"
                                          strokeWidth="1.5"
                                          strokeLinecap="round"
                                          strokeLinejoin="round"
                                        />
                                        <circle cx="8.2" cy="18.5" r="1.4" fill="currentColor" />
                                        <circle cx="17" cy="18.5" r="1.4" fill="currentColor" />
                                        <circle cx="20.5" cy="5.5" r="4.2" fill="#3a2518" />
                                        <path
                                          d="M20.5 3.6V7.4M18.6 5.5H22.4"
                                          stroke="#ffffff"
                                          strokeWidth="1.3"
                                          strokeLinecap="round"
                                        />
                                      </svg>
                                    )}
                                  </button>
                                </div>
                              </div>
                            </div>
                          </article>
                        );
                      })}
                    </div>
                  )}

                  {/* Pagination Controls */}
                  {totalPages > 1 && (
                    <nav className="pp-pagination" aria-label="Product pages">
                      <button
                        type="button"
                        className="pp-page-arrow"
                        disabled={currentPage === 1}
                        onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                        aria-label="Previous page"
                      >
                        <svg viewBox="0 0 14 16" width="9" height="10" aria-hidden="true">
                          <path d="M2 8L12 1.5V14.5L2 8Z" fill="currentColor" />
                        </svg>
                      </button>

                      {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                        <button
                          key={pageNum}
                          type="button"
                          className={`pp-page-num ${currentPage === pageNum ? 'is-active' : ''}`}
                          onClick={() => setCurrentPage(pageNum)}
                          aria-current={currentPage === pageNum ? 'page' : undefined}
                        >
                          {pageNum}
                        </button>
                      ))}

                      <button
                        type="button"
                        className="pp-page-arrow is-accent"
                        disabled={currentPage === totalPages}
                        onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                        aria-label="Next page"
                      >
                        <svg viewBox="0 0 14 16" width="9" height="10" aria-hidden="true">
                          <path d="M12 8L2 14.5V1.5L12 8Z" fill="currentColor" />
                        </svg>
                      </button>
                    </nav>
                  )}
                </div>
              </div>
            </div>
          </section>

          {/* ====================================================================
          Bottom Green Promotional Banner ("SNACKING WITH SOBAKO")
          ==================================================================== */}
          <section
            ref={snackingRef}
            className={`pp-snacking-banner ${snackingVisible ? 'is-visible' : ''}`}
            aria-label="Snacking with Sobako Promotion"
          >
            {/* Decorative Floating Tropical Leaves Left & Right */}
            <svg className="pp-leaf-decor pp-leaf-left" viewBox="0 0 180 140" fill="none" aria-hidden="true">
              <path d="M-10 30C45 10 115 2 170 8C125 32 72 48 -10 58Z" fill="#2d661e" opacity="0.88" />
              <path d="M-12 95C38 68 95 62 148 76C100 100 50 114 -12 122Z" fill="#1f4d15" opacity="0.76" />
            </svg>
            <svg className="pp-leaf-decor pp-leaf-right" viewBox="0 0 140 160" fill="none" aria-hidden="true">
              <path d="M150 20C110 35 76 62 56 105C92 86 122 68 150 52Z" fill="#2d5f24" opacity="0.72" />
              <circle cx="88" cy="56" r="10" fill="#2b5a22" opacity="0.78" />
              <circle cx="110" cy="40" r="8" fill="#2b5a22" opacity="0.72" />
              <circle cx="70" cy="78" r="9" fill="#2b5a22" opacity="0.68" />
            </svg>

            <div className="pp-snacking-inner">
              <div className="pp-snacking-eyebrow">
                <span className="pp-eyebrow-line" aria-hidden="true" />
                <span>BUCKLE - UP FOR GUILT - FREE</span>
                <span className="pp-eyebrow-line" aria-hidden="true" />
              </div>

              <h2 className="pp-snacking-title">
                <span>SNACKING</span>
                <span>WITH SOBAKO</span>
              </h2>

              <p className="pp-snacking-sub">
                DELICIOUS BITES MADE FROM WHOLESOME NATURAL INGREDIENTS
              </p>
            </div>
          </section>
        </div>
        );
}
