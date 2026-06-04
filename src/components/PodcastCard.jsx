import React, { useState } from 'react';
import './PodcastCard.css';

const PodcastCard = ({ podcast, index }) => {
  const [playing, setPlaying] = useState(false);
  const [liked, setLiked] = useState(false);

  return (
    <div
      className="podcast-card"
      style={{ animationDelay: `${index * 0.08}s` }}
    >
      <div className="card-image-wrapper">
        <img
          src={podcast.image}
          alt={podcast.title}
          className="card-image"
          loading="lazy"
        />
        <div className="card-overlay">
          <button
            className={`play-btn ${playing ? 'playing' : ''}`}
            onClick={() => setPlaying(!playing)}
            aria-label={playing ? 'Pause' : 'Play'}
          >
            {playing ? (
              <svg viewBox="0 0 24 24" fill="currentColor">
                <rect x="6" y="4" width="4" height="16" rx="1"/>
                <rect x="14" y="4" width="4" height="16" rx="1"/>
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 5v14l11-7z"/>
              </svg>
            )}
          </button>
        </div>
        <span className="card-category">{podcast.category}</span>
        <button
          className={`like-btn ${liked ? 'liked' : ''}`}
          onClick={() => setLiked(!liked)}
          aria-label="Like"
        >
          ♥
        </button>
      </div>

      <div className="card-body">
        <div className="card-meta">
          <span className="card-date">📅 {podcast.date}</span>
          <span className="card-duration">⏱ {podcast.duration}</span>
        </div>
        <h3 className="card-title">{podcast.title}</h3>
        <p className="card-desc">{podcast.description}</p>
        <button
          className={`play-now-btn ${playing ? 'active' : ''}`}
          onClick={() => setPlaying(!playing)}
        >
          {playing ? '⏸ Pause' : '▶ Play Now'}
        </button>
      </div>
    </div>
  );
};

export default PodcastCard;
