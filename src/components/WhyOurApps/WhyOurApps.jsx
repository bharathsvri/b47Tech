import React from 'react';
import { philosophy } from '../../data/apps';
import './WhyOurApps.css';

export default function WhyOurApps() {
  return (
    <section className="section why-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-tag">Product Principles</span>
          <h2 className="section-title">Why We Build Differently</h2>
          <p className="section-subtitle">
            A software philosophy grounded in offline user autonomy, intentional interface design, and reliable native execution.
          </p>
        </div>

        {/* Philosophy Cards Grid */}
        <div className="philosophy-grid">
          {philosophy.map((item) => (
            <div key={item.number} className="philosophy-card">
              <span className="philosophy-num">{item.number}</span>
              <h3 className="philosophy-title">{item.title}</h3>
              <p className="philosophy-desc">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
