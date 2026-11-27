import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Clock } from 'lucide-react';
import { ASSETS, resolveAssetUrl } from '../config/assets';
import { useLanguage } from '../i18n/LanguageContext';
import './Timeline.css';

const TIMELINE_IMAGES: Record<string, string> = {
  'milestone-1': resolveAssetUrl(ASSETS.timeline.event1),
  'milestone-2': resolveAssetUrl(ASSETS.timeline.event2),
  'milestone-3': resolveAssetUrl(ASSETS.timeline.event3),
  'milestone-4': resolveAssetUrl(ASSETS.timeline.event4),
};

export const Timeline: React.FC = () => {
  const { t } = useLanguage();
  const trackRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    const updateHeight = () => {
      setHeight(el.getBoundingClientRect().height);
    };

    updateHeight();
    const ro = new ResizeObserver(updateHeight);
    ro.observe(el);
    window.addEventListener('resize', updateHeight);

    return () => {
      ro.disconnect();
      window.removeEventListener('resize', updateHeight);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 25%', 'end 70%'],
  });

  const heightTransform = useTransform(scrollYProgress, [0, 1], [0, height]);
  const opacityTransform = useTransform(scrollYProgress, [0, 0.08], [0, 1]);

  return (
    <section
      id="timeline"
      ref={containerRef}
      className="section-wrapper timeline-section"
      aria-labelledby="timeline-title"
    >
      <div className="section-header">
        <span className="section-tag">
          <Clock size={13} />
          <span>{t.timeline.tag}</span>
        </span>
        <h2 id="timeline-title" className="section-title">
          {t.timeline.title}
        </h2>
        <p className="section-subtitle">{t.timeline.subtitle}</p>
      </div>

      {/* 21st.dev Aceternity Scroll-Beam Vertical Timeline */}
      <div ref={trackRef} className="acet-timeline-track">
        {t.timeline.events.map((event, index) => {
          const imageUrl = TIMELINE_IMAGES[event.id];
          const stepNumber = String(index + 1).padStart(2, '0');

          return (
            <article key={event.id} className="acet-timeline-row">
              {/* Left Sticky Rail Node */}
              <div className="acet-timeline-sticky">
                <div className="acet-node-outer" aria-hidden="true">
                  <div className="acet-node-inner" />
                </div>
                <div className="acet-sticky-meta">
                  <span className="acet-sticky-num">{stepNumber}</span>
                  <h3 className="acet-sticky-era">{event.yearOrDate}</h3>
                </div>
              </div>

              {/* Right Content Column: Photo-first */}
              <div className="acet-timeline-content">
                <div className="acet-mobile-era-row">
                  <span className="acet-mobile-num">{stepNumber}</span>
                  <span className="acet-mobile-era">{event.yearOrDate}</span>
                </div>

                {imageUrl && (
                  <motion.figure
                    className="acet-photo-frame"
                    initial={{ opacity: 0, y: 28, scale: 0.96 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, amount: 0.22 }}
                    transition={{ duration: 0.62, ease: [0.23, 1, 0.32, 1] }}
                  >
                    <img
                      src={imageUrl}
                      alt={event.title}
                      className="acet-photo-img"
                      loading={index === 0 ? 'eager' : 'lazy'}
                      decoding="async"
                    />
                  </motion.figure>
                )}

                <motion.div
                  className="acet-copy"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.5, delay: 0.08, ease: [0.23, 1, 0.32, 1] }}
                >
                  <h4 className="acet-event-title">{event.title}</h4>
                  <p className="acet-event-desc">{event.description}</p>
                </motion.div>
              </div>
            </article>
          );
        })}

        {/* Vertical Track + Animated Golden Scroll Beam */}
        <div
          className="acet-beam-rail"
          style={{ height: `${height}px` }}
          aria-hidden="true"
        >
          <motion.div
            className="acet-beam-glow"
            style={{
              height: heightTransform,
              opacity: opacityTransform,
            }}
          />
        </div>
      </div>

      <div className="section-divider" style={{ marginTop: 'var(--space-xl)' }} />
    </section>
  );
};
