import React, { useState, useRef, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { Language } from '../i18n/types';
import './LanguageSelector.css';

interface LangOption {
  code: Language;
  flag: string;
  shortLabel: string;
  name: string;
}

const LANGUAGES: LangOption[] = [
  { code: 'en', flag: '🇬🇧', shortLabel: 'EN', name: 'English' },
  { code: 'es', flag: '🇪🇸', shortLabel: 'ES', name: 'Español' },
  { code: 'bn', flag: '🇧🇩', shortLabel: 'BN', name: 'বাংলা' },
];

export const LanguageSelector: React.FC = () => {
  const { language, setLanguage } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const currentLang = LANGUAGES.find((l) => l.code === language) || LANGUAGES[0];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const handleSelect = (code: Language) => {
    setLanguage(code);
    setIsOpen(false);
  };

  return (
    <div className="lang-dropdown-wrapper" ref={dropdownRef}>
      <button
        type="button"
        className={`lang-trigger-btn ${isOpen ? 'is-open' : ''}`}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        aria-label="Select language"
      >
        <span className="lang-flag-emoji" aria-hidden="true">
          {currentLang.flag}
        </span>
        <span className="lang-current-code">{currentLang.shortLabel}</span>
        <ChevronDown
          size={12}
          className={`lang-chevron ${isOpen ? 'rotated' : ''}`}
          aria-hidden="true"
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.ul
            className="lang-dropdown-menu"
            role="listbox"
            aria-label="Available languages"
            initial={{ opacity: 0, y: -4, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.96 }}
            transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
          >
            {LANGUAGES.map((lang) => {
              const isSelected = language === lang.code;
              return (
                <li
                  key={lang.code}
                  role="option"
                  aria-selected={isSelected}
                  className={`lang-dropdown-item ${isSelected ? 'selected' : ''}`}
                  onClick={() => handleSelect(lang.code)}
                >
                  <span className="lang-item-flag" aria-hidden="true">
                    {lang.flag}
                  </span>
                  <span className="lang-item-name">{lang.name}</span>
                  {isSelected && <span className="lang-active-dot" aria-hidden="true" />}
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
};
