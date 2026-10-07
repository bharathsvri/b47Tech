import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { organization, navItems } from '../../data/apps';
import './Header.css';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
      <div className="container header-container">
        {/* Brand Logo & Name */}
        <a href="#home" className="header-brand" onClick={closeMenu}>
          <div className="brand-logo-wrapper">
            <img 
              src={organization.logo} 
              alt={`${organization.name} Logo`} 
              className="brand-logo-img" 
              width="36" 
              height="36" 
            />
          </div>
          <span className="brand-name">{organization.name}</span>
        </a>

        {/* Desktop Navigation */}
        <nav className="desktop-nav" aria-label="Main Navigation">
          <ul className="nav-list">
            {navItems.map((item) => (
              <li key={item.label} className="nav-item">
                <a href={item.href} className="nav-link">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Desktop Header CTA */}
        <div className="header-actions">
          {organization.links.playStoreDeveloper && (
            <a 
              href={organization.links.playStoreDeveloper} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn btn-outline btn-sm header-cta"
            >
              <span>Google Play</span>
              <ArrowUpRight size={14} />
            </a>
          )}

          {/* Mobile Menu Hamburger Toggle */}
          <button 
            type="button" 
            className="mobile-toggle" 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <div className={`mobile-drawer ${mobileMenuOpen ? 'open' : ''}`}>
        <nav className="mobile-nav" aria-label="Mobile Navigation">
          <ul className="mobile-nav-list">
            {navItems.map((item) => (
              <li key={item.label} className="mobile-nav-item">
                <a 
                  href={item.href} 
                  className="mobile-nav-link" 
                  onClick={closeMenu}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          {organization.links.playStoreDeveloper && (
            <div className="mobile-nav-actions">
              <a 
                href={organization.links.playStoreDeveloper} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn btn-primary btn-sm mobile-cta"
                onClick={closeMenu}
              >
                <span>View Google Play Profile</span>
                <ArrowUpRight size={14} />
              </a>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}
