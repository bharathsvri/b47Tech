import React from 'react';
import { ShieldCheck, Smartphone, Terminal, Layers, ArrowUpRight } from 'lucide-react';
import { organization } from '../../data/apps';
import './About.css';

export default function About() {
  return (
    <section id="about" className="section section-alt about-section">
      <div className="container">
        <div className="about-grid">
          {/* Left Column: Visual Brand Emblem */}
          <div className="about-visual-col">
            <div className="about-card-emblem">
              <div className="emblem-inner">
                <img 
                  src={organization.logo} 
                  alt={`${organization.name} Developer Emblem`} 
                  className="about-logo-image" 
                />
              </div>
              <div className="emblem-caption">
                <span className="emblem-brand-tag">B47 TECH STUDIO</span>
                <span className="emblem-subtag">Founded by {organization.developerName}</span>
              </div>
            </div>

            {/* Quick Core Principles */}
            <div className="about-quick-specs">
              <div className="spec-card">
                <ShieldCheck size={20} className="spec-icon" />
                <div>
                  <h4 className="spec-title">Privacy by Architecture</h4>
                  <p className="spec-text">Offline-first local storage with zero cloud dependencies.</p>
                </div>
              </div>

              <div className="spec-card">
                <Smartphone size={20} className="spec-icon" />
                <div>
                  <h4 className="spec-title">Native Android Precision</h4>
                  <p className="spec-text">Kotlin & Jetpack Compose following Google Material Design 3.</p>
                </div>
              </div>

              <div className="spec-card">
                <Terminal size={20} className="spec-icon" />
                <div>
                  <h4 className="spec-title">Modern Full-Stack Capabilities</h4>
                  <p className="spec-text">Java, Spring Boot, React, and containerized backend architectures.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Detailed Narrative */}
          <div className="about-narrative-col">
            <span className="section-tag">Organization & Philosophy</span>
            <h2 className="about-main-heading">
              Engineering Focused Digital Experiences with Purpose
            </h2>

            <div className="about-prose">
              <p>
                <strong>{organization.name}</strong> is an independent software studio founded and led by Android Engineer <strong>{organization.developerName}</strong>, committed to designing, building, and publishing practical, reliable mobile applications and digital technologies.
              </p>
              
              <p>
                Our core work focuses on native Android applications that respect user autonomy. Rather than building intrusive platforms with heavy telemetry, account sign-up walls, and continuous server sync, we prioritize <strong>100% offline-first architectures</strong> where personal and operational data remains safely on the user’s device.
              </p>

              <p>
                From private personal finance tracking in <em>Money Manager Expense &amp; Budget</em> and smart transit arrival alerts in <em>Distance Alarm</em> to responsive sports scoring in <em>Cricket Score – Match Tracker</em>, accessible reflex gaming in <em>Color Tap Challenge</em>, and professional desktop recording in <em>B47 Screen Recorder</em> on the Microsoft Store, our products are built with modern software engineering standards.
              </p>

              <p>
                Beyond mobile software, our broader engineering foundations span Windows desktop applications, Java, Spring Boot microservices, React web frontends, and containerized DevOps workflows—delivering clean, maintainable code across the stack.
              </p>
            </div>

            {/* Verification / Actions */}
            <div className="about-footer-actions">
              <a href="#apps" className="btn btn-primary">
                <span>View Android Lineup</span>
              </a>
              {organization.links.companyLinkedin && (
                <a 
                  href={organization.links.companyLinkedin} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="btn btn-secondary"
                >
                  <span>Company LinkedIn</span>
                  <ArrowUpRight size={16} />
                </a>
              )}
              {organization.links.developerLinkedin && (
                <a 
                  href={organization.links.developerLinkedin} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="btn btn-outline"
                >
                  <span>Connect with {organization.developerName}</span>
                  <ArrowUpRight size={16} />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
