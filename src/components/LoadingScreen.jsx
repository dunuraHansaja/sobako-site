import React, { useState, useEffect } from 'react';

export default function LoadingScreen({ onFinish }) {
  const [phase, setPhase] = useState('loading'); // 'loading' | 'exiting' | 'done'

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const exitTimer = setTimeout(() => {
      setPhase('exiting');
      document.body.style.overflow = prevOverflow;
    }, 2000);

    const doneTimer = setTimeout(() => {
      setPhase('done');
      if (onFinish) onFinish();
    }, 2700);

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
      <div className="loader-ambient-ring loader-ring-1" aria-hidden="true" />
      <div className="loader-ambient-ring loader-ring-2" aria-hidden="true" />

      <div className="sobako-loader-content">
        {/* Official Sobako Logo with Cinematic Reveal & Sheen Sweep */}
        <div className="loader-logo-stage">
          <img
            src="/assets/sobako-logo-official.png"
            alt="Sobako — Sri Lankan Goodness, Worldwide"
            className="loader-official-logo"
          />
          <span className="loader-logo-sheen" aria-hidden="true" />
        </div>

        {/* Minimal Sleek Progress Line */}
        <div className="loader-progress-track loader-progress-wide" aria-hidden="true">
          <span className="loader-progress-fill" />
        </div>
      </div>
    </div>
  );
}
