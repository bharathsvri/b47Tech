import React, { useState } from 'react';
import AppCard from '../AppCard/AppCard';
import ScreenshotModal from '../Modal/ScreenshotModal';
import { applications } from '../../data/apps';
import './AppShowcase.css';

export default function AppShowcase() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [modalOpen, setModalOpen] = useState(false);
  const [modalScreenshots, setModalScreenshots] = useState([]);
  const [currentPhotoIdx, setCurrentPhotoIdx] = useState(0);

  // Extract filters dynamically (All, platforms, and primary categories)
  const categories = ['All', 'Android', 'Windows', ...new Set(applications.map(app => app.category.split('&')[0].trim()))];

  const filteredApps = selectedCategory === 'All' 
    ? applications 
    : applications.filter(app => app.platform === selectedCategory || app.category.toLowerCase().includes(selectedCategory.toLowerCase()));

  const handleOpenScreenshots = (app) => {
    if (app.screenshots && app.screenshots.length > 0) {
      setModalScreenshots(app.screenshots);
      setCurrentPhotoIdx(0);
      setModalOpen(true);
    }
  };

  return (
    <section id="apps" className="section apps-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-tag">Published Products</span>
          <h2 className="section-title">Applications &amp; Software Suite</h2>
          <p className="section-subtitle">
            Explore our curated lineup of Android mobile and Windows desktop applications crafted with focus on offline autonomy, high performance, and clean native user experiences.
          </p>
        </div>

        {/* Filter Bar */}
        <div className="apps-filter-bar">
          <div className="filter-buttons-group">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                className={`filter-btn ${selectedCategory === category ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
          <span className="apps-count-badge">
            Showing {filteredApps.length} of {applications.length} Apps
          </span>
        </div>

        {/* Applications Grid */}
        <div className="apps-grid">
          {filteredApps.map((app) => (
            <AppCard 
              key={app.id} 
              app={app} 
              onOpenScreenshots={handleOpenScreenshots}
            />
          ))}
        </div>
      </div>

      {/* Reusable Screenshot Lightbox Modal */}
      <ScreenshotModal 
        isOpen={modalOpen} 
        onClose={() => setModalOpen(false)} 
        screenshots={modalScreenshots}
        currentIndex={currentPhotoIdx}
        onNavigate={setCurrentPhotoIdx}
      />
    </section>
  );
}
