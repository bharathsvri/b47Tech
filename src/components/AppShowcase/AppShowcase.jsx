import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import AppCard from '../AppCard/AppCard';
import ScreenshotModal from '../Modal/ScreenshotModal';
import ClosedTestingModal from '../Modal/ClosedTestingModal';
import { applications } from '../../data/apps';
import './AppShowcase.css';

export default function AppShowcase() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [modalOpen, setModalOpen] = useState(false);
  const [modalScreenshots, setModalScreenshots] = useState([]);
  const [currentPhotoIdx, setCurrentPhotoIdx] = useState(0);

  // Closed Testing Modal State
  const [testerModalOpen, setTesterModalOpen] = useState(false);
  const [testingApp, setTestingApp] = useState(null);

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

  const handleOpenTesting = (app) => {
    if (app && app.closedTesting) {
      setTestingApp(app);
      setTesterModalOpen(true);
    }
  };

  const cricketApp = applications.find(a => a.id === 'cricket-score');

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

        {/* Closed Testing Recruitment Callout */}
        {cricketApp && (
          <div className="testing-recruitment-banner">
            <div className="banner-left">
              <div className="recruitment-badge">
                <span>🚀 Community Closed Test</span>
              </div>
              <h3 className="recruitment-title">
                Looking for Android App Testers: <strong>Cricket Score – Match Tracker</strong>
              </h3>
              <p className="recruitment-desc">
                Help test our ball-by-ball match scorer for Google Play's 14-day requirement (12 testers). <strong>🤝 We test your Android app in return!</strong>
              </p>
            </div>
            <div className="banner-right">
              <button 
                type="button" 
                className="btn btn-tester btn-sm recruitment-cta-btn"
                onClick={() => handleOpenTesting(cricketApp)}
              >
                <span>Join Closed Test (3 Steps)</span>
                <ArrowUpRight size={15} />
              </button>
            </div>
          </div>
        )}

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
              onOpenTesting={handleOpenTesting}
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

      {/* Closed Testing Guide Modal */}
      <ClosedTestingModal 
        isOpen={testerModalOpen} 
        onClose={() => setTesterModalOpen(false)} 
        app={testingApp} 
      />
    </section>
  );
}
