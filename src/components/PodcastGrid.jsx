import React, { useState, useMemo } from 'react';
import PodcastCard from './PodcastCard';
import podcastsData from '../data/podcasts.json';
import './PodcastGrid.css';

const categories = ['All', 'Wellbeing', 'Gardening', 'Conservation', 'Adventure', 'Exploration', 'Community'];

const PodcastGrid = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [visibleCount, setVisibleCount] = useState(6);

  const filtered = useMemo(() => {
    return podcastsData.filter((p) => {
      const matchesSearch =
        p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = activeCategory === 'All' || p.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, activeCategory]);

  const visible = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  return (
    <section className="podcast-grid-section" id="podcasts">
      <div className="section-header">
        <h2 className="section-title">Tune in</h2>
        <p className="section-subtitle">
          Find the best UK wildlife podcasts and immerse yourself in the great outdoors.
          From elusive birds to urban wildlife, the secret lives of trees and what plants and
          animals to look out for this season — we've got it all covered!
        </p>
      </div>

      <div className="controls">
        <div className="search-wrapper">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search podcasts..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          {searchTerm && (
            <button className="clear-btn" onClick={() => setSearchTerm('')}>×</button>
          )}
        </div>

        <div className="filter-tabs">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`filter-tab ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => { setActiveCategory(cat); setVisibleCount(6); }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {visible.length === 0 ? (
        <div className="empty-state">
          <p>🌿 No podcasts found. Try a different search or category.</p>
        </div>
      ) : (
        <>
          <div className="results-count">
            Showing <strong>{visible.length}</strong> of <strong>{filtered.length}</strong> podcasts
          </div>
          <div className="cards-grid">
            {visible.map((podcast, i) => (
              <PodcastCard key={podcast.id} podcast={podcast} index={i} />
            ))}
          </div>
        </>
      )}

      {hasMore && (
        <div className="view-all-wrapper">
          <button className="view-all-btn" onClick={() => setVisibleCount(visibleCount + 3)}>
            Load More
          </button>
        </div>
      )}

      {!hasMore && filtered.length > 6 && (
        <div className="view-all-wrapper">
          <button className="view-all-btn secondary" onClick={() => setVisibleCount(6)}>
            Show Less
          </button>
        </div>
      )}
    </section>
  );
};

export default PodcastGrid;
