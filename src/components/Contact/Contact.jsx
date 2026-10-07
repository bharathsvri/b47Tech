import React, { useState } from 'react';
import { Mail, Globe, ArrowUpRight, Copy, Check } from 'lucide-react';
import GooglePlayIcon from '../Common/GooglePlayIcon';
import GithubIcon from '../Common/GithubIcon';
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
            Have questions about our applications, testing feedback, or technical collaboration? Reach out through verified channels below.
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

          {/* GitHub Channel Card */}
          {organization.links.github && (
            <div className="contact-card">
              <div className="contact-card-header">
                <div className="contact-icon-wrapper">
                  <GithubIcon size={24} />
                </div>
                <div>
                  <span className="contact-type-label">Open Source & Notes</span>
                  <h3 className="contact-channel-title">GitHub Profile</h3>
                </div>
              </div>
              <p className="contact-channel-desc">
                Inspect technical documentation, codebase repositories, and developer contributions.
              </p>
              <div className="contact-link-bottom">
                <a 
                  href={organization.links.github} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="btn btn-secondary btn-sm channel-btn"
                >
                  <span>github.com/bharathsvri</span>
                  <ArrowUpRight size={15} />
                </a>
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
                  <span>View Play Console Store Page</span>
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
