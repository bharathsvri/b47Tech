import React from 'react';
import { Mail, ArrowUp } from 'lucide-react';
import GooglePlayIcon from '../Common/GooglePlayIcon';
import LinkedinIcon from '../Common/LinkedinIcon';
import YoutubeIcon from '../Common/YoutubeIcon';
import { organization, navItems, applications } from '../../data/apps';
import './Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top-grid">
          {/* Brand Info Column */}
          <div className="footer-brand-col">
            <div className="footer-brand-title">
              <div className="footer-logo-box">
                <img 
                  src={organization.logo} 
                  alt={`${organization.name} Logo`} 
                  className="footer-logo-img" 
                  width="36" 
                  height="36" 
                />
              </div>
              <span className="footer-brand-name">{organization.name}</span>
            </div>
            <p className="footer-desc">
              {organization.tagline}. High-performance, offline-first Android applications engineered with modern technologies and privacy-conscious design.
            </p>
            <div className="footer-social-row">
              {organization.links.email && (
                <a 
                  href={`mailto:${organization.links.email}`} 
                  className="footer-icon-link"
                  aria-label="Contact Email"
                >
                  <Mail size={18} />
                </a>
              )}
              {organization.links.playStoreDeveloper && (
                <a 
                  href={organization.links.playStoreDeveloper} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="footer-icon-link"
                  aria-label="Google Play Store Developer Account"
                >
                  <GooglePlayIcon size={18} />
                </a>
              )}
              {organization.links.youtube && (
                <a 
                  href={organization.links.youtube} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="footer-icon-link"
                  aria-label="B47 Tech YouTube Channel"
                >
                  <YoutubeIcon size={18} />
                </a>
              )}
              {organization.links.companyLinkedin && (
                <a 
                  href={organization.links.companyLinkedin} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="footer-icon-link"
                  aria-label="B47 Tech LinkedIn Company Page"
                >
                  <LinkedinIcon size={18} />
                </a>
              )}
              {organization.links.developerLinkedin && (
                <a 
                  href={organization.links.developerLinkedin} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="footer-icon-link"
                  aria-label={`Connect with ${organization.developerName} on LinkedIn`}
                >
                  <LinkedinIcon size={18} />
                </a>
              )}
            </div>
          </div>

          {/* Navigation Links Column */}
          <div className="footer-links-col">
            <h4 className="footer-col-title">Navigation</h4>
            <ul className="footer-links-list">
              {navItems.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="footer-nav-link">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Applications Column */}
          <div className="footer-links-col">
            <h4 className="footer-col-title">Applications</h4>
            <ul className="footer-links-list">
              {applications.map((app) => (
                <li key={app.id}>
                  {app.playStoreUrl ? (
                    <a 
                      href={app.playStoreUrl} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="footer-nav-link"
                    >
                      {app.name}
                    </a>
                  ) : app.microsoftStoreUrl ? (
                    <a 
                      href={app.microsoftStoreUrl} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="footer-nav-link"
                    >
                      {app.name}
                    </a>
                  ) : (
                    <span className="footer-nav-link-disabled">
                      {app.name}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Technical Architecture Footnote Column */}
          <div className="footer-links-col">
            <h4 className="footer-col-title">Engineering</h4>
            <ul className="footer-links-list">
              <li><span className="footer-static-item">Kotlin &amp; Jetpack Compose</span></li>
              <li><span className="footer-static-item">Room SQLite Offline Architecture</span></li>
              <li><span className="footer-static-item">Google Material Design 3</span></li>
              <li><span className="footer-static-item">Java &amp; Spring Boot Microservices</span></li>
              <li><span className="footer-static-item">React Web Applications</span></li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom Bar */}
        <div className="footer-bottom-bar">
          <div className="copyright-group">
            <p className="copyright-text">
              &copy; {currentYear} <strong>{organization.name}</strong> · Founded by <strong>{organization.developerName}</strong>. All rights reserved.
            </p>
            <span className="footer-tagline-sub">
              {organization.bannerCaption}
            </span>
          </div>

          <button 
            type="button" 
            className="back-to-top-btn" 
            onClick={scrollToTop}
            aria-label="Back to top of page"
          >
            <span>Back to top</span>
            <ArrowUp size={15} />
          </button>
        </div>
      </div>
    </footer>
  );
}
