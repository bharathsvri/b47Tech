import React from 'react';
import { ArrowDown, Smartphone, Shield, Zap, Sparkles } from 'lucide-react';
import { organization } from '../../data/apps';
import './Hero.css';

export default function Hero() {
  return (
    <section id="home" className="hero-section">
      <div className="container">
        <div className="hero-content">
          {/* Eyebrow Pill */}
          <div className="hero-eyebrow">
            <span className="eyebrow-dot"></span>
            <span className="eyebrow-text">B47 TECH · MOBILE & SOFTWARE STUDIO</span>
          </div>

          {/* Main Title */}
          <h1 className="hero-title">
            Building Simple, <span className="hero-title-highlight">Useful</span> Digital Experiences
          </h1>

          {/* Supporting Text */}
          <p className="hero-subtitle">
            {organization.subtagline}
          </p>

          {/* Call to Action Buttons */}
          <div className="hero-actions">
            <a href="#apps" className="btn btn-primary hero-btn">
              <span>Explore Our Apps</span>
              <ArrowDown size={18} />
            </a>
            <a href="#about" className="btn btn-secondary hero-btn">
              <span>About Us</span>
            </a>
          </div>

          {/* Core Highlights Pills */}
          <div className="hero-highlights">
            <div className="highlight-item">
              <Shield size={16} className="highlight-icon" />
              <span>100% Offline-First Architecture</span>
            </div>
            <div className="highlight-divider"></div>
            <div className="highlight-item">
              <Smartphone size={16} className="highlight-icon" />
              <span>Modern Native Android</span>
            </div>
            <div className="highlight-divider"></div>
            <div className="highlight-item">
              <Zap size={16} className="highlight-icon" />
              <span>Zero Bloatware or Paywalls</span>
            </div>
          </div>
        </div>

        {/* Official Brand Banner Showcase Card */}
        <div className="hero-banner-container">
          <div className="hero-banner-frame">
            <div className="banner-top-bar">
              <div className="banner-dots">
                <span className="dot dot-red"></span>
                <span className="dot dot-yellow"></span>
                <span className="dot dot-green"></span>
              </div>
              <span className="banner-bar-title">b47tech.netlify.app — brand identity</span>
            </div>
            <div className="hero-banner-image-wrapper">
              <img 
                src={organization.banner} 
                alt="B47 Tech Brand Banner - Building Innovative Digital Solutions" 
                className="hero-banner-img"
                loading="eager"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
