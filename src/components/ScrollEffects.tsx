'use client';

import { useEffect, useRef } from 'react';

export default function ScrollEffects() {
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const videos = Array.from(
      document.querySelectorAll<HTMLVideoElement>('.hero-video, .about-bg-video, .section-bg-video')
    );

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

    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
    const rootEl = document.documentElement;
    let currentScrollY = window.scrollY;
    let targetScrollY = window.scrollY;
    let scrollRafId: number | null = null;

    const maxScrollY = () => Math.max(0, rootEl.scrollHeight - window.innerHeight);

    const stopMomentum = () => {
      if (scrollRafId !== null) {
        cancelAnimationFrame(scrollRafId);
        scrollRafId = null;
      }
      currentScrollY = window.scrollY;
      targetScrollY = window.scrollY;
    };

    const runScrollMomentum = () => {
      const diff = targetScrollY - currentScrollY;
      if (Math.abs(diff) < 0.5) {
        currentScrollY = targetScrollY;
        window.scrollTo(0, targetScrollY);
        scrollRafId = null;
        return;
      }
      currentScrollY += diff * 0.12;
      window.scrollTo(0, currentScrollY);
      scrollRafId = requestAnimationFrame(runScrollMomentum);
    };

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.defaultPrevented) return;
      const target = e.target as HTMLElement | null;
      if (target?.closest('input, textarea, select')) return;

      let delta = e.deltaY;
      if (e.deltaMode === 1) delta *= 40;
      else if (e.deltaMode === 2) delta *= window.innerHeight * 0.85;

      if (!Number.isFinite(delta) || delta === 0) return;
      // Let precision trackpads use native compositor momentum untouched
      if (e.deltaMode === 0 && Math.abs(delta) < 35) return;

      e.preventDefault();
      if (scrollRafId === null) {
        currentScrollY = window.scrollY;
        targetScrollY = window.scrollY;
      }
      targetScrollY = Math.max(0, Math.min(maxScrollY(), targetScrollY + delta * 1.05));
      if (scrollRafId === null) {
        scrollRafId = requestAnimationFrame(runScrollMomentum);
      }
    };

    if (!isCoarsePointer) {
      rootEl.classList.add('has-smooth-scroll');
      window.addEventListener('wheel', onWheel, { passive: false });
      window.addEventListener('pointerdown', stopMomentum, { passive: true });
      window.addEventListener('keydown', stopMomentum, { passive: true });
      window.addEventListener('touchstart', stopMomentum, { passive: true });
    }

    const onDocumentClick = (e: MouseEvent) => {
      const targetEl = e.target as HTMLElement | null;
      const anchor = targetEl?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!anchor) return;

      const id = anchor.getAttribute('href');
      if (!id || id === '#') return;
      const destEl = document.querySelector(id);
      if (!destEl) return;

      e.preventDefault();
      const headerEl = document.querySelector<HTMLElement>('.site-header');
      const headerOffset =
        id === '#home' ? 0 : headerEl ? Math.round(headerEl.getBoundingClientRect().height + 6) : 114;
      const destY = Math.max(
        0,
        Math.min(maxScrollY(), destEl.getBoundingClientRect().top + window.scrollY - headerOffset)
      );

      if (isCoarsePointer) {
        window.scrollTo({ top: destY, behavior: 'smooth' });
        return;
      }

      if (scrollRafId === null) {
        currentScrollY = window.scrollY;
      }
      targetScrollY = destY;
      if (scrollRafId === null) {
        scrollRafId = requestAnimationFrame(runScrollMomentum);
      }
    };

    document.addEventListener('click', onDocumentClick);

    const heroEl = document.querySelector<HTMLElement>('.hero');
    const aboutBand = document.querySelector<HTMLElement>('.intro-band');
    const craftBand = document.querySelector<HTMLElement>('.statement-band');
    const parallaxSections = Array.from(
      document.querySelectorAll<HTMLElement>('.services-band, .statement-band, .contact')
    );
    let effectsScheduled = false;

    const updateScrollEffects = () => {
      effectsScheduled = false;
      const y = window.scrollY;
      const maxY = maxScrollY();
      const progress = maxY > 0 ? Math.min(1, Math.max(0, y / maxY)) : 0;

      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${progress.toFixed(4)})`;
      }

      if (heroEl) {
        const heroH = heroEl.offsetHeight || 700;
        const ratio = Math.min(1.2, Math.max(0, y / heroH));
        heroEl.style.setProperty('--px-hero', `${(y * 0.18).toFixed(1)}px`);
        heroEl.style.setProperty('--px-hero-text', `${(y * 0.1).toFixed(1)}px`);
        heroEl.style.setProperty(
          '--px-hero-opacity',
          `${Math.max(0.15, 1 - ratio * 0.9).toFixed(3)}`
        );
      }

      if (aboutBand) {
        const rect = aboutBand.getBoundingClientRect();
        const centerDelta =
          (window.innerHeight * 0.5 - (rect.top + rect.height * 0.5)) / window.innerHeight;
        aboutBand.style.setProperty('--px-about', `${(centerDelta * -44).toFixed(1)}px`);
      }

      if (craftBand) {
        const rect = craftBand.getBoundingClientRect();
        const centerDelta =
          (window.innerHeight * 0.5 - (rect.top + rect.height * 0.5)) / window.innerHeight;
        craftBand.style.setProperty('--px-craft', `${(centerDelta * -28).toFixed(1)}px`);
      }

      for (const sec of parallaxSections) {
        const rect = sec.getBoundingClientRect();
        if (rect.bottom > -120 && rect.top < window.innerHeight + 120) {
          const centerDelta =
            (window.innerHeight * 0.5 - (rect.top + rect.height * 0.5)) / window.innerHeight;
          sec.style.setProperty('--px-sec', `${(centerDelta * -36).toFixed(1)}px`);
        }
      }
    };

    const requestEffectsUpdate = () => {
      if (!effectsScheduled) {
        effectsScheduled = true;
        requestAnimationFrame(updateScrollEffects);
      }
    };

    window.addEventListener('scroll', requestEffectsUpdate, { passive: true });
    window.addEventListener('resize', requestEffectsUpdate, { passive: true });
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
        { threshold: 0.1 }
      );
      revealTargets.forEach((el) => revealObserver?.observe(el));
    } else {
      revealTargets.forEach((el) => el.classList.add('is-visible'));
    }

    return () => {
      rootEl.classList.remove('has-smooth-scroll');
      stopMomentum();
      videoObserver?.disconnect();
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('pointerdown', stopMomentum);
      window.removeEventListener('keydown', stopMomentum);
      window.removeEventListener('touchstart', stopMomentum);
      document.removeEventListener('click', onDocumentClick);
      window.removeEventListener('scroll', requestEffectsUpdate);
      window.removeEventListener('resize', requestEffectsUpdate);
      revealObserver?.disconnect();
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  return <div className="scroll-progress" ref={progressRef} aria-hidden="true" />;
}
