import React, { useState, useEffect, useRef } from 'react';

const RECIPES = [
  {
    id: 'heenbovitiya',
    name: 'Heenbovitiya',
    description:
      'Carefully selected rice varieties, naturally nutritious and full of authentic flavour.',
    bowlImage: '/assets/recipe-bowl-1.png',
    featuredImage: '/assets/recipe-featured-1.jpg',
    featuredAlt:
      'Warm ceramic bowl of traditional Sri Lankan Heenbovitiya rice porridge served on a woven straw coaster with misty hills behind',
    href: '#recipe-heenbovitiya',
  },
  {
    id: 'corn-rice-porridge',
    name: 'Corn Rice Porridge',
    description:
      'Carefully selected rice varieties, naturally nutritious and full of authentic flavour.',
    bowlImage: '/assets/recipe-bowl-2.png',
    featuredImage: '/assets/recipe-featured-2.jpg',
    featuredAlt:
      'Creamy ivory bowl of Sri Lankan Corn Rice Porridge served on a braided rattan coaster with misty mountain sunrise behind',
    href: '#recipe-corn-rice-porridge',
  },
  {
    id: 'herbal-rice-porridge',
    name: 'Herbal Rice Porridge',
    description:
      'Carefully selected rice varieties, naturally nutritious and full of authentic flavour.',
    bowlImage: '/assets/recipe-bowl-3.png',
    featuredImage: '/assets/recipe-featured-3.jpg',
    featuredAlt:
      'Traditional Sri Lankan Herbal Rice Porridge garnished with fresh curry leaves in a ceramic bowl on a linen tabletop',
    href: '#recipe-herbal-rice-porridge',
  },
];

export default function RecipesSection({ onOpenRecipes }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [shimmerKey, setShimmerKey] = useState(0);
  const sectionRef = useRef(null);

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

  const handleSelectRecipe = (idx) => {
    if (idx === activeIdx) return;
    setActiveIdx(idx);
    setShimmerKey((prev) => prev + 1);
  };

  return (
    <section
      ref={sectionRef}
      className={`recipes-section ${isVisible ? 'is-visible' : ''}`}
      id="recipes"
      aria-label="Traditional Recipes with Sobako"
    >
      <div className="recipes-container">
        <div className="recipes-layout">
          {/* Left Column: Featured Dynamic Recipe Scene */}
          <div className="recipes-featured-col">
            <div className="recipes-featured-card">
              {/* Pre-mounted stacked layers for buttery smooth crossfade & zoom morph */}
              {RECIPES.map((recipe, idx) => (
                <img
                  key={recipe.id}
                  src={recipe.featuredImage}
                  alt={recipe.featuredAlt}
                  className={`recipes-featured-img ${idx === activeIdx ? 'is-active' : ''}`}
                />
              ))}

              {/* Subtle animated light sheen sweep on bowl change */}
              <div key={shimmerKey} className="recipes-featured-sheen" aria-hidden="true" />

              {/* Bottom-Center Green 'More Recipes ->' CTA Button */}
              <div className="recipes-cta-overlay">
                <a
                  href="#recipes-page"
                  className="btn-more-recipes"
                  onClick={(e) => {
                    if (onOpenRecipes) {
                      e.preventDefault();
                      onOpenRecipes();
                    }
                  }}
                >
                  <span>More Recipes</span>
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

          {/* Right Column: Heading + 3 Clickable Porridge Bowl Cards */}
          <div className="recipes-list-col">
            <header className="recipes-header">
              <h2 className="recipes-heading">
                <span>Traditional</span>
                <span>
                  Recipes with <em className="recipes-heading-highlight">Sobako</em>
                </span>
              </h2>
            </header>

            <div className="recipes-cards-stack" role="listbox" aria-label="Select a porridge recipe">
              {RECIPES.map((recipe, idx) => {
                const isSelected = idx === activeIdx;
                return (
                  <div
                    key={recipe.id}
                    role="option"
                    aria-selected={isSelected}
                    tabIndex={0}
                    className={`recipe-item-card ${isSelected ? 'is-selected' : ''}`}
                    style={{ transitionDelay: isVisible ? `${140 + idx * 100}ms` : '0ms' }}
                    onClick={() => handleSelectRecipe(idx)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleSelectRecipe(idx);
                      }
                    }}
                  >
                    {/* Dark Espresso Tile with Overlapping Clickable Porridge Bowl */}
                    <div className="recipe-bowl-tile">
                      <img
                        src={recipe.bowlImage}
                        alt={`${recipe.name} porridge bowl`}
                        className="recipe-bowl-img"
                      />
                    </div>

                    {/* Recipe Details */}
                    <div className="recipe-item-body">
                      <h3 className="recipe-item-title">{recipe.name}</h3>
                      <p className="recipe-item-desc">{recipe.description}</p>
                      <a
                        href={recipe.href}
                        className="recipe-see-more"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSelectRecipe(idx);
                        }}
                      >
                        See More..
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
