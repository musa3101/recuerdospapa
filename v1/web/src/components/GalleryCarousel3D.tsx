import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Images, ChevronLeft, ChevronRight, Play, Pause, Sparkles, Grid, X } from 'lucide-react';
import { ASSETS, resolveAssetUrl, resolveThumbUrl } from '../config/assets';
import { useLanguage } from '../i18n/LanguageContext';
import './GalleryCarousel3D.css';

// 21st.dev Image Fan Carousel (id: 26184) geometry & spring physics adapted for V1
const RING_SLOTS = 10;
const ANGLE_STEP = 360 / RING_SLOTS;
const AUTOPLAY_INTERVAL_MS = 3800;
const RADIUS_MIN = 132;
const RADIUS_MAX = 300;
const RADIUS_WIDTH_RATIO = 0.46;
const PERSPECTIVE_MULTIPLIER = 2.4;
const RING_TILT_DEG = 38;

const springTransition = {
  type: 'spring',
  stiffness: 60,
  damping: 16,
  mass: 0.7,
} as const;

const CROSSFADE_EASE = [0.22, 1, 0.36, 1] as const;

export const GalleryCarousel3D: React.FC = () => {
  const { t } = useLanguage();
  const items = ASSETS.gallery.items;
  const totalItems = items.length;

  const containerRef = useRef<HTMLDivElement>(null);
  const [stepCount, setStepCount] = useState(0);
  const [radius, setRadius] = useState(190);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);
  const [showGridModal, setShowGridModal] = useState(false);
  const [isImageLoading, setIsImageLoading] = useState(false);

  // Touch and drag refs
  const touchStartXRef = useRef<number | null>(null);
  const touchDeltaXRef = useRef<number>(0);
  const isDraggingRef = useRef<boolean>(false);

  const currentIndex = ((stepCount % totalItems) + totalItems) % totalItems;
  const rotation = -stepCount * ANGLE_STEP;

  // Responsive 3D orbital ring radius
  useEffect(() => {
    const updateRadius = () => {
      if (!containerRef.current) return;
      const width = containerRef.current.offsetWidth;
      setRadius(Math.max(RADIUS_MIN, Math.min(RADIUS_MAX, width * RADIUS_WIDTH_RATIO)));
    };
    updateRadius();
    window.addEventListener('resize', updateRadius);
    return () => window.removeEventListener('resize', updateRadius);
  }, []);

  const goToNext = useCallback(() => {
    setStepCount((prev) => prev + 1);
  }, []);

  const goToPrev = useCallback(() => {
    setStepCount((prev) => prev - 1);
  }, []);

  const jumpToIndex = useCallback((targetIdx: number) => {
    setStepCount(targetIdx);
  }, []);

  // Autoplay
  useEffect(() => {
    if (!isAutoPlaying || activePhotoIndex !== null || showGridModal) return;
    const interval = window.setInterval(() => {
      setStepCount((prev) => prev + 1);
    }, AUTOPLAY_INTERVAL_MS);
    return () => window.clearInterval(interval);
  }, [isAutoPlaying, activePhotoIndex, showGridModal]);

  // Lock background scroll when any modal is open
  useEffect(() => {
    if (showGridModal || activePhotoIndex !== null) {
      const scrollY = window.scrollY;
      document.body.style.overflow = 'hidden';
      document.body.style.position = 'fixed';
      document.body.style.top = `-${scrollY}px`;
      document.body.style.width = '100%';

      return () => {
        document.body.style.overflow = '';
        document.body.style.position = '';
        document.body.style.top = '';
        document.body.style.width = '';
        window.scrollTo(0, scrollY);
      };
    }
  }, [showGridModal, activePhotoIndex]);

  // SPA History Integration for Safari / Mobile Back Button
  useEffect(() => {
    const handlePopState = (event: PopStateEvent) => {
      const state = event.state;
      if (!state || !state.modal) {
        setShowGridModal(false);
        setActivePhotoIndex(null);
      } else if (state.modal === 'grid') {
        setShowGridModal(true);
        setActivePhotoIndex(null);
      } else if (state.modal === 'photo') {
        setActivePhotoIndex(state.index ?? 0);
        setShowGridModal(false);
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const openGridModal = useCallback(() => {
    window.history.pushState({ modal: 'grid' }, '');
    setShowGridModal(true);
    setActivePhotoIndex(null);
  }, []);

  const closeGridModal = useCallback(() => {
    if (window.history.state?.modal === 'grid') {
      window.history.back();
    } else {
      setShowGridModal(false);
    }
  }, []);

  const openPhotoModal = useCallback((index: number) => {
    setIsImageLoading(true);
    window.history.pushState({ modal: 'photo', index }, '');
    setActivePhotoIndex(index);
  }, []);

  const closePhotoModal = useCallback(() => {
    if (window.history.state?.modal === 'photo') {
      window.history.back();
    } else {
      setActivePhotoIndex(null);
    }
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activePhotoIndex !== null) {
        if (e.key === 'Escape') closePhotoModal();
        if (e.key === 'ArrowRight') setActivePhotoIndex((prev) => (prev !== null ? (prev + 1) % totalItems : 0));
        if (e.key === 'ArrowLeft') setActivePhotoIndex((prev) => (prev !== null ? (prev - 1 + totalItems) % totalItems : 0));
      } else if (showGridModal) {
        if (e.key === 'Escape') closeGridModal();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activePhotoIndex, showGridModal, totalItems, closePhotoModal, closeGridModal]);

  // Touch swipe handlers for the Fan Carousel
  const handleTouchStart = (e: React.TouchEvent | React.MouseEvent) => {
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    touchStartXRef.current = clientX;
    touchDeltaXRef.current = 0;
    isDraggingRef.current = true;
  };

  const handleTouchMove = (e: React.TouchEvent | React.MouseEvent) => {
    if (!isDraggingRef.current || touchStartXRef.current === null) return;
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    touchDeltaXRef.current = clientX - touchStartXRef.current;
  };

  const handleTouchEnd = () => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    const diff = touchDeltaXRef.current;

    if (Math.abs(diff) > 30) {
      if (diff > 0) {
        goToPrev();
      } else {
        goToNext();
      }
    }
    touchStartXRef.current = null;
    touchDeltaXRef.current = 0;
  };

  // Lightbox Modal Touch Navigation
  const modalTouchStartX = useRef<number | null>(null);

  const handleModalTouchStart = (e: React.TouchEvent) => {
    modalTouchStartX.current = e.touches[0].clientX;
  };

  const handleModalTouchEnd = (e: React.TouchEvent) => {
    if (modalTouchStartX.current === null || activePhotoIndex === null) return;
    const diff = e.changedTouches[0].clientX - modalTouchStartX.current;
    if (Math.abs(diff) > 40) {
      setIsImageLoading(true);
      if (diff > 0) {
        setActivePhotoIndex((prev) => (prev !== null ? (prev - 1 + totalItems) % totalItems : 0));
      } else {
        setActivePhotoIndex((prev) => (prev !== null ? (prev + 1) % totalItems : 0));
      }
    }
    modalTouchStartX.current = null;
  };

  // 10 orbital thumbnails distributed cleanly around the 360° ring
  const ringItems = useMemo(() => {
    const half = Math.floor(RING_SLOTS / 2);
    return Array.from({ length: RING_SLOTS }, (_, slotIdx) => {
      const relativeOffset = slotIdx - half;
      const itemIndex = ((currentIndex + relativeOffset) % totalItems + totalItems) % totalItems;
      const absoluteSlotAngle = (stepCount + relativeOffset) * ANGLE_STEP;
      return {
        slotKey: `slot-${slotIdx}`,
        item: items[itemIndex],
        itemIndex,
        targetAngle: rotation + absoluteSlotAngle,
      };
    });
  }, [currentIndex, stepCount, rotation, totalItems, items]);

  const featuredItem = items[currentIndex];

  return (
    <section id="galeria" className="section-wrapper gallery-3d-section" aria-labelledby="gallery-title">
      <div className="section-header">
        <span className="section-tag">
          <Images size={13} />
          <span>{t.gallery.tag}</span>
        </span>
        <h2 id="gallery-title" className="section-title">
          {t.gallery.title}
        </h2>
        <p className="section-subtitle">
          {t.gallery.subtitle} ({totalItems})
        </p>
      </div>

      {/* 21st.dev Image Fan Carousel Stage */}
      <div
        className="carousel-3d-wrapper"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onMouseDown={handleTouchStart}
        onMouseMove={handleTouchMove}
        onMouseUp={handleTouchEnd}
        onMouseLeave={handleTouchEnd}
      >
        <div ref={containerRef} className="fan-stage-container">
          {/* 3D Orbital Thumbnail Ring */}
          <div
            className="fan-ring-perspective"
            style={{ perspective: `${radius * PERSPECTIVE_MULTIPLIER}px` }}
          >
            {ringItems.map(({ slotKey, item, itemIndex, targetAngle }) => (
              <motion.div
                key={slotKey}
                className="fan-ring-arm"
                animate={{ rotateY: targetAngle }}
                transition={springTransition}
              >
                <motion.button
                  type="button"
                  className={`fan-ring-thumb ${itemIndex === currentIndex ? 'is-current' : ''}`}
                  animate={{
                    rotateY: -targetAngle,
                    rotateX: RING_TILT_DEG,
                    z: radius,
                  }}
                  transition={springTransition}
                  onClick={() => jumpToIndex(itemIndex)}
                  aria-label={`${t.gallery.photoOf} ${itemIndex + 1}`}
                >
                  <img
                    src={resolveThumbUrl(item.image)}
                    alt={item.caption || `Foto ${itemIndex + 1}`}
                    loading="lazy"
                    decoding="async"
                  />
                </motion.button>
              </motion.div>
            ))}
          </div>

          {/* Center Featured Photo with Smooth Crossfade */}
          <div className="fan-center-stage">
            <AnimatePresence mode="wait">
              <motion.button
                key={featuredItem.id}
                type="button"
                className="fan-center-card"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.42, ease: CROSSFADE_EASE }}
                onClick={() => openPhotoModal(currentIndex)}
                aria-label={`${t.gallery.photoOf} ${currentIndex + 1} / ${totalItems}`}
              >
                <img
                  src={resolveThumbUrl(featuredItem.image)}
                  alt={featuredItem.caption || `Foto ${currentIndex + 1}`}
                  loading="eager"
                  decoding="async"
                />
                <span className="fan-center-badge">
                  {currentIndex + 1} / {totalItems}
                </span>
              </motion.button>
            </AnimatePresence>
          </div>
        </div>

        {/* Glassmorphism Controls */}
        <div className="carousel-3d-controls">
          <button
            type="button"
            className="carousel-ctrl-btn"
            onClick={goToPrev}
            aria-label="Foto anterior"
          >
            <ChevronLeft size={19} />
          </button>

          <button
            type="button"
            className={`carousel-ctrl-btn auto-toggle ${isAutoPlaying ? 'playing' : ''}`}
            onClick={() => setIsAutoPlaying(!isAutoPlaying)}
            aria-label={isAutoPlaying ? 'Pausar giro automático' : 'Reanudar giro automático'}
          >
            {isAutoPlaying ? <Pause size={16} /> : <Play size={16} />}
          </button>

          <button
            type="button"
            className="carousel-ctrl-btn"
            onClick={goToNext}
            aria-label="Siguiente foto"
          >
            <ChevronRight size={19} />
          </button>

          <button
            type="button"
            className="carousel-ctrl-btn grid-btn"
            onClick={openGridModal}
            title={t.gallery.viewAll}
            aria-label={t.gallery.viewAll}
          >
            <Grid size={17} />
          </button>
        </div>

        {/* Swipe Hint */}
        <p className="carousel-swipe-hint">
          <Sparkles size={12} />
          <span>{t.gallery.swipeHint}</span>
        </p>

        {/* Bottom Range Scrubber */}
        <div className="gallery-scrubber-container">
          <div className="gallery-scrubber-info">
            <span className="gallery-scrubber-counter">
              {t.gallery.photoOf} <strong>{currentIndex + 1}</strong> / {totalItems}
            </span>
          </div>
          <div className="gallery-scrubber-slider-wrapper">
            <input
              type="range"
              min="0"
              max={totalItems - 1}
              value={currentIndex}
              onChange={(e) => jumpToIndex(Number(e.target.value))}
              className="gallery-range-scrubber"
              aria-label={t.gallery.viewAll}
            />
          </div>
        </div>
      </div>

      {/* Fullscreen Photo Lightbox Modal with Swipe Support & Native History */}
      {activePhotoIndex !== null && (
        <div
          className="photo-modal-overlay"
          onClick={closePhotoModal}
          onTouchStart={handleModalTouchStart}
          onTouchEnd={handleModalTouchEnd}
          role="dialog"
          aria-modal="true"
        >
          <div className="photo-modal-content" onClick={(e) => e.stopPropagation()}>
            {isImageLoading && <div className="photo-modal-spinner" />}
            <img
              src={resolveAssetUrl(items[activePhotoIndex].image)}
              alt={`Foto ${activePhotoIndex + 1}`}
              className={`photo-modal-img ${isImageLoading ? 'loading' : 'loaded'}`}
              onLoad={() => setIsImageLoading(false)}
              decoding="async"
            />

            <div className="photo-modal-caption-bar">
              <span>
                {items[activePhotoIndex].caption} ({activePhotoIndex + 1} / {totalItems})
              </span>
            </div>

            <button
              type="button"
              className="photo-modal-close"
              onClick={closePhotoModal}
              aria-label="Cerrar foto"
            >
              <X size={20} />
            </button>

            <button
              type="button"
              className="photo-modal-nav modal-nav-prev"
              onClick={() => {
                setIsImageLoading(true);
                setActivePhotoIndex((prev) =>
                  prev !== null ? (prev - 1 + totalItems) % totalItems : 0
                );
              }}
              aria-label="Foto anterior"
            >
              <ChevronLeft size={24} />
            </button>

            <button
              type="button"
              className="photo-modal-nav modal-nav-next"
              onClick={() => {
                setIsImageLoading(true);
                setActivePhotoIndex((prev) =>
                  prev !== null ? (prev + 1) % totalItems : 0
                );
              }}
              aria-label="Foto siguiente"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
      )}

      {/* Full Collection Grid Modal (SPA Overlay with Lazy Thumbnails & History) */}
      {showGridModal && (
        <div className="grid-modal-overlay" onClick={closeGridModal} role="dialog" aria-modal="true">
          <div className="grid-modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="grid-modal-header">
              <h3>{t.gallery.allPhotos} ({totalItems})</h3>
              <button
                type="button"
                className="grid-modal-close"
                onClick={closeGridModal}
                aria-label="Cerrar"
              >
                <X size={20} />
              </button>
            </div>
            <div className="grid-modal-body">
              {items.map((item: { id: string; image: string; caption: string }, idx: number) => (
                <div
                  key={item.id}
                  className={`grid-modal-thumb ${idx === currentIndex ? 'selected' : ''}`}
                  onClick={() => {
                    jumpToIndex(idx);
                    openPhotoModal(idx);
                  }}
                >
                  <img
                    src={resolveThumbUrl(item.image)}
                    alt={`Foto ${idx + 1}`}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="thumb-idx">{idx + 1}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="section-divider" style={{ marginTop: 'var(--space-xl)' }} />
    </section>
  );
};
