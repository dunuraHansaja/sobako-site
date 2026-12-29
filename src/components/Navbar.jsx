import React, { useState, useEffect } from 'react';

const NAV_ITEMS = [
  { label: 'Products', page: 'products', section: null, href: '#products-page' },
  { label: 'Recipes', page: 'recipes', section: null, href: '#recipes-page' },
  { label: 'B2B', page: 'b2b', section: null, href: '#b2b-page' },
  { label: 'Blogs', page: 'blogs', section: null, href: '#blogs-page' },
  { label: 'About Us', page: 'about', section: null, href: '#about-page' },
  { label: 'Contact Us', page: 'contact', section: null, href: '#contact-page' },
];

export default function Navbar({
  currentPage = 'home',
  onNavigate,
  cartCount = 0,
  wishlistCount = 0,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const handleLinkClick = (e, item) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(item.page, item.section);
    }
    setMobileMenuOpen(false);
  };

  const handleLogoClick = (e) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate('home');
    }
    setMobileMenuOpen(false);
  };

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 960) {
        setMobileMenuOpen(false);
      }
    };

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };

    handleScroll();
    window.addEventListener('resize', handleResize);
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <header className={`navbar ${isScrolled ? 'navbar--glass' : ''}`}>
      <div className="navbar-inner">
        {/* Brand Logo */}
        <a href="#" className="brand-logo" aria-label="Sobako Home" onClick={handleLogoClick}>
          <span className="brand-wordmark">
            Sob
            <span className="leaf-letter">
              a
              <svg
                className="brand-leaf"
                viewBox="0 0 24 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M3 16C3 8.5 10.5 2 21 2C19.5 11.5 13 17 3 16Z"
                  fill="#136F3A"
                />
                <path
                  d="M1 13C1 7.5 5.5 3.5 11.5 3C9.5 9.5 6 13 1 13Z"
                  fill="#238C4E"
                />
              </svg>
            </span>
            ko
          </span>
          <span className="brand-tagline">Our tradition. Your wellness.</span>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="nav-links" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => {
            const isActive =
              (item.page === 'products' && currentPage === 'products') ||
              (item.page === 'recipes' && currentPage === 'recipes') ||
              (item.page === 'blogs' && currentPage === 'blogs') ||
              (item.page === 'contact' && currentPage === 'contact') ||
              (item.page === 'b2b' && currentPage === 'b2b') ||
              (item.page === 'about' && currentPage === 'about');
            return (
              <a
                key={item.label}
                href={item.href}
                className={`nav-link ${isActive ? 'is-active' : ''}`}
                onClick={(e) => handleLinkClick(e, item)}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Action Icons & Mobile Hamburger Button */}
        <div className="nav-actions">
          <button
            className={`icon-btn nav-cart-btn ${currentPage === 'wishlist' ? 'is-active' : ''}`}
            aria-label={`Wishlist (${wishlistCount} saved)`}
            title="Wishlist"
            type="button"
            onClick={() => onNavigate && onNavigate('wishlist')}
          >
            <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
            {wishlistCount > 0 && <span className="nav-cart-badge">{wishlistCount}</span>}
          </button>

          <button
            className={`icon-btn nav-cart-btn ${currentPage === 'cart' ? 'is-active' : ''}`}
            aria-label={`Shopping Cart (${cartCount} items)`}
            title="Cart"
            type="button"
            onClick={() => onNavigate && onNavigate('cart')}
          >
            <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
              <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 3c0 .55.45 1 1 1h1l3.6 7.59-1.35 2.44C4.52 15.37 5.48 17 7 17h11c.55 0 1-.45 1-1s-.45-1-1-1H7l1.1-2h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49A.996.996 0 0 0 20.01 4H5.21l-.67-1.43a.993.993 0 0 0-.9-.57H2c-.55 0-1 .45-1 1zm16 15c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z" />
            </svg>
            {cartCount > 0 && <span className="nav-cart-badge">{cartCount}</span>}
          </button>

          <button
            className={`icon-btn ${currentPage === 'profile' ? 'is-active' : ''}`}
            aria-label="User Account"
            title="My Profile"
            type="button"
            onClick={() => onNavigate && onNavigate('profile')}
          >
            <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
              <path d="M12 12c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm0 2.5c-3.34 0-10 1.67-10 5V22h20v-2.5c0-3.33-6.66-5-10-5z" />
            </svg>
          </button>

          <button
            className="menu-toggle"
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobileDrawer"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            <span className="hamburger-bar" />
            <span className="hamburger-bar" />
            <span className="hamburger-bar" />
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        id="mobileDrawer"
        className={`mobile-drawer ${mobileMenuOpen ? 'is-open' : ''}`}
        aria-hidden={!mobileMenuOpen}
      >
        <nav className="mobile-nav-list" aria-label="Mobile Navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="mobile-nav-link"
              onClick={(e) => handleLinkClick(e, item)}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

