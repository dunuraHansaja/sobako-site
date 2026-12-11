import React, { useState, useEffect, useRef } from 'react';

const RETAILERS = [
  {
    id: 'cargills',
    name: 'Cargills Food City',
    image: '/assets/retailer-cargills.png',
    brandClass: 'retailer-card--cargills',
    bgColor: '#6d0100',
  },
  {
    id: 'keells',
    name: 'Keells Super',
    image: '/assets/retailer-keells.png',
    brandClass: 'retailer-card--keells',
    bgColor: '#5bb847',
  },
  {
    id: 'arpico',
    name: 'Arpico Supercentre',
    image: '/assets/retailer-arpico.png',
    brandClass: 'retailer-card--arpico',
    bgColor: '#1b2f76',
  },
];

function TiltRetailerCard({ retailer, delayMs }) {
  const [tiltStyle, setTiltStyle] = useState({});
  const [glareStyle, setGlareStyle] = useState({ opacity: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width;
    const relY = (e.clientY - rect.top) / rect.height;

    const rotateY = (relX - 0.5) * 14;
    const rotateX = (0.5 - relY) * 14;

    setTiltStyle({
      transform: `perspective(700px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(
        2
      )}deg) translateY(-6px) scale(1.03)`,
    });
    setGlareStyle({
      opacity: 1,
      background: `radial-gradient(circle at ${(relX * 100).toFixed(1)}% ${(relY * 100).toFixed(
        1
      )}%, rgba(255, 255, 255, 0.34) 0%, rgba(255, 255, 255, 0) 68%)`,
    });
  };

  const handleMouseLeave = () => {
    setTiltStyle({});
    setGlareStyle({ opacity: 0 });
  };

  return (
    <div
      className="retailer-card-reveal"
      style={{ transitionDelay: `${delayMs}ms` }}
    >
      <div
        className={`retailer-card ${retailer.brandClass}`}
        style={{ backgroundColor: retailer.bgColor, ...tiltStyle }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        tabIndex={0}
        aria-label={`Available at ${retailer.name}`}
      >
        <img
          src={retailer.image}
          alt={retailer.name}
          className="retailer-logo-img"
          loading="lazy"
        />
        <span className="retailer-glare" style={glareStyle} aria-hidden="true" />
        <span className="retailer-shine-sweep" aria-hidden="true" />
      </div>
    </div>
  );
}

export default function AvailabilitySection({ onOpenProducts }) {
  const [isVisible, setIsVisible] = useState(false);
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
      { threshold: 0.18 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`availability-section ${isVisible ? 'is-visible' : ''}`}
      id="availability"
      aria-label="Where to Find Sobako Products"
    >
      <div className="availability-split">
        {/* Left Half: Heading + 2x2 Retail Partners Grid */}
        <div className="availability-left">
          <div className="availability-left-inner">
            <header className="availability-header">
              <h2 className="availability-heading">
                <span>
                  Goodness Is <em className="availability-highlight">Closer</em>
                </span>
                <span>Than You Think</span>
              </h2>
            </header>

            <div className="retailers-grid">
              {RETAILERS.map((retailer, idx) => (
                <TiltRetailerCard
                  key={retailer.id}
                  retailer={retailer}
                  delayMs={120 + idx * 100}
                />
              ))}

              {/* Bottom-Right Editorial Availability Text Tile */}
              <div
                className="retailer-card-reveal"
                style={{ transitionDelay: '420ms' }}
              >
                <div className="retailer-text-tile">
                  <p className="retailer-text-copy">
                    All Supermarkets,
                    <br />
                    Pharmacies and
                    <br />
                    Ayurvedic pharmacies.
                  </p>
                  <span className="retailer-text-accent" aria-hidden="true" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Half: Edge-to-Edge Sobako Tote Bag Delivery Photo + Order Now CTA */}
        <div className="availability-right">
          <div className="availability-photo-frame">
            <img
              src="/assets/delivery-bag.jpg?v=2"
              alt="Handing over a canvas Sobako tote bag filled with Sri Lankan traditional rice and porridge packs"
              className="availability-photo"
              loading="lazy"
            />
            <div className="availability-photo-vignette" aria-hidden="true" />

            {/* Overlaid 'Order Now ->' Button Positioned Over Lower Center of Tote Bag */}
            <div className="availability-cta-overlay">
              <a
                href="#products-page"
                className="btn-order-now"
                onClick={(e) => {
                  if (onOpenProducts) {
                    e.preventDefault();
                    onOpenProducts();
                  }
                }}
              >
                <span className="btn-order-label">Order Now</span>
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
                <span className="btn-order-sheen" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
