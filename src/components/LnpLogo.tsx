'use client';

import React, { useEffect, useId, useRef } from 'react';

interface LnpLogoProps {
  /** 'compact' renders the sharp header lockup; 'full' renders the high-detail 3D floating emblem. */
  variant?: 'compact' | 'full';
  className?: string;
}

/** Smooth continuous micro-extrusion steps baked directly into vector SVG so Chrome renders razor crisp. */
const EXTRUDE_DEPTH = [
  { dx: 7.2, dy: 9.0, fill: '#03050a', stroke: '#452b09', sw: 2.2 },
  { dx: 6.5, dy: 8.1, fill: '#050811', stroke: '#6d4410', sw: 2.3 },
  { dx: 5.8, dy: 7.2, fill: '#070b16', stroke: '#935d17', sw: 2.3 },
  { dx: 5.1, dy: 6.3, fill: '#090e1c', stroke: '#b8771f', sw: 2.4 },
  { dx: 4.4, dy: 5.4, fill: '#0b1223', stroke: '#d69738', sw: 2.4 },
  { dx: 3.7, dy: 4.5, fill: '#0d152a', stroke: '#e8b95b', sw: 2.4 },
  { dx: 3.0, dy: 3.6, fill: '#0f1930', stroke: '#0284c7', sw: 2.5 },
  { dx: 2.3, dy: 2.7, fill: '#111e37', stroke: '#0ea5e9', sw: 2.5 },
  { dx: 1.6, dy: 1.8, fill: '#13223e', stroke: '#38bdf8', sw: 2.5 },
  { dx: 0.9, dy: 0.9, fill: '#152645', stroke: '#7dd3fc', sw: 2.5 },
] as const;

const PETAL_EXTRUDE = [
  { dx: 3.4, dy: 4.4, fill: '#04070e' },
  { dx: 2.5, dy: 3.2, fill: '#09101d' },
  { dx: 1.6, dy: 2.0, fill: '#111a2e' },
  { dx: 0.8, dy: 1.0, fill: '#1a2742' },
] as const;

/* Refined organic Bezier curves faithful to the official LNP PDF emblem */
const PETAL_GOLD_BASE = 'M72 96 C88 55 117 28 156 14 C164 41 146 71 106 98 Z';
const PETAL_GOLD_RIDGE = 'M72 96 C106 60 135 35 156 14 C164 41 146 71 106 98 Z';

const PETAL_CYAN_BASE = 'M58 88 C58 46 75 18 99 4 C116 28 110 66 82 96 Z';
const PETAL_CYAN_RIDGE = 'M58 88 C74 49 88 24 99 4 C116 28 110 66 82 96 Z';

const PETAL_MAG_BASE = 'M45 86 C32 51 35 26 51 14 C69 27 72 57 64 90 Z';
const PETAL_MAG_RIDGE = 'M45 86 C45 53 48 31 51 14 C69 27 72 57 64 90 Z';

const SPINE_MAIN =
  'M18 52 C21 92 47 124 94 139 C65 118 53 84 46 61 C33 56 24 53 18 52 Z';
const SPINE_HIGHLIGHT =
  'M46 61 C53 84 65 118 94 139 C72 119 59 87 49 62 Z';

/* Sculpted rounded-arch L N P calligraphy closely matching the official LNP badge */
const LETTER_PATHS = [
  // L with softly rounded outer bend
  'M108 75 C108 73.5 109.2 72.5 110.8 72.5 L121.8 72.5 C123.3 72.5 124.3 73.8 124 75.3 L118 110.2 C117.7 111.7 118.8 113 120.4 113 L147 113 C148.5 113 149.6 114.2 149.3 115.7 L147.8 123.5 C147.5 125 146.2 126 144.6 126 L104.5 126 C100.8 126 98.4 122.9 99.1 119.2 Z',
  // N curved modern arch
  'M157 126 C155.5 126 154.5 124.7 154.8 123.2 L162 84.5 C164.5 71 177.5 68 192.5 70.2 C206 72.2 214 82 212 96 L207.2 123.2 C206.9 124.7 205.6 126 204 126 L193.5 126 C192 126 190.9 124.7 191.2 123.2 L195.4 97.2 C196.6 88.8 192.8 84 185.2 84 C178.4 84 175.4 88 174 96.4 L169.4 123.2 C169.1 124.7 167.8 126 166.2 126 Z',
  // P sculpted open counter
  'M222.5 126 C221 126 220 124.7 220.3 123.2 L229.2 75.2 C229.5 73.7 230.8 72.5 232.4 72.5 L270 72.5 C287.5 72.5 297.5 82 295 95.5 C292.6 108.5 280 115.5 264 115.5 L240.5 115.5 L238.8 123.2 C238.5 124.7 237.2 126 235.6 126 Z M244 85 L241.8 102.5 L263 102.5 C272 102.5 278.4 99.5 279.6 93.4 C280.8 87.5 276 85 267 85 Z',
] as const;

export default function LnpLogo({ variant = 'compact', className = '' }: LnpLogoProps) {
  const uid = useId().replace(/:/g, '');
  const stageRef = useRef<HTMLDivElement>(null);
  const floatBodyRef = useRef<HTMLDivElement>(null);
  const floorShadowRef = useRef<HTMLDivElement>(null);
  const sheenRef = useRef<SVGLinearGradientElement>(null);

  const gradSilver = `lnp-silver-${uid}`;
  const gradSilverEdge = `lnp-silver-edge-${uid}`;
  const gradCyanRim = `lnp-cyan-rim-${uid}`;
  const gradStroke = `lnp-stroke-${uid}`;
  const gradFace = `lnp-face-${uid}`;
  const gradGoldA = `lnp-gold-a-${uid}`;
  const gradGoldB = `lnp-gold-b-${uid}`;
  const gradCyanA = `lnp-cyan-a-${uid}`;
  const gradCyanB = `lnp-cyan-b-${uid}`;
  const gradMagA = `lnp-mag-a-${uid}`;
  const gradMagB = `lnp-mag-b-${uid}`;
  const gradWord = `lnp-word-${uid}`;
  const gradSheen = `lnp-sheen-${uid}`;
  const shadowSoft = `lnp-shadow-${uid}`;
  const innerBevel = `lnp-bevel-${uid}`;

  useEffect(() => {
    if (variant !== 'full') return;

    let rafId = 0;
    let isVisible = true;
    const startTime = performance.now();

    const observer =
      typeof IntersectionObserver !== 'undefined' && stageRef.current
        ? new IntersectionObserver(
            (entries) => {
              isVisible = entries[0]?.isIntersecting ?? true;
            },
            { threshold: 0.05 }
          )
        : null;

    if (observer && stageRef.current) {
      observer.observe(stageRef.current);
    }

    const tick = (now: number) => {
      rafId = requestAnimationFrame(tick);
      if (!isVisible || document.hidden) return;

      const t = (now - startTime) * 0.001;

      // Pure crisp vertical zero-gravity levitation (no CSS 3D warp to preserve vector Retina sharpness)
      const gravY = Math.sin(t * 1.12) * 7.5 + Math.cos(t * 0.56) * 1.4 - 4;

      if (floatBodyRef.current) {
        floatBodyRef.current.style.transform = `translate3d(0px, ${gravY.toFixed(2)}px, 0px)`;
      }

      if (floorShadowRef.current) {
        const liftFactor = (gravY + 13) / 18;
        const shadowScaleX = 0.82 + liftFactor * 0.18;
        const shadowOpacity = 0.36 + liftFactor * 0.34;
        floorShadowRef.current.style.transform = `scale(${shadowScaleX.toFixed(3)}, 1)`;
        floorShadowRef.current.style.opacity = shadowOpacity.toFixed(3);
      }

      if (sheenRef.current) {
        const sweep = ((t * 0.32) % 2.5) - 0.65;
        const x1 = sweep * 330;
        sheenRef.current.setAttribute('x1', x1.toFixed(1));
        sheenRef.current.setAttribute('x2', (x1 + 110).toFixed(1));
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      observer?.disconnect();
    };
  }, [variant]);

  if (variant === 'full') {
    return (
      <div
        ref={stageRef}
        className={`lnp-logo lnp-logo--full lnp-3d-stage ${className}`.trim()}
      >
        <div ref={floorShadowRef} className="lnp-3d-floor" aria-hidden="true" />

        <div ref={floatBodyRef} className="lnp-3d-body">
          <svg
            className="lnp-logo-svg"
            viewBox="0 0 330 182"
            shapeRendering="geometricPrecision"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            aria-label="LNP Laxmi Narayan Printers 3D Emblem"
          >
            <defs>
              <filter id={shadowSoft} x="-15%" y="-15%" width="135%" height="145%">
                <feDropShadow dx="4" dy="7" stdDeviation="4.5" floodColor="#020408" floodOpacity="0.82" />
              </filter>

              <filter id={innerBevel} x="-10%" y="-10%" width="120%" height="120%">
                <feDropShadow dx="0" dy="1.5" stdDeviation="1" floodColor="#0ea5e9" floodOpacity="0.28" />
              </filter>

              {/* Sculpted glossy dark chrome face gradient */}
              <linearGradient id={gradFace} x1="100" y1="70" x2="292" y2="128" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#1e293b" />
                <stop offset="35%" stopColor="#0a101d" />
                <stop offset="68%" stopColor="#152238" />
                <stop offset="100%" stopColor="#060a13" />
              </linearGradient>

              {/* Precision gold-to-cyan chamfer rim gradient */}
              <linearGradient id={gradStroke} x1="98" y1="68" x2="296" y2="128" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#fef08a" />
                <stop offset="22%" stopColor="#e2a84b" />
                <stop offset="56%" stopColor="#38bdf8" />
                <stop offset="85%" stopColor="#0ea5e9" />
                <stop offset="100%" stopColor="#e0f2fe" />
              </linearGradient>

              <linearGradient id={gradCyanRim} x1="100" y1="72" x2="294" y2="112" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="45%" stopColor="#bae6fd" />
                <stop offset="100%" stopColor="#fde68a" />
              </linearGradient>

              <linearGradient id={gradWord} x1="104" y1="146" x2="294" y2="156" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#f8fafc" />
                <stop offset="52%" stopColor="#ffffff" />
                <stop offset="100%" stopColor="#fde68a" />
              </linearGradient>

              <linearGradient id={gradSheen} x1="-80" y1="60" x2="40" y2="138" gradientUnits="userSpaceOnUse" ref={sheenRef}>
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
                <stop offset="48%" stopColor="#ffffff" stopOpacity="0.26" />
                <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
              </linearGradient>

              {/* Volumetric CMYK + Chrome Leaf Gradients */}
              <linearGradient id={gradGoldA} x1="72" y1="96" x2="156" y2="14" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#b45309" />
                <stop offset="52%" stopColor="#facc15" />
                <stop offset="100%" stopColor="#fef08a" />
              </linearGradient>
              <linearGradient id={gradGoldB} x1="94" y1="92" x2="158" y2="14" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#fde047" />
                <stop offset="100%" stopColor="#ffffff" />
              </linearGradient>

              <linearGradient id={gradCyanA} x1="58" y1="88" x2="100" y2="4" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#075985" />
                <stop offset="54%" stopColor="#0ea5e9" />
                <stop offset="100%" stopColor="#bae6fd" />
              </linearGradient>
              <linearGradient id={gradCyanB} x1="74" y1="88" x2="106" y2="6" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#38bdf8" />
                <stop offset="100%" stopColor="#ffffff" />
              </linearGradient>

              <linearGradient id={gradMagA} x1="38" y1="86" x2="58" y2="14" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#831843" />
                <stop offset="54%" stopColor="#ec008c" />
                <stop offset="100%" stopColor="#fbcfe8" />
              </linearGradient>
              <linearGradient id={gradMagB} x1="45" y1="84" x2="66" y2="14" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#f472b6" />
                <stop offset="100%" stopColor="#ffffff" />
              </linearGradient>

              <linearGradient id={gradSilver} x1="18" y1="52" x2="94" y2="139" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#e2e8f0" />
                <stop offset="36%" stopColor="#1e293b" />
                <stop offset="72%" stopColor="#cbd5e1" />
                <stop offset="100%" stopColor="#ffffff" />
              </linearGradient>
              <linearGradient id={gradSilverEdge} x1="46" y1="61" x2="94" y2="139" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="100%" stopColor="#94a3b8" />
              </linearGradient>
            </defs>

            {/* Whole emblem soft ambient drop occlusion */}
            <g filter={`url(#${shadowSoft})`}>
              {/* Continuous seamless 10-layer micro-extruded 3D LNP block */}
              {EXTRUDE_DEPTH.map((step) => (
                <g
                  key={step.dx}
                  transform={`translate(${step.dx}, ${step.dy})`}
                  fill={step.fill}
                  stroke={step.stroke}
                  strokeWidth={step.sw}
                  strokeLinejoin="round"
                  strokeLinecap="round"
                >
                  {LETTER_PATHS.map((d) => (
                    <path key={d} d={d} />
                  ))}
                </g>
              ))}

              {/* Wordmark extruded dark gold shadow thickness */}
              <text
                x="202.5"
                y="156.5"
                textAnchor="middle"
                fill="#060911"
                stroke="#854d0e"
                strokeWidth="0.8"
                fontSize="13.5"
                fontWeight="800"
                letterSpacing="1.35"
                fontFamily="var(--font-sans), system-ui, sans-serif"
              >
                LAXMI NARAYAN PRINTERS
              </text>

              {/* Micro-extruded 3D depth walls behind CMYK petals */}
              {PETAL_EXTRUDE.map((step) => (
                <g key={step.dx} transform={`translate(${step.dx}, ${step.dy})`} fill={step.fill}>
                  <path d={PETAL_GOLD_BASE} />
                  <path d={PETAL_CYAN_BASE} />
                  <path d={PETAL_MAG_BASE} />
                  <path d={SPINE_MAIN} />
                </g>
              ))}
            </g>

            {/* Primary sculpted glossy front LNP lettering */}
            <g filter={`url(#${innerBevel})`}>
              <g
                fill={`url(#${gradFace})`}
                stroke={`url(#${gradStroke})`}
                strokeWidth="2.8"
                strokeLinejoin="round"
                strokeLinecap="round"
              >
                {LETTER_PATHS.map((d) => (
                  <path key={d} d={d} />
                ))}
              </g>

              {/* Animated specular glass sheen across LNP face */}
              <g fill={`url(#${gradSheen})`} pointerEvents="none">
                {LETTER_PATHS.map((d) => (
                  <path key={d} d={d} />
                ))}
              </g>

              {/* Top key-light chrome hairline highlights */}
              <path
                d="M111 73.2 H122 M168 73.2 C177 69 194 70 205 78 M233 73.2 H269"
                stroke={`url(#${gradCyanRim})`}
                strokeWidth="1.25"
                strokeLinecap="round"
                opacity="0.9"
              />
            </g>

            {/* Raised wordmark face */}
            <text
              x="201"
              y="155"
              textAnchor="middle"
              fill={`url(#${gradWord})`}
              fontSize="13.5"
              fontWeight="800"
              letterSpacing="1.35"
              fontFamily="var(--font-sans), system-ui, sans-serif"
            >
              LAXMI NARAYAN PRINTERS
            </text>

            {/* Raised foreground sculpted CMYK + brushed chrome petals */}
            <g>
              <path d={PETAL_GOLD_BASE} fill={`url(#${gradGoldA})`} stroke="#fef08a" strokeWidth="0.65" />
              <path d={PETAL_GOLD_RIDGE} fill={`url(#${gradGoldB})`} opacity="0.72" />

              <path d={PETAL_CYAN_BASE} fill={`url(#${gradCyanA})`} stroke="#bae6fd" strokeWidth="0.65" />
              <path d={PETAL_CYAN_RIDGE} fill={`url(#${gradCyanB})`} opacity="0.68" />

              <path d={PETAL_MAG_BASE} fill={`url(#${gradMagA})`} stroke="#fbcfe8" strokeWidth="0.65" />
              <path d={PETAL_MAG_RIDGE} fill={`url(#${gradMagB})`} opacity="0.65" />

              <path d={SPINE_MAIN} fill={`url(#${gradSilver})`} stroke="#f8fafc" strokeWidth="0.75" />
              <path d={SPINE_HIGHLIGHT} fill={`url(#${gradSilverEdge})`} opacity="0.92" />
            </g>
          </svg>
        </div>
      </div>
    );
  }

  return (
    <span className={`lnp-logo lnp-logo--compact ${className}`.trim()}>
      <svg
        className="lnp-mark-svg"
        viewBox="0 0 96 80"
        shapeRendering="geometricPrecision"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradSilver} x1="8" y1="26" x2="54" y2="74" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#e2e8f0" />
            <stop offset="40%" stopColor="#334155" />
            <stop offset="80%" stopColor="#cbd5e1" />
            <stop offset="100%" stopColor="#ffffff" />
          </linearGradient>
          <linearGradient id={gradGoldA} x1="40" y1="54" x2="90" y2="8" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#d97706" />
            <stop offset="55%" stopColor="#facc15" />
            <stop offset="100%" stopColor="#fef08a" />
          </linearGradient>
          <linearGradient id={gradCyanA} x1="32" y1="50" x2="58" y2="3" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0284c7" />
            <stop offset="55%" stopColor="#0ea5e9" />
            <stop offset="100%" stopColor="#bae6fd" />
          </linearGradient>
          <linearGradient id={gradMagA} x1="22" y1="49" x2="32" y2="8" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#9d174d" />
            <stop offset="55%" stopColor="#ec008c" />
            <stop offset="100%" stopColor="#fbcfe8" />
          </linearGradient>
          <linearGradient id={gradStroke} x1="38" y1="42" x2="90" y2="66" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#fde68a" />
            <stop offset="50%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#bae6fd" />
          </linearGradient>
        </defs>

        <path d="M40 54 C50 31 66 17 90 8 C93 23 82 38 61 54 Z" fill={`url(#${gradGoldA})`} />
        <path d="M40 54 C59 35 76 22 90 8 C93 23 82 38 61 54 Z" fill="#fef9c3" opacity="0.62" />
        <path d="M32 50 C32 26 42 12 58 3 C67 16 63 36 46 54 Z" fill={`url(#${gradCyanA})`} />
        <path d="M32 50 C40 29 50 16 58 3 C67 16 63 36 46 54 Z" fill="#e0f2fe" opacity="0.58" />
        <path d="M24 49 C17 30 18 16 28 8 C38 16 40 33 35 52 Z" fill={`url(#${gradMagA})`} />
        <path d="M24 49 C24 31 26 19 28 8 C38 16 40 33 35 52 Z" fill="#fce7f3" opacity="0.56" />

        <path
          d="M6 30 C8 53 24 72 56 76 C36 65 29 47 24 34 C16 32 10 31 6 30 Z"
          fill={`url(#${gradSilver})`}
        />
        <path d="M24 34 C29 47 36 65 56 76 C41 66 32 49 25 35 Z" fill="#ffffff" opacity="0.86" />

        <rect
          x="38"
          y="42"
          width="54"
          height="25"
          rx="6.5"
          fill="#0c1322"
          stroke={`url(#${gradStroke})`}
          strokeWidth="1.65"
        />
        <text
          x="65"
          y="59"
          textAnchor="middle"
          fill="#f8fafc"
          fontSize="13.5"
          fontWeight="800"
          letterSpacing="1.3"
          fontFamily="var(--font-sans), system-ui, sans-serif"
        >
          LNP
        </text>
      </svg>

      <span className="brand-copy">
        <strong>LAXMI NARAYAN</strong>
        <small>PRINTERS · KALYANPUR, LUCKNOW</small>
      </span>
    </span>
  );
}
