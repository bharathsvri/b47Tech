import React from 'react';
import { ExternalLink, Smartphone, Monitor, Eye, Check, FlaskConical } from 'lucide-react';
import GooglePlayIcon from '../Common/GooglePlayIcon';
import MicrosoftStoreIcon from '../Common/MicrosoftStoreIcon';
import GithubIcon from '../Common/GithubIcon';
import './AppCard.css';

export default function AppCard({ app, onOpenScreenshots, onOpenTesting }) {
  const statusClass = app.status.toLowerCase().replace(/\s+/g, '-');

  return (
    <article className="app-card">
      {/* Card Header */}
      <div className="card-top-meta">
        <span className="category-badge">{app.category}</span>
        <span className={`status-badge ${statusClass}`}>
          <span className="status-dot"></span>
          {app.status}
        </span>
      </div>

      {/* Main Info */}
      <div className="card-identity">
        <div className="app-icon-frame">
          <img 
            src={app.icon} 
            alt={`${app.name} icon`} 
            className="app-card-icon" 
            width="64"
            height="64"
            loading="lazy"
          />
        </div>
        <div className="app-title-area">
          <h3 className="app-card-name">{app.name}</h3>
          <span className="app-platform-pill">
            {app.platform === 'Windows' ? <Monitor size={13} /> : <Smartphone size={13} />}
            <span>{app.platform}</span>
          </span>
        </div>
      </div>

      {/* Tagline & Description */}
      <p className="app-card-tagline">{app.tagline}</p>
      <p className="app-card-desc">{app.description}</p>

      {/* Key Feature Bullets */}
      <div className="card-features">
        <span className="features-header">Key Highlights:</span>
        <ul className="features-list">
          {app.features.slice(0, 3).map((feat, idx) => (
            <li key={idx} className="feature-list-item">
              <Check size={14} className="feature-check" />
              <span>
                <strong>{typeof feat === 'string' ? feat : feat.title}:</strong>{' '}
                {typeof feat === 'object' ? feat.description : ''}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Card Architecture Tags */}
      {app.architecture && (
        <div className="card-tech-tags">
          {app.architecture.slice(0, 3).map((tech) => (
            <span key={tech} className="tech-chip">
              {tech}
            </span>
          ))}
        </div>
      )}

      {/* Card Footer Actions */}
      <div className="card-footer">
        <div className="footer-main-actions">
          {app.closedTesting?.isActive ? (
            <button 
              type="button" 
              className="btn btn-tester btn-sm card-tester-btn"
              onClick={() => onOpenTesting && onOpenTesting(app)}
              title="Join 14-day closed test on Google Play"
            >
              <FlaskConical size={15} />
              <span>Join Closed Test (3 Steps)</span>
            </button>
          ) : app.playStoreUrl ? (
            <a 
              href={app.playStoreUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn btn-playstore btn-sm card-play-btn"
            >
              <GooglePlayIcon size={16} />
              <span>Google Play</span>
            </a>
          ) : app.microsoftStoreUrl ? (
            <a 
              href={app.microsoftStoreUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn btn-microsoft btn-sm card-play-btn"
            >
              <MicrosoftStoreIcon size={16} />
              <span>Microsoft Store</span>
            </a>
          ) : (
            <span className="btn btn-outline btn-sm card-disabled-btn" title="URL configuration pending">
              <span>Link Pending</span>
            </span>
          )}

          {app.screenshots && app.screenshots.length > 0 && (
            <button 
              type="button" 
              className="btn btn-secondary btn-sm"
              onClick={() => onOpenScreenshots(app)}
              title="Inspect application screenshots"
            >
              <Eye size={15} />
              <span>Screenshots ({app.screenshots.length})</span>
            </button>
          )}
        </div>

        {app.githubUrl && (
          <a 
            href={app.githubUrl} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="btn-icon card-gh-btn"
            title="View developer repository"
            aria-label={`${app.name} GitHub Repository`}
          >
            <GithubIcon size={17} />
          </a>
        )}
      </div>

      {/* Configured Package identifier */}
      {app.packageName && (
        <div className="card-package-bar">
          <span className="pkg-lbl">ID:</span>
          <code>{app.packageName}</code>
        </div>
      )}
    </article>
  );
}
