import React, { useState, useEffect, useRef } from 'react';

const EXPLORE_LINKS = [
  { label: 'Home', href: '#' },
  { label: 'Products', href: '#products' },
  { label: 'Recipes', href: '#recipes' },
  { label: 'B2B', href: '#b2b' },
  { label: 'About Us', href: '#about' },
  { label: 'Contact Us', href: '#contact' },
];

const SUPPORT_LINKS = [
  { label: 'Contact Us', href: '#contact' },
  { label: 'FAQs', href: '#faqs' },
  { label: 'Shipping & Delivery', href: '#shipping' },
  { label: 'Returns & Refunds', href: '#returns' },
  { label: 'Privacy Policy', href: '#privacy' },
  { label: 'Terms & Conditions', href: '#terms' },
];

export default function Footer({ onNavigate }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const footerRef = useRef(null);

  useEffect(() => {
    const node = footerRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.12 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 4000);
  };

  return (
    <footer
      ref={footerRef}
      className={`site-footer ${isVisible ? 'is-visible' : ''}`}
      id="contact"
      aria-label="Sobako Footer"
    >
      {/* Vintage Sri Lankan Pela & Rice Paddy Etching Background */}
      <div className="footer-bg-layer" aria-hidden="true">
        <img
          src="/assets/footer-bg-sketch.jpg"
          alt=""
          className="footer-bg-img"
          loading="lazy"
        />
        <div className="footer-bg-tint" />
      </div>

      <div className="footer-container">
        <div className="footer-main-grid">
          {/* Left Column: Brand Logo, Awards & Global Certifications */}
          <div className="footer-brand-col">
            <a
              href="#"
              className="footer-brand-logo"
              aria-label="Sobako Home"
              onClick={(e) => {
                if (!onNavigate) return;
                e.preventDefault();
                onNavigate('home');
              }}
            >
              <span className="footer-brand-wordmark">
                Sob
                <span className="footer-leaf-letter">
                  a
                  <svg
                    className="footer-brand-leaf"
                    viewBox="0 0 40 54"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <path
                      d="M5 52C1 34 9 10 37 2C41 24 33 46 5 52Z"
                      fill="currentColor"
                    />
                    <path
                      d="M7 49C13 36 21 22 33 8"
                      stroke="#f8e7d8"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
                ko
              </span>
              <span className="footer-brand-tagline">Sri Lankan Goodness, Worldwide</span>
            </a>

            {/* Awards Trophies Showcase */}
            <div className="footer-awards-wrap">
              <img
                src="/assets/footer-awards.png"
                alt="Sobako National & International Quality Awards"
                className="footer-awards-img"
                loading="lazy"
              />
            </div>

            {/* International Food Safety & Organic Certifications */}
            <div className="footer-certs-wrap">
              <img
                src="/assets/footer-certifications.png"
                alt="FDA, USDA Organic, ISO 22000:2018, HACCP, and JAS Certified Organic"
                className="footer-certs-img"
                loading="lazy"
              />
            </div>
          </div>

          {/* Right Column: Newsletter + Explore/Support Links + Follow Us */}
          <div className="footer-nav-col">
            {/* Stay In Touch Newsletter Box */}
            <div className="footer-newsletter">
              <h2 className="footer-newsletter-heading">
                Stay In <em className="footer-heading-highlight">Touch</em>
              </h2>
              <p className="footer-newsletter-sub">
                We&apos;ll send our new products updates &amp; offers to you!
              </p>

              <form className="footer-email-form" onSubmit={handleSubscribe}>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter Your Email"
                  aria-label="Enter Your Email"
                  className="footer-email-input"
                />
                <button
                  type="submit"
                  className="footer-email-submit"
                  aria-label="Subscribe to newsletter"
                  title="Subscribe"
                >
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
                </button>
              </form>

              {subscribed && (
                <p className="footer-subscribe-msg" role="status">
                  Thank you for subscribing to Sobako updates!
                </p>
              )}
            </div>

            {/* Two Navigation Link Columns */}
            <div className="footer-links-grid">
              <div className="footer-link-group">
                <h3 className="footer-group-title">Explore</h3>
                <ul className="footer-link-list">
                  {EXPLORE_LINKS.map((item) => (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        className="footer-link"
                        onClick={(e) => {
                          if (!onNavigate) return;
                          if (item.label === 'Products') {
                            e.preventDefault();
                            onNavigate('products');
                          } else if (item.label === 'Recipes') {
                            e.preventDefault();
                            onNavigate('recipes');
                          } else if (item.label === 'Contact Us') {
                            e.preventDefault();
                            onNavigate('contact');
                          } else if (item.label === 'B2B') {
                            e.preventDefault();
                            onNavigate('b2b');
                          } else if (item.label === 'About Us') {
                            e.preventDefault();
                            onNavigate('about');
                          } else if (item.label === 'Home') {
                            e.preventDefault();
                            onNavigate('home');
                          } else if (item.href.startsWith('#') && item.href.length > 1) {
                            e.preventDefault();
                            onNavigate('home', item.href.slice(1));
                          }
                        }}
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="footer-link-group">
                <h3 className="footer-group-title">Support</h3>
                <ul className="footer-link-list">
                  {SUPPORT_LINKS.map((item) => (
                    <li key={item.label}>
                      <a href={item.href} className="footer-link">
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Follow Us Social Icons Row */}
            <div className="footer-social-row">
              <span className="footer-social-label">Follow Us</span>
              <div className="footer-social-icons">
                {/* YouTube */}
                <a
                  href="#youtube"
                  className="footer-social-btn"
                  aria-label="Sobako on YouTube"
                  title="YouTube"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22">
                    <path d="M21.58 7.19a2.5 2.5 0 0 0-1.76-1.77C18.25 5 12 5 12 5s-6.25 0-7.82.42a2.5 2.5 0 0 0-1.76 1.77C2 8.77 2 12 2 12s0 3.23.42 4.81a2.5 2.5 0 0 0 1.76 1.77C5.75 19 12 19 12 19s6.25 0 7.82-.42a2.5 2.5 0 0 0 1.76-1.77C22 15.23 22 12 22 12s0-3.23-.42-4.81zM10 15V9l5.2 3-5.2 3z" />
                  </svg>
                </a>

                {/* Facebook */}
                <a
                  href="#facebook"
                  className="footer-social-btn"
                  aria-label="Sobako on Facebook"
                  title="Facebook"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                    <path d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h7.5v-7h-2.3v-2.7h2.3V9.3c0-2.3 1.4-3.6 3.5-3.6 1 0 1.8.07 2.1.1v2.4h-1.4c-1.1 0-1.3.53-1.3 1.3v1.8h2.6l-.35 2.7H15.4v7H19a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2z" />
                  </svg>
                </a>

                {/* LinkedIn */}
                <a
                  href="#linkedin"
                  className="footer-social-btn"
                  aria-label="Sobako on LinkedIn"
                  title="LinkedIn"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                    <path d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2zM8.3 18.2H5.8v-8h2.5v8zM7.05 9.15a1.45 1.45 0 1 1 0-2.9 1.45 1.45 0 0 1 0 2.9zM18.2 18.2h-2.5v-4.2c0-1-.02-2.3-1.4-2.3-1.4 0-1.6 1.1-1.6 2.2v4.3h-2.5v-8h2.4v1.1h.03c.33-.63 1.15-1.3 2.37-1.3 2.54 0 3.01 1.67 3.01 3.85v4.35z" />
                  </svg>
                </a>

                {/* TikTok */}
                <a
                  href="#tiktok"
                  className="footer-social-btn"
                  aria-label="Sobako on TikTok"
                  title="TikTok"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                    <path d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2zm-2.3 7.6a4.2 4.2 0 0 1-2.5-.82v3.72a3.9 3.9 0 1 1-3.38-3.87v2.06a1.88 1.88 0 1 0 1.33 1.8V6.2h2.05a2.35 2.35 0 0 0 2.5 2.35v2.05z" />
                  </svg>
                </a>

                {/* Instagram */}
                <a
                  href="#instagram"
                  className="footer-social-btn"
                  aria-label="Sobako on Instagram"
                  title="Instagram"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                    <path d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2zm-7 4.4a4.6 4.6 0 1 1 0 9.2 4.6 4.6 0 0 1 0-9.2zm0 2a2.6 2.6 0 1 0 0 5.2 2.6 2.6 0 0 0 0-5.2zm5.15-2.65a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Credit Bar */}
        <div className="footer-bottom-bar">
          <p className="footer-copyright">©2026 Sobako. All Rights Reserved</p>
          <p className="footer-credit">Web design and develop by Oora Labz</p>
        </div>
      </div>
    </footer>
  );
}
