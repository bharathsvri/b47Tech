import React, { useState } from 'react';
import { Mail, ArrowUpRight, Copy, Check, FlaskConical } from 'lucide-react';
import GooglePlayIcon from '../Common/GooglePlayIcon';
import LinkedinIcon from '../Common/LinkedinIcon';
import YoutubeIcon from '../Common/YoutubeIcon';
import { organization } from '../../data/apps';
import './Contact.css';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    if (organization.links.email) {
      navigator.clipboard.writeText(organization.links.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-tag">Direct Channels</span>
          <h2 className="section-title">Get in Touch with {organization.name}</h2>
          <p className="section-subtitle">
            Have questions about our applications, testing feedback, or technical collaboration? Reach out through our official channels below.
          </p>
        </div>

        {/* Contact Grid */}
        <div className="contact-grid">
          {/* Email Direct Card */}
          {organization.links.email && (
            <div className="contact-card primary-contact-card">
              <div className="contact-card-header">
                <div className="contact-icon-wrapper email-icon">
                  <Mail size={24} />
                </div>
                <div>
                  <span className="contact-type-label">Developer Inquiries</span>
                  <h3 className="contact-channel-title">Direct Email</h3>
                </div>
              </div>
              <p className="contact-channel-desc">
                For questions regarding app support, privacy policies, closed-testing access, or software development inquiries.
              </p>
              <div className="email-action-box">
                <code className="email-display">{organization.links.email}</code>
                <div className="email-btns-row">
                  <a 
                    href={`mailto:${organization.links.email}`} 
                    className="btn btn-primary btn-sm"
                  >
                    <span>Send Email</span>
                  </a>
                  <button 
                    type="button" 
                    className="btn btn-secondary btn-sm"
                    onClick={handleCopyEmail}
                    title="Copy email to clipboard"
                  >
                    {copied ? <Check size={15} color="#10b981" /> : <Copy size={15} />}
                    <span>{copied ? "Copied!" : "Copy"}</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Google Play Developer Card */}
          {organization.links.playStoreDeveloper && (
            <div className="contact-card">
              <div className="contact-card-header">
                <div className="contact-icon-wrapper">
                  <GooglePlayIcon size={24} />
                </div>
                <div>
                  <span className="contact-type-label">Android Ecosystem</span>
                  <h3 className="contact-channel-title">Google Play Developer</h3>
                </div>
              </div>
              <p className="contact-channel-desc">
                View all published Android releases, version history, and verified updates on Google Play.
              </p>
              <div className="contact-link-bottom">
                <a 
                  href={organization.links.playStoreDeveloper} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="btn btn-secondary btn-sm channel-btn"
                >
                  <span>View Play Store Profile</span>
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
          )}

          {/* Company LinkedIn Card */}
          {organization.links.companyLinkedin && (
            <div className="contact-card">
              <div className="contact-card-header">
                <div className="contact-icon-wrapper">
                  <LinkedinIcon size={24} />
                </div>
                <div>
                  <span className="contact-type-label">Studio &amp; Company</span>
                  <h3 className="contact-channel-title">B47 Tech LinkedIn</h3>
                </div>
              </div>
              <p className="contact-channel-desc">
                Follow official company announcements, software release milestones, and studio updates.
              </p>
              <div className="contact-link-bottom">
                <a 
                  href={organization.links.companyLinkedin} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="btn btn-secondary btn-sm channel-btn"
                >
                  <span>Follow on LinkedIn</span>
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
          )}

          {/* Developer LinkedIn Card */}
          {organization.links.developerLinkedin && (
            <div className="contact-card">
              <div className="contact-card-header">
                <div className="contact-icon-wrapper">
                  <LinkedinIcon size={24} />
                </div>
                <div>
                  <span className="contact-type-label">Founder &amp; Lead Engineer</span>
                  <h3 className="contact-channel-title">{organization.developerName}</h3>
                </div>
              </div>
              <p className="contact-channel-desc">
                Connect directly with the developer for Android software architecture, consulting, and collaboration.
              </p>
              <div className="contact-link-bottom">
                <a 
                  href={organization.links.developerLinkedin} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="btn btn-secondary btn-sm channel-btn"
                >
                  <span>Connect with Bharath</span>
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
          )}

          {/* YouTube Channel Card */}
          {organization.links.youtube && (
            <div className="contact-card">
              <div className="contact-card-header">
                <div className="contact-icon-wrapper" style={{ color: '#ff0000' }}>
                  <YoutubeIcon size={24} />
                </div>
                <div>
                  <span className="contact-type-label">App Walkthroughs &amp; Demos</span>
                  <h3 className="contact-channel-title">YouTube Channel</h3>
                </div>
              </div>
              <p className="contact-channel-desc">
                Watch application feature demonstrations, UI walkthroughs, and Android development highlights.
              </p>
              <div className="contact-link-bottom">
                <a 
                  href={organization.links.youtube} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="btn btn-secondary btn-sm channel-btn"
                >
                  <span>Watch on YouTube</span>
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
          )}

          {/* Closed Testing & App Exchange Card */}
          <div className="contact-card" style={{ borderColor: 'rgba(139, 92, 246, 0.4)' }}>
            <div className="contact-card-header">
              <div className="contact-icon-wrapper" style={{ color: '#8b5cf6', backgroundColor: 'rgba(139, 92, 246, 0.12)' }}>
                <FlaskConical size={24} />
              </div>
              <div>
                <span className="contact-type-label" style={{ color: '#a5b4fc' }}>14-Day Closed Testing</span>
                <h3 className="contact-channel-title">Beta Testers Exchange</h3>
              </div>
            </div>
            <p className="contact-channel-desc">
              Help test <strong>Cricket Score – Match Tracker</strong> on Google Play! 🤝 We provide mutual 14-day testing for your Android apps.
            </p>
            <div className="contact-link-bottom" style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <a 
                href="https://groups.google.com/g/b47cricketscore" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn btn-secondary btn-sm channel-btn"
              >
                <span>1️⃣ Google Group</span>
                <ArrowUpRight size={15} />
              </a>
              <a 
                href="https://play.google.com/apps/testing/com.b47tech.cricketscore" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn btn-primary btn-sm channel-btn"
              >
                <span>2️⃣ Opt-In</span>
                <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
