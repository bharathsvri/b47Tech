import React from 'react';
import { Code2, Server, Database, Cloud, Smartphone, GitBranch, Layers, Cpu } from 'lucide-react';
import { technologies } from '../../data/apps';
import './TechStack.css';

export default function TechStack() {
  const getTechIcon = (name) => {
    switch (name.toLowerCase()) {
      case 'java':
      case 'spring boot':
        return <Server size={22} className="tech-card-icon" />;
      case 'react':
        return <Code2 size={22} className="tech-card-icon" />;
      case 'postgresql':
      case 'room sqlite':
        return <Database size={22} className="tech-card-icon" />;
      case 'aws':
        return <Cloud size={22} className="tech-card-icon" />;
      case 'docker':
      case 'git & github':
      case 'git & version control':
      case 'git':
        return <GitBranch size={22} className="tech-card-icon" />;
      case 'kotlin':
      case 'jetpack compose':
        return <Smartphone size={22} className="tech-card-icon" />;
      default:
        return <Layers size={22} className="tech-card-icon" />;
    }
  };

  return (
    <section id="tech" className="section section-alt tech-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-tag">Engineering Stack</span>
          <h2 className="section-title">Technologies & Core Tooling</h2>
          <p className="section-subtitle">
            A purposeful, robust technical stack powering our offline-first mobile apps, backend services, and web frontends.
          </p>
        </div>

        {/* Tech Cards Grid */}
        <div className="tech-grid">
          {technologies.map((tech) => (
            <div key={tech.name} className={`tech-card ${tech.bannerOfficial ? 'banner-highlight' : ''}`}>
              <div className="tech-card-top">
                <div className="tech-icon-box">
                  {getTechIcon(tech.name)}
                </div>
                <div className="tech-badge-group">
                  <span className="tech-category-pill">{tech.category}</span>
                  {tech.bannerOfficial && (
                    <span className="banner-official-tag" title="Featured in B47 brand header">
                      Core Stack
                    </span>
                  )}
                </div>
              </div>
              <h3 className="tech-name">{tech.name}</h3>
              <p className="tech-role">{tech.role}</p>
            </div>
          ))}
        </div>

        {/* Tech Stack Banner Reference */}
        <div className="tech-banner-footnote">
          <p>
            Stack aligned directly with official <strong>B47 Developer Branding</strong> &amp; production Android application codebases.
          </p>
        </div>
      </div>
    </section>
  );
}
