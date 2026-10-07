import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Shield, Eye, Smartphone, Layers } from 'lucide-react';
import GooglePlayIcon from '../Common/GooglePlayIcon';
import GithubIcon from '../Common/GithubIcon';
import ScreenshotModal from '../Modal/ScreenshotModal';
import { applications } from '../../data/apps';
import './FeaturedApp.css';

export default function FeaturedApp() {
  const featured = applications.find(app => app.featured) || applications[0];
  const [modalOpen, setModalOpen] = useState(false);
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);

  const openScreenshot = (index) => {
    setActivePhotoIndex(index);
    setModalOpen(true);
  };

  return (
    <section id="featured" className="section section-alt featured-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-tag accent">Featured Product Showcase</span>
          <h2 className="section-title">Flagship Android Application</h2>
          <p className="section-subtitle">
            Engineered with modern Android technologies to solve everyday financial management with uncompromising offline privacy.
          </p>
        </div>

        {/* Featured Showcase Card */}
        <div className="featured-card">
          <div className="featured-grid">
            {/* Left Column: App Information & CTA */}
            <div className="featured-info-col">
              <div className="featured-badge-row">
                <span className="category-badge">{featured.category}</span>
                <span className={`status-badge ${featured.status.toLowerCase().replace(/\s+/g, '-')}`}>
                  <span className="status-dot"></span>
                  {featured.status} on Play Store
                </span>
              </div>

              {/* App Icon & Title */}
              <div className="featured-title-group">
                <div className="featured-icon-wrapper">
                  <img 
                    src={featured.icon} 
                    alt={`${featured.name} Icon`} 
                    className="featured-app-icon"
                    width="76"
                    height="76" 
                  />
                </div>
                <div>
                  <h3 className="featured-app-name">{featured.name}</h3>
                  <p className="featured-tagline">{featured.tagline}</p>
                </div>
              </div>

              {/* App Description */}
              <p className="featured-description">
                {featured.description}
              </p>

              {/* Architecture Badges */}
              <div className="featured-arch-wrapper">
                <span className="arch-label">Architecture Highlights:</span>
                <div className="featured-arch-pills">
                  {featured.architecture.map((arch) => (
                    <span key={arch} className="arch-pill">
                      {arch}
                    </span>
                  ))}
                </div>
              </div>

              {/* Core Features List */}
              <div className="featured-features-list">
                {featured.features.slice(0, 4).map((f) => (
                  <div key={f.title} className="featured-feature-item">
                    <CheckCircle2 size={18} className="feature-check-icon" />
                    <div>
                      <strong className="feature-item-title">{f.title}: </strong>
                      <span className="feature-item-desc">{f.description}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* CTA Action Buttons */}
              <div className="featured-actions">
                {featured.playStoreUrl && (
                  <a 
                    href={featured.playStoreUrl} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="btn btn-playstore"
                  >
                    <GooglePlayIcon size={20} />
                    <span>Get on Google Play</span>
                  </a>
                )}

                {featured.githubUrl && (
                  <a 
                    href={featured.githubUrl} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="btn btn-secondary"
                  >
                    <GithubIcon size={18} />
                    <span>Source Repository</span>
                  </a>
                )}
              </div>

              <div className="package-info-row">
                <span className="package-label">Package Name:</span>
                <code className="package-code">{featured.packageName}</code>
              </div>
            </div>

            {/* Right Column: Interactive Screenshots Preview Gallery */}
            <div className="featured-gallery-col">
              <div className="gallery-header-row">
                <span className="gallery-title">Verified App Screenshots</span>
                <span className="gallery-hint">Click any preview to inspect full size</span>
              </div>

              <div className="featured-screenshots-grid">
                {featured.screenshots.map((shot, idx) => (
                  <button
                    key={shot.id}
                    type="button"
                    className="screenshot-thumb-btn"
                    onClick={() => openScreenshot(idx)}
                    aria-label={`View screenshot ${idx + 1}: ${shot.title}`}
                  >
                    <img 
                      src={shot.src} 
                      alt={shot.alt} 
                      className="screenshot-thumb-img" 
                      loading="lazy"
                    />
                    <div className="screenshot-overlay">
                      <Eye size={20} className="overlay-icon" />
                      <span className="overlay-text">{shot.title}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      <ScreenshotModal 
        isOpen={modalOpen} 
        onClose={() => setModalOpen(false)} 
        screenshots={featured.screenshots}
        currentIndex={activePhotoIndex}
        onNavigate={setActivePhotoIndex}
      />
    </section>
  );
}
