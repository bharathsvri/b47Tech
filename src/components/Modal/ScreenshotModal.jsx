import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import './ScreenshotModal.css';

export default function ScreenshotModal({ 
  isOpen, 
  onClose, 
  screenshots = [], 
  currentIndex = 0, 
  onNavigate 
}) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && onNavigate && currentIndex > 0) {
        onNavigate(currentIndex - 1);
      }
      if (e.key === 'ArrowRight' && onNavigate && currentIndex < screenshots.length - 1) {
        onNavigate(currentIndex + 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'auto';
    };
  }, [isOpen, currentIndex, screenshots.length, onClose, onNavigate]);

  if (!isOpen || !screenshots.length) return null;

  const currentItem = screenshots[currentIndex];

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Screenshot preview">
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        {/* Modal Top Bar */}
        <div className="modal-header">
          <div className="modal-title-group">
            <span className="modal-counter">
              {currentIndex + 1} / {screenshots.length}
            </span>
            <span className="modal-title">{currentItem.title || currentItem.alt}</span>
          </div>
          <button 
            type="button" 
            className="modal-close-btn" 
            onClick={onClose}
            aria-label="Close screenshot modal"
          >
            <X size={20} />
          </button>
        </div>

        {/* Modal Main View */}
        <div className="modal-body">
          {currentIndex > 0 && (
            <button 
              type="button" 
              className="modal-nav-btn prev" 
              onClick={() => onNavigate(currentIndex - 1)}
              aria-label="Previous screenshot"
            >
              <ChevronLeft size={24} />
            </button>
          )}

          <div className="modal-image-wrapper">
            <img 
              src={currentItem.src} 
              alt={currentItem.alt || "Application screenshot"} 
              className="modal-img" 
            />
          </div>

          {currentIndex < screenshots.length - 1 && (
            <button 
              type="button" 
              className="modal-nav-btn next" 
              onClick={() => onNavigate(currentIndex + 1)}
              aria-label="Next screenshot"
            >
              <ChevronRight size={24} />
            </button>
          )}
        </div>

        {/* Caption */}
        {currentItem.caption && (
          <div className="modal-caption">
            <p>{currentItem.caption}</p>
          </div>
        )}
      </div>
    </div>
  );
}
