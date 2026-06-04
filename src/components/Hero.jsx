import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <div className="hero-text">
          <p className="hero-eyebrow">🎙️ Now Streaming</p>
          <h1 className="hero-title">
            Wild Life <span className="hero-highlight">Podcast</span>
          </h1>
          <p className="hero-subtitle">
            Tune into the UK's best wildlife audio journeys — from coastal cliffs
            to forest canopies, straight to your ears.
          </p>
          <a href="#podcasts" className="hero-cta">
            Browse Episodes
          </a>
        </div>
        <div className="hero-visual">
          <div className="headphone-wrapper">
            <div className="headphone-glow"></div>
            <img
              src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=400&fit=crop"
              alt="Headphones"
              className="headphone-img"
            />
            <div className="floating-badge badge-1">🦦 New Episode</div>
            <div className="floating-badge badge-2">🌿 9 Podcasts</div>
          </div>
        </div>
      </div>
      <div className="hero-wave">
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none">
          <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" fill="#ffffff" />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
