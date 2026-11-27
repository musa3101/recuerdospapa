import React, { useState } from 'react';
import { Mail, ChevronUp, Feather } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import './LetterSection.css';

export const LetterSection: React.FC = () => {
  const { t, language } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);

  // Clean, non-repetitive signature breakdown for the 4 children
  const signatureMain =
    language === 'bn'
      ? 'তোমাদের চার সন্তান:'
      : language === 'en'
      ? 'Your 4 children:'
      : 'Tus 4 hijos:';

  const signatureSub =
    language === 'bn'
      ? 'তোমাদের তিন কন্যা ও একমাত্র পুত্র মুসা'
      : language === 'en'
      ? 'Your three daughters and your son Musa'
      : 'Tus tres hijas y tu hijo Musa';

  return (
    <section id="carta" className="section-wrapper letter-section" aria-labelledby="letter-title">
      <div className="section-header">
        <span className="section-tag">
          <Mail size={13} />
          <span>{t.letter.tag}</span>
        </span>
        <h2 id="letter-title" className="section-title">
          {t.letter.title}
        </h2>
        <p className="section-subtitle">
          {t.letter.subtitle}
        </p>
      </div>

      <div className="letter-interactive-container">
        {/* State 1: Realistic Vintage Envelope with Authentic Wax Seal Stamp */}
        {!isOpen ? (
          <div
            className="envelope-sealed-card"
            onClick={() => setIsOpen(true)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setIsOpen(true)}
            aria-label={t.letter.openPrompt}
          >
            {/* Envelope Paper Seams & Flaps */}
            <div className="envelope-top-flap" />
            <div className="envelope-left-flap" />
            <div className="envelope-right-flap" />
            <div className="envelope-bottom-flap" />

            {/* Realistic Red Wax Seal Stamp Centered */}
            <div className="envelope-center-seal">
              <div className="wax-seal-img-wrapper">
                <img
                  src="/assets/images/red_wax_seal.jpg"
                  alt="Sello de cera rojo"
                  className="wax-seal-real-img"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>

            {/* Envelope Text & Hint (Clean, NO AI sparkles) */}
            <div className="envelope-front-body">
              <span className="envelope-for-text">{t.letter.forDad}</span>
              <div className="envelope-open-hint">
                <Mail size={13} />
                <span>{t.letter.openPrompt}</span>
              </div>
            </div>
          </div>
        ) : (
          /* State 2: Unfolded Parchment Letter (Full Responsive HTML, Sharp & Legible) */
          <div className="letter-paper animate-letter-unfold">
            {/* Wax Seal Stamp on Top of the Unfolded Letter */}
            <div className="letter-seal-header" aria-hidden="true">
              <img
                src="/assets/images/red_wax_seal.jpg"
                alt="Sello"
                className="letter-seal-mini-img"
                loading="lazy"
                decoding="async"
              />
            </div>

            <div className="letter-inner-content">
              <p className="letter-salutation">{t.letter.salutation}</p>

              <div className="letter-body">
                {t.letter.paragraphs.map((paragraph, idx) => (
                  <p key={idx} className="letter-paragraph">
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="letter-footer">
                <div className="letter-closing-line">{t.letter.closing}</div>
                <div className="letter-signature-block">
                  <span className="letter-signature-main">{signatureMain}</span>
                  <span className="letter-signature-sub">{signatureSub}</span>
                  {t.letter.dateOrPlace && (
                    <span className="letter-date-place">{t.letter.dateOrPlace}</span>
                  )}
                </div>
                <div className="letter-feather-icon" aria-hidden="true">
                  <Feather size={22} />
                </div>
              </div>

              {/* Close / Fold Back Button */}
              <div className="letter-fold-action">
                <button
                  type="button"
                  className="letter-fold-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsOpen(false);
                  }}
                  aria-label={t.letter.closePrompt}
                >
                  <ChevronUp size={15} />
                  <span>{t.letter.closePrompt}</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="section-divider" style={{ marginTop: 'var(--space-xl)' }} />
    </section>
  );
};

export default LetterSection;
