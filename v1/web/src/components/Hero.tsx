import React, { useEffect, useRef, useState } from 'react';
import { ASSETS, resolveAssetUrl } from '../config/assets';
import { useLanguage } from '../i18n/LanguageContext';
import './Hero.css';

interface HeroProps {
  onStartClick?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onStartClick }) => {
  const { t } = useLanguage();
  const mainVideoRef = useRef<HTMLVideoElement>(null);
  const ambientVideoRef = useRef<HTMLVideoElement>(null);
  const [isWideViewport, setIsWideViewport] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 601 : false
  );

  const videoUrl = resolveAssetUrl(ASSETS.hero.video);
  const posterUrl = resolveAssetUrl(ASSETS.hero.videoPoster);

  // Track tablet/iPad/desktop viewports to enable ambient lateral expansion only when needed
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 601px)');
    const updateMatch = () => setIsWideViewport(mq.matches);
    updateMatch();

    if (mq.addEventListener) {
      mq.addEventListener('change', updateMatch);
      return () => mq.removeEventListener('change', updateMatch);
    }
    mq.addListener(updateMatch);
    return () => mq.removeListener(updateMatch);
  }, []);

  // Guarantee unstoppable autoplay & infinite loop across iOS Safari, iPadOS, Android & Desktop
  useEffect(() => {
    const mainVideo = mainVideoRef.current;
    const ambientVideo = ambientVideoRef.current;
    const videos = [mainVideo, ambientVideo].filter(Boolean) as HTMLVideoElement[];

    if (videos.length === 0) return;

    const configureVideo = (v: HTMLVideoElement) => {
      v.muted = true;
      v.defaultMuted = true;
      v.loop = true;
      v.playsInline = true;
      v.setAttribute('muted', '');
      v.setAttribute('playsinline', '');
      v.setAttribute('webkit-playsinline', 'true');
    };

    const forcePlay = (v: HTMLVideoElement) => {
      configureVideo(v);
      if (v.paused || v.ended) {
        if (v.ended) {
          v.currentTime = 0;
        }
        const playPromise = v.play();
        if (playPromise !== undefined) {
          playPromise.catch(() => {
            // Will retry on next readiness event or first user gesture
          });
        }
      }
    };

    const playAll = () => {
      videos.forEach(forcePlay);
    };

    videos.forEach(configureVideo);
    playAll();

    // Sync ambient blurred backdrop with main video if drift > 0.35s
    const syncAmbient = () => {
      if (mainVideo && ambientVideo && !mainVideo.paused) {
        const diff = Math.abs(mainVideo.currentTime - ambientVideo.currentTime);
        if (diff > 0.35) {
          ambientVideo.currentTime = mainVideo.currentTime;
        }
      }
    };

    const handleEnded = (e: Event) => {
      const v = e.currentTarget as HTMLVideoElement;
      v.currentTime = 0;
      forcePlay(v);
    };

    const handlePause = (e: Event) => {
      if (!document.hidden) {
        forcePlay(e.currentTarget as HTMLVideoElement);
      }
    };

    const handleVisibility = () => {
      if (!document.hidden) {
        playAll();
      }
    };

    videos.forEach((v) => {
      v.addEventListener('loadeddata', playAll);
      v.addEventListener('canplay', playAll);
      v.addEventListener('ended', handleEnded);
      v.addEventListener('pause', handlePause);
      v.addEventListener('stalled', playAll);
    });

    if (mainVideo && ambientVideo) {
      mainVideo.addEventListener('timeupdate', syncAmbient);
    }

    document.addEventListener('visibilitychange', handleVisibility);
    window.addEventListener('focus', playAll);
    window.addEventListener('touchstart', playAll, { passive: true });
    window.addEventListener('click', playAll, { passive: true });

    // Watchdog interval to ensure it never stalls silently
    const watchdog = window.setInterval(() => {
      if (!document.hidden) {
        videos.forEach((v) => {
          if (v.paused || v.ended) {
            forcePlay(v);
          }
        });
      }
    }, 2000);

    return () => {
      window.clearInterval(watchdog);
      videos.forEach((v) => {
        v.removeEventListener('loadeddata', playAll);
        v.removeEventListener('canplay', playAll);
        v.removeEventListener('ended', handleEnded);
        v.removeEventListener('pause', handlePause);
        v.removeEventListener('stalled', playAll);
      });
      if (mainVideo && ambientVideo) {
        mainVideo.removeEventListener('timeupdate', syncAmbient);
      }
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('focus', playAll);
      window.removeEventListener('touchstart', playAll);
      window.removeEventListener('click', playAll);
    };
  }, [isWideViewport, videoUrl]);

  const handleScrollDown = () => {
    if (onStartClick) {
      onStartClick();
      return;
    }
    const target = document.getElementById('galeria');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="hero-container" role="banner">
      {/* Continuous Autoplay Video Backdrop with Ambient Lateral Expansion for iPad/Desktop */}
      <div className="hero-media-stage" aria-hidden="true">
        {isWideViewport && (
          <video
            ref={ambientVideoRef}
            className="hero-video-ambient"
            src={videoUrl}
            poster={posterUrl}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            disablePictureInPicture
          />
        )}

        <div className="hero-video-frame">
          <video
            ref={mainVideoRef}
            className="hero-video-main"
            src={videoUrl}
            poster={posterUrl}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            disablePictureInPicture
          />
        </div>

        {/* Gradients: Crystal clear on faces, atmospheric dark gradient at bottom */}
        <div className="hero-gradient-overlay" />
        <div className="hero-vignette" />
      </div>

      {/* Hero Content Positioned Low to Give Complete Priority to Family Faces */}
      <div className="hero-bottom-content">
        <h1 className="hero-title animate-blur-reveal">
          {t.hero.title}
        </h1>

        <p className="hero-subtitle animate-blur-reveal" style={{ animationDelay: '0.15s' }}>
          {t.hero.subtitle}
        </p>

        {/* Bangladesh Flag Conic Border CTA Button */}
        <div className="hero-cta-wrapper animate-blur-reveal" style={{ animationDelay: '0.3s' }}>
          <button
            type="button"
            className="uiverse-conic-btn"
            onClick={handleScrollDown}
            aria-label={t.hero.cta}
          >
            <span className="uiverse-btn-text">{t.hero.cta}</span>
          </button>
        </div>
      </div>
    </header>
  );
};
