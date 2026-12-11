import React, { useState, useEffect } from 'react';

export default function LoadingScreen({ onFinish }) {
  const [phase, setPhase] = useState('loading'); // 'loading' | 'exiting' | 'done'

  useEffect(() => {
    // Prevent background scrolling while preloader is active
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const exitTimer = setTimeout(() => {
      setPhase('exiting');
      document.body.style.overflow = prevOverflow;
    }, 1850);

    const doneTimer = setTimeout(() => {
      setPhase('done');
      if (onFinish) onFinish();
    }, 2550);

    return () => {
      clearTimeout(exitTimer);
      clearTimeout(doneTimer);
      document.body.style.overflow = prevOverflow;
    };
  }, [onFinish]);

  if (phase === 'done') return null;

  return (
    <div
      className={`sobako-loader ${phase === 'exiting' ? 'is-exiting' : ''}`}
      role="status"
      aria-live="polite"
      aria-label="Loading Sobako"
    >
      <div className="sobako-loader-glow" aria-hidden="true" />

      <div className="sobako-loader-content">
        {/* Minimalist Animated Golden Rice Stalk SVG */}
        <div className="loader-rice-icon" aria-hidden="true">
          <svg viewBox="0 0 80 96" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Stem & Leaves */}
            <path
              className="loader-stem"
              d="M36 90 C36 68, 38 42, 54 14"
              stroke="#126c39"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
            <path
              className="loader-leaf loader-leaf-1"
              d="M36 74 C24 64, 16 54, 14 40 C24 46, 32 58, 36 74 Z"
              fill="#198749"
            />
            <path
              className="loader-leaf loader-leaf-2"
              d="M38 62 C50 56, 60 50, 66 38 C56 42, 46 49, 38 62 Z"
              fill="#126c39"
            />

            {/* Staggered Blooming Golden Rice Grains */}
            <ellipse
              className="loader-grain g-1"
              cx="42"
              cy="46"
              rx="3.4"
              ry="7.5"
              transform="rotate(-32 42 46)"
              fill="#dfa02d"
            />
            <ellipse
              className="loader-grain g-2"
              cx="50"
              cy="41"
              rx="3.4"
              ry="7.5"
              transform="rotate(28 50 41)"
              fill="#e9b445"
            />
            <ellipse
              className="loader-grain g-3"
              cx="45"
              cy="32"
              rx="3.2"
              ry="7"
              transform="rotate(-28 45 32)"
              fill="#e9b445"
            />
            <ellipse
              className="loader-grain g-4"
              cx="54"
              cy="28"
              rx="3.2"
              ry="7"
              transform="rotate(30 54 28)"
              fill="#dfa02d"
            />
            <ellipse
              className="loader-grain g-5"
              cx="49"
              cy="19"
              rx="2.9"
              ry="6.5"
              transform="rotate(-22 49 19)"
              fill="#f0c35b"
            />
            <ellipse
              className="loader-grain g-6"
              cx="57"
              cy="16"
              rx="2.8"
              ry="6.2"
              transform="rotate(24 57 16)"
              fill="#e9b445"
            />
            <ellipse
              className="loader-grain g-7"
              cx="56"
              cy="8"
              rx="2.5"
              ry="5.5"
              transform="rotate(8 56 8)"
              fill="#f3cc6e"
            />
          </svg>
        </div>

        {/* Sobako Wordmark */}
        <div className="loader-brand">
          <span className="loader-wordmark">
            Sob
            <span className="loader-leaf-letter">
              a
              <svg
                className="loader-brand-leaf"
                viewBox="0 0 24 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path d="M3 16C3 8.5 10.5 2 21 2C19.5 11.5 13 17 3 16Z" fill="#126c39" />
                <path d="M1 13C1 7.5 5.5 3.5 11.5 3C9.5 9.5 6 13 1 13Z" fill="#238c4e" />
              </svg>
            </span>
            ko
          </span>
          <span className="loader-tagline">Traditional Rice. Daily Goodness.</span>
        </div>

        {/* Minimal Sleek Progress Line */}
        <div className="loader-progress-track" aria-hidden="true">
          <span className="loader-progress-fill" />
        </div>
      </div>
    </div>
  );
}
