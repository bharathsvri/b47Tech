import React, { useEffect, useState } from 'react';
import { X, ExternalLink, CheckCircle2, Users, Smartphone, ShieldCheck, Copy, Check, FlaskConical, ArrowUpRight } from 'lucide-react';
import './ClosedTestingModal.css';

export default function ClosedTestingModal({ isOpen, onClose, app }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'auto';
    };
  }, [isOpen, onClose]);

  if (!isOpen || !app) return null;

  const testing = app.closedTesting || {};

  const handleCopyInstructions = () => {
    const text = `🚀 Join Closed Testing for ${app.name}!
1️⃣ Join Google Group: ${testing.googleGroupUrl || 'https://groups.google.com/g/b47cricketscore'}
2️⃣ Web Opt-In: ${testing.optInUrl || 'https://play.google.com/apps/testing/com.b47tech.cricketscore'}
3️⃣ Play Store: ${testing.playStoreUrl || 'https://play.google.com/store/apps/details?id=com.b47tech.cricketscore'}

🤝 Mutual Testing: Share your app testing link with me (bharathsvri@gmail.com) and I will test your app in return!`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="tester-modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Closed testing guide">
      <div className="tester-modal-container" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="tester-modal-header">
          <div className="tester-header-brand">
            <div className="tester-logo-wrap">
              <img src={app.icon} alt={app.name} className="tester-app-icon" />
            </div>
            <div>
              <div className="tester-badge-row">
                <span className="status-badge closed-testing">
                  <span className="status-dot"></span>
                  Google Play Closed Testing
                </span>
                <span className="tester-days-pill">12 Testers · 14 Days</span>
              </div>
              <h2 className="tester-modal-title">{app.name}</h2>
            </div>
          </div>
          <button 
            type="button" 
            className="tester-close-btn" 
            onClick={onClose}
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="tester-modal-body">
          {/* Mutual Testing Offer Banner */}
          <div className="mutual-offer-card">
            <div className="mutual-offer-icon">🤝</div>
            <div className="mutual-offer-text">
              <h4>I'll Test Your App in Return!</h4>
              <p>
                Are you an Android developer needing 14-day testers? Join my test, send your opt-in link to{' '}
                <a href="mailto:bharathsvri@gmail.com" className="mutual-email-link">bharathsvri@gmail.com</a>, 
                and I'll happily install and test your application every day!
              </p>
            </div>
          </div>

          {/* 3 Steps Guide */}
          <div className="tester-steps-section">
            <h3 className="section-subtitle-sm">How to Join (3 Simple Steps):</h3>
            
            <div className="tester-step-card">
              <div className="step-number">1</div>
              <div className="step-info">
                <h4>Join the Google Group</h4>
                <p>Google Play requires membership in our tester group to grant download permissions for closed testing.</p>
                <a 
                  href={testing.googleGroupUrl || 'https://groups.google.com/g/b47cricketscore'} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="btn btn-secondary btn-sm step-action-btn"
                >
                  <Users size={16} />
                  <span>1️⃣ Join Google Group</span>
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </div>

            <div className="tester-step-card">
              <div className="step-number">2</div>
              <div className="step-info">
                <h4>Accept Web Opt-In Invitation</h4>
                <p>Click "Become a Tester" on the Google Play testing portal using the same Google account as the group.</p>
                <a 
                  href={testing.optInUrl || 'https://play.google.com/apps/testing/com.b47tech.cricketscore'} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="btn btn-secondary btn-sm step-action-btn"
                >
                  <FlaskConical size={16} />
                  <span>2️⃣ Accept Opt-In on Google Play</span>
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </div>

            <div className="tester-step-card">
              <div className="step-number">3</div>
              <div className="step-info">
                <h4>Download &amp; Install on Google Play</h4>
                <p>Install the app from Google Play Store on your physical Android phone and keep it installed for 14 days.</p>
                <a 
                  href={testing.playStoreUrl || 'https://play.google.com/store/apps/details?id=com.b47tech.cricketscore'} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="btn btn-playstore btn-sm step-action-btn"
                >
                  <Smartphone size={16} />
                  <span>3️⃣ Download on Google Play</span>
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
          </div>

          {/* What to Test Checklist */}
          <div className="what-to-test-box">
            <h4 className="what-to-test-title">
              <CheckCircle2 size={18} className="check-title-icon" />
              <span>What to Test in Cricket Score:</span>
            </h4>
            <ul className="what-to-test-list">
              <li>Explore live cricket match scoring, overs, and ball-by-ball updates</li>
              <li>Track match scores, wickets, overs, and run rate calculations</li>
              <li>Test flexible match setup (overs count, ball types, tournament rules)</li>
              <li>Verify audio chimes, tactile vibration feedback, and instant undo stack</li>
              <li>Share your feedback and report any bugs you encounter</li>
            </ul>
          </div>

          {/* 14-Day Notice */}
          <div className="streak-notice-box">
            <span className="notice-icon">🙏</span>
            <p>
              <strong>Important Requirement:</strong> Please remain opted in and keep the app installed for the full <strong>14 consecutive days</strong> so our testing streak is verified by Google Play.
            </p>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="tester-modal-footer">
          <button 
            type="button" 
            className="btn btn-secondary btn-sm"
            onClick={handleCopyInstructions}
          >
            {copied ? <Check size={16} color="#10b981" /> : <Copy size={16} />}
            <span>{copied ? "Copied Steps to Clipboard!" : "Copy 3-Step Guide"}</span>
          </button>
          <a 
            href={testing.googleGroupUrl || 'https://groups.google.com/g/b47cricketscore'} 
            target="_blank" 
            rel="noopener noreferrer"
            className="btn btn-primary btn-sm"
          >
            <span>Start Step 1 (Google Group)</span>
            <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
    </div>
  );
}
