import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight, Undo2 } from 'lucide-react';
import { ASSETS, resolveAssetUrl, resolveThumbUrl } from '../config/assets';
import { useLanguage } from '../i18n/LanguageContext';
import {
  ContainerAnimated,
  ContainerScroll,
  ContainerStagger,
  ContainerSticky,
  GalleryCol,
  GalleryContainer,
} from './ui/animated-gallery';
import './AnimatedGallerySection.css';

const COPY_BY_LANG = {
  es: {
    title: 'Fotos Familiares',
    parents: 'Hanif & Saleha',
    memoryLabel: 'Recuerdo familiar',
    ofWord: 'de',
    viewAllBtn: 'Ver todas las fotos',
    allTitle: 'Nuestro Álbum Completo',
    allSubtitle: 'Cada instante guardado con cariño a lo largo de los años',
    backBtn: 'Volver atrás',
  },
  en: {
    title: 'Family Photos',
    parents: 'Hanif & Saleha',
    memoryLabel: 'Family Memory',
    ofWord: 'of',
    viewAllBtn: 'View all photos',
    allTitle: 'Our Complete Album',
    allSubtitle: 'Every cherished moment captured together over the years',
    backBtn: 'Go back',
  },
  bn: {
    title: 'পারিবারিক ছবি',
    parents: 'হানিফ ও সালেহা',
    memoryLabel: 'পারিবারিক স্মৃতি',
    ofWord: '/',
    viewAllBtn: 'সকল ছবি দেখুন',
    allTitle: 'আমাদের সম্পূর্ণ অ্যালবাম',
    allSubtitle: 'বছরের পর বছর ধরে ভালোবাসায় গাঁথা প্রতিটি মুহূর্ত',
    backBtn: 'ফিরে যান',
  },
} as const;

const SCROLL_MEMORY_KEY = 'recuerdos_gallery_scroll_y';

function splitIntoThreeColumns<T>(list: T[]) {
  return {
    col1: list.filter((_, i) => i % 3 === 0),
    col2: list.filter((_, i) => i % 3 === 1),
    col3: list.filter((_, i) => i % 3 === 2),
  };
}

export const AnimatedGallerySection: React.FC = () => {
  const { t, language } = useLanguage();
  const items = ASSETS.gallery.items;
  const totalItems = items.length;
  const copy = COPY_BY_LANG[language] ?? COPY_BY_LANG.es;

  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);
  const [showAllView, setShowAllView] = useState(false);
  const [isImageLoading, setIsImageLoading] = useState(false);

  const savedScrollYRef = useRef<number>(0);
  const allViewScrollRef = useRef<HTMLDivElement>(null);
  const modalTouchStartXRef = useRef<number | null>(null);

  // Preview 18 photos for the main section 3D stage
  const previewCols = useMemo(() => {
    const subset = items.slice(0, 18).map((item, idx) => ({ ...item, globalIndex: idx }));
    return splitIntoThreeColumns(subset);
  }, [items]);

  // Full view: first 18 photos do the 3D entrance, remaining 91 flow seamlessly below without repeating the effect
  const fullRestCols = useMemo(() => {
    const rest = items.slice(18).map((item, idx) => ({ ...item, globalIndex: 18 + idx }));
    return splitIntoThreeColumns(rest);
  }, [items]);

  const restoreScrollPosition = useCallback(() => {
    const raw = sessionStorage.getItem(SCROLL_MEMORY_KEY);
    const targetY = raw !== null ? Number(raw) : savedScrollYRef.current;
    requestAnimationFrame(() => {
      window.scrollTo({ top: targetY, behavior: 'instant' as ScrollBehavior });
    });
  }, []);

  // Lock background scroll while full view or lightbox is open
  useEffect(() => {
    const isOverlayOpen = activePhotoIndex !== null || showAllView;
    document.body.style.overflow = isOverlayOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [activePhotoIndex, showAllView]);

  // Native back button / swipe-back support with exact scroll memory
  useEffect(() => {
    const handlePopState = () => {
      if (activePhotoIndex !== null) {
        setActivePhotoIndex(null);
      } else if (showAllView) {
        setShowAllView(false);
        restoreScrollPosition();
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [activePhotoIndex, showAllView, restoreScrollPosition]);

  // Keyboard navigation in Lightbox
  useEffect(() => {
    if (activePhotoIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (window.history.state?.modal === 'photo') {
          window.history.back();
        } else {
          setActivePhotoIndex(null);
        }
      } else if (e.key === 'ArrowLeft') {
        setIsImageLoading(true);
        setActivePhotoIndex((prev) =>
          prev !== null ? (prev - 1 + totalItems) % totalItems : 0
        );
      } else if (e.key === 'ArrowRight') {
        setIsImageLoading(true);
        setActivePhotoIndex((prev) =>
          prev !== null ? (prev + 1) % totalItems : 0
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activePhotoIndex, totalItems]);

  const openPhotoModal = (idx: number) => {
    setIsImageLoading(true);
    setActivePhotoIndex(idx);
    window.history.pushState({ modal: 'photo', idx }, '');
  };

  const closePhotoModal = () => {
    if (window.history.state?.modal === 'photo') {
      window.history.back();
    } else {
      setActivePhotoIndex(null);
    }
  };

  const openAllView = () => {
    const currentY = window.scrollY;
    savedScrollYRef.current = currentY;
    sessionStorage.setItem(SCROLL_MEMORY_KEY, String(currentY));
    setShowAllView(true);
    window.history.pushState({ modal: 'all-photos', scrollY: currentY }, '');
  };

  const closeAllView = () => {
    if (window.history.state?.modal === 'all-photos') {
      window.history.back();
    } else {
      setShowAllView(false);
      restoreScrollPosition();
    }
  };

  const handleModalTouchStart = (e: React.TouchEvent) => {
    modalTouchStartXRef.current = e.touches[0].clientX;
  };

  const handleModalTouchEnd = (e: React.TouchEvent) => {
    if (modalTouchStartXRef.current === null || activePhotoIndex === null) return;
    const diff = e.changedTouches[0].clientX - modalTouchStartXRef.current;
    if (Math.abs(diff) > 45) {
      setIsImageLoading(true);
      if (diff > 0) {
        setActivePhotoIndex((activePhotoIndex - 1 + totalItems) % totalItems);
      } else {
        setActivePhotoIndex((activePhotoIndex + 1) % totalItems);
      }
    }
    modalTouchStartXRef.current = null;
  };

  const formatCounter = (idx: number) => {
    if (language === 'bn') {
      return `${idx + 1} / ${totalItems}`;
    }
    return `${idx + 1} ${copy.ofWord} ${totalItems}`;
  };

  return (
    <section id="galeria" className="ag-section">
      {/* Ambient warm gold glow */}
      <div className="ag-ambient-glow" aria-hidden="true" />

      {/* Clean Editorial Header (No pills, no top button, no AI hint) */}
      <ContainerStagger className="ag-header">
        <ContainerAnimated>
          <h2 className="ag-main-title">{copy.title}</h2>
        </ContainerAnimated>

        <ContainerAnimated>
          <p className="ag-parents-names">{copy.parents}</p>
        </ContainerAnimated>

        <ContainerAnimated>
          <p className="section-subtitle ag-subtitle">
            {t.gallery.subtitle}
          </p>
        </ContainerAnimated>
      </ContainerStagger>

      {/* 3D Scroll-Animated 3-Column Gallery Preview */}
      <ContainerScroll className="ag-preview-track">
        <ContainerSticky>
          <GalleryContainer>
            <GalleryCol yRange={['-2%', '3%']} className="ag-col-side">
              {previewCols.col1.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="ag-photo-card"
                  onClick={() => openPhotoModal(item.globalIndex)}
                  aria-label={`${copy.memoryLabel} ${item.globalIndex + 1}`}
                >
                  <img
                    src={resolveThumbUrl(item.image)}
                    alt={item.caption}
                    loading="lazy"
                    decoding="async"
                  />
                </button>
              ))}
            </GalleryCol>

            <GalleryCol yRange={['4%', '-4%']} className="ag-col-center">
              {previewCols.col2.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="ag-photo-card"
                  onClick={() => openPhotoModal(item.globalIndex)}
                  aria-label={`${copy.memoryLabel} ${item.globalIndex + 1}`}
                >
                  <img
                    src={resolveThumbUrl(item.image)}
                    alt={item.caption}
                    loading="lazy"
                    decoding="async"
                  />
                </button>
              ))}
            </GalleryCol>

            <GalleryCol yRange={['-2%', '3%']} className="ag-col-side">
              {previewCols.col3.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="ag-photo-card"
                  onClick={() => openPhotoModal(item.globalIndex)}
                  aria-label={`${copy.memoryLabel} ${item.globalIndex + 1}`}
                >
                  <img
                    src={resolveThumbUrl(item.image)}
                    alt={item.caption}
                    loading="lazy"
                    decoding="async"
                  />
                </button>
              ))}
            </GalleryCol>
          </GalleryContainer>
        </ContainerSticky>
      </ContainerScroll>

      {/* Single Clean CTA Below Gallery (Same Bangladesh Flag Conic Border style as Hero) */}
      <div className="ag-bottom-cta">
        <button
          type="button"
          className="uiverse-conic-btn ag-hero-style-btn"
          onClick={openAllView}
        >
          <span className="uiverse-btn-text">{copy.viewAllBtn}</span>
        </button>
      </div>

      {/* Full-Collection Window (Same 3D Animated 3-Column Gallery with all 109 photos) */}
      {showAllView && (
        <div
          ref={allViewScrollRef}
          className="ag-fullview-overlay"
          role="dialog"
          aria-modal="true"
          aria-label={copy.allTitle}
        >
          <div className="ag-fullview-header">
            <h3 className="ag-fullview-title">{copy.allTitle}</h3>
            <p className="ag-parents-names ag-fullview-parents">{copy.parents}</p>
            <p className="ag-fullview-subtitle">{copy.allSubtitle}</p>
            <div className="ag-fullview-divider" aria-hidden="true" />
          </div>

          {/* 1. Single 3D Entrance Stage (first 18 photos) */}
          <ContainerScroll
            scrollContainerRef={allViewScrollRef}
            className="ag-preview-track"
          >
            <ContainerSticky>
              <GalleryContainer>
                <GalleryCol yRange={['-2%', '3%']} className="ag-col-side">
                  {previewCols.col1.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      className="ag-photo-card"
                      onClick={() => openPhotoModal(item.globalIndex)}
                      aria-label={`${copy.memoryLabel} ${item.globalIndex + 1}`}
                    >
                      <img
                        src={resolveThumbUrl(item.image)}
                        alt={item.caption}
                        loading="lazy"
                        decoding="async"
                      />
                    </button>
                  ))}
                </GalleryCol>

                <GalleryCol yRange={['4%', '-4%']} className="ag-col-center">
                  {previewCols.col2.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      className="ag-photo-card"
                      onClick={() => openPhotoModal(item.globalIndex)}
                      aria-label={`${copy.memoryLabel} ${item.globalIndex + 1}`}
                    >
                      <img
                        src={resolveThumbUrl(item.image)}
                        alt={item.caption}
                        loading="lazy"
                        decoding="async"
                      />
                    </button>
                  ))}
                </GalleryCol>

                <GalleryCol yRange={['-2%', '3%']} className="ag-col-side">
                  {previewCols.col3.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      className="ag-photo-card"
                      onClick={() => openPhotoModal(item.globalIndex)}
                      aria-label={`${copy.memoryLabel} ${item.globalIndex + 1}`}
                    >
                      <img
                        src={resolveThumbUrl(item.image)}
                        alt={item.caption}
                        loading="lazy"
                        decoding="async"
                      />
                    </button>
                  ))}
                </GalleryCol>
              </GalleryContainer>
            </ContainerSticky>
          </ContainerScroll>

          {/* 2. Remaining 91 photos flowing continuously with zero repeated 3D tilt */}
          <div className="ag-fullview-rest">
            <div className="ag-grid-stage ag-fullview-rest-grid">
              <div className="ag-column">
                {fullRestCols.col1.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className="ag-photo-card"
                    onClick={() => openPhotoModal(item.globalIndex)}
                    aria-label={`${copy.memoryLabel} ${item.globalIndex + 1}`}
                  >
                    <img
                      src={resolveThumbUrl(item.image)}
                      alt={item.caption}
                      loading="lazy"
                      decoding="async"
                    />
                  </button>
                ))}
              </div>

              <div className="ag-column">
                {fullRestCols.col2.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className="ag-photo-card"
                    onClick={() => openPhotoModal(item.globalIndex)}
                    aria-label={`${copy.memoryLabel} ${item.globalIndex + 1}`}
                  >
                    <img
                      src={resolveThumbUrl(item.image)}
                      alt={item.caption}
                      loading="lazy"
                      decoding="async"
                    />
                  </button>
                ))}
              </div>

              <div className="ag-column">
                {fullRestCols.col3.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className="ag-photo-card"
                    onClick={() => openPhotoModal(item.globalIndex)}
                    aria-label={`${copy.memoryLabel} ${item.globalIndex + 1}`}
                  >
                    <img
                      src={resolveThumbUrl(item.image)}
                      alt={item.caption}
                      loading="lazy"
                      decoding="async"
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Back Button at the end of all 109 photos (inverted arrow, restores scroll memory) */}
          <div className="ag-fullview-footer">
            <button
              type="button"
              className="uiverse-conic-btn ag-hero-style-btn"
              onClick={closeAllView}
            >
              <span className="uiverse-btn-text ag-back-btn-inner">
                <Undo2 size={17} strokeWidth={2.2} />
                <span>{copy.backBtn}</span>
              </span>
            </button>
          </div>
        </div>
      )}

      {/* Fullscreen Photo Lightbox Modal (Centered, Clean Caption, Bangladesh Flag Icon Colors) */}
      {activePhotoIndex !== null && (
        <div
          className="photo-modal-overlay"
          onClick={closePhotoModal}
          onTouchStart={handleModalTouchStart}
          onTouchEnd={handleModalTouchEnd}
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            className="ag-flag-close-btn"
            onClick={(e) => {
              e.stopPropagation();
              closePhotoModal();
            }}
            aria-label="Cerrar foto"
          >
            <X size={28} strokeWidth={2.2} />
          </button>

          <button
            type="button"
            className="ag-flag-nav-btn ag-nav-prev"
            onClick={(e) => {
              e.stopPropagation();
              setIsImageLoading(true);
              setActivePhotoIndex((prev) =>
                prev !== null ? (prev - 1 + totalItems) % totalItems : 0
              );
            }}
            aria-label="Foto anterior"
          >
            <ChevronLeft size={32} strokeWidth={2.2} />
          </button>

          <div className="photo-modal-stage" onClick={(e) => e.stopPropagation()}>
            <div className="photo-modal-frame">
              {isImageLoading && <div className="photo-modal-spinner" />}
              <img
                src={resolveAssetUrl(items[activePhotoIndex].image)}
                alt={`${copy.memoryLabel} ${activePhotoIndex + 1}`}
                className={`photo-modal-img ${isImageLoading ? 'loading' : 'loaded'}`}
                onLoad={() => setIsImageLoading(false)}
                decoding="async"
              />
            </div>

            <div className="photo-modal-caption-clean">
              <p className="photo-modal-caption-title">{copy.memoryLabel}</p>
              <p className="photo-modal-caption-count">{formatCounter(activePhotoIndex)}</p>
            </div>
          </div>

          <button
            type="button"
            className="ag-flag-nav-btn ag-nav-next"
            onClick={(e) => {
              e.stopPropagation();
              setIsImageLoading(true);
              setActivePhotoIndex((prev) =>
                prev !== null ? (prev + 1) % totalItems : 0
              );
            }}
            aria-label="Foto siguiente"
          >
            <ChevronRight size={32} strokeWidth={2.2} />
          </button>
        </div>
      )}

      <div className="section-divider" style={{ marginTop: 'var(--space-xl)' }} />
    </section>
  );
};
