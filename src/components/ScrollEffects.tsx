'use client';

import { useEffect, useRef } from 'react';

export default function ScrollEffects() {
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const videos = Array.from(document.querySelectorAll<HTMLVideoElement>('.hero-video'));

    let videoObserver: IntersectionObserver | null = null;
    if ('IntersectionObserver' in window) {
      videoObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            const video = entry.target as HTMLVideoElement;
            if (entry.isIntersecting) {
              video.muted = true;
              video.play().catch(() => {});
            } else {
              video.pause();
            }
          });
        },
        { rootMargin: '140px 0px', threshold: 0.01 }
      );
      videos.forEach((v) => videoObserver?.observe(v));
    } else {
      const heroVideo = videos[0];
      if (heroVideo) {
        heroVideo.muted = true;
        heroVideo.play().catch(() => {});
      }
    }

    const rootEl = document.documentElement;
    let cachedMaxY = Math.max(0, rootEl.scrollHeight - window.innerHeight);

    const refreshBounds = () => {
      cachedMaxY = Math.max(0, rootEl.scrollHeight - window.innerHeight);
    };

    const onDocumentClick = (e: MouseEvent) => {
      const targetEl = e.target as HTMLElement | null;
      const anchor = targetEl?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!anchor) return;

      const id = anchor.getAttribute('href');
      if (!id || id === '#') return;
      const destEl = document.querySelector(id);
      if (!destEl) return;

      e.preventDefault();
      if (id === '#home' || id === '#top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const headerEl = document.querySelector<HTMLElement>('.site-header');
      const headerOffset = headerEl ? Math.round(headerEl.getBoundingClientRect().height + 6) : 114;
      refreshBounds();
      const destY = Math.max(
        0,
        Math.min(cachedMaxY, destEl.getBoundingClientRect().top + window.scrollY - headerOffset)
      );

      window.scrollTo({ top: destY, behavior: 'smooth' });
    };

    document.addEventListener('click', onDocumentClick);

    let effectsScheduled = false;

    const updateScrollEffects = () => {
      effectsScheduled = false;
      const progress = cachedMaxY > 0 ? Math.min(1, Math.max(0, window.scrollY / cachedMaxY)) : 0;

      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${progress.toFixed(4)})`;
      }
    };

    const requestEffectsUpdate = () => {
      if (!effectsScheduled) {
        effectsScheduled = true;
        requestAnimationFrame(updateScrollEffects);
      }
    };

    const onResize = () => {
      refreshBounds();
      requestEffectsUpdate();
    };

    window.addEventListener('scroll', requestEffectsUpdate, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    updateScrollEffects();

    const revealTargets = document.querySelectorAll<HTMLElement>('.reveal, .reveal-item');
    let revealObserver: IntersectionObserver | null = null;
    const timers: number[] = [];

    if ('IntersectionObserver' in window) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const el = entry.target as HTMLElement;
              el.classList.add('is-visible');
              if (el.classList.contains('reveal-item')) {
                const timer = window.setTimeout(() => {
                  el.style.setProperty('--stagger', '0ms');
                }, 950);
                timers.push(timer);
              }
              revealObserver?.unobserve(el);
            }
          });
        },
        { threshold: 0.08 }
      );
      revealTargets.forEach((el) => revealObserver?.observe(el));
    } else {
      revealTargets.forEach((el) => el.classList.add('is-visible'));
    }

    return () => {
      videoObserver?.disconnect();
      document.removeEventListener('click', onDocumentClick);
      window.removeEventListener('scroll', requestEffectsUpdate);
      window.removeEventListener('resize', onResize);
      revealObserver?.disconnect();
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  return <div className="scroll-progress" ref={progressRef} aria-hidden="true" />;
}
