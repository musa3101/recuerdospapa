import React from 'react';
import { ASSETS, resolveAssetUrl } from '../config/assets';
import { useLanguage } from '../i18n/LanguageContext';
import './ClosingSection.css';

export const ClosingSection: React.FC = () => {
  const { t } = useLanguage();
  const closingImageUrl = resolveAssetUrl(ASSETS.closing.image);

  return (
    <footer className="closing-section" role="contentinfo">
      <div className="closing-photo-stage">
        <img
          src={closingImageUrl}
          alt={ASSETS.closing.alt}
          className="closing-photo-img"
          loading="lazy"
          decoding="async"
        />
        <div className="closing-overlay" aria-hidden="true" />
      </div>

      <div className="closing-content">
        <h2 className="closing-title">{t.closing.title}</h2>

        <p className="closing-final-words">{t.closing.finalWords}</p>

        <div className="closing-footer-meta">
          <span className="closing-subtle-family">{t.closing.family}</span>
          <span className="closing-made-by">{t.closing.madeBy}</span>
        </div>
      </div>
    </footer>
  );
};
