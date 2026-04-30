'use client';

import { useRef } from 'react';
import { useScroll, useTransform, motion } from 'framer-motion';

const WTC_VIDEO_ID = '2xWALL1M_uo';

/**
 * RainyBackground
 * Looping aerial WTC YouTube video behind the entire page.
 * CSS rain/wet-glass SVG filter applied on top.
 * Framer Motion scroll drives warm sunset → midnight color shift.
 */
export default function RainyBackground() {
  const { scrollYProgress } = useScroll();

  // Warm sunset amber → deep midnight
  const overlayColor = useTransform(
    scrollYProgress,
    [0, 0.35, 1],
    [
      'rgba(70, 35, 8, 0.52)',
      'rgba(20, 15, 35, 0.68)',
      'rgba(3, 5, 18, 0.85)',
    ]
  );

  const ytSrc = `https://www.youtube-nocookie.com/embed/${WTC_VIDEO_ID}?autoplay=1&mute=1&controls=0&showinfo=0&rel=0&loop=1&playsinline=1&playlist=${WTC_VIDEO_ID}&modestbranding=1&iv_load_policy=3&disablekb=1&fs=0`;

  return (
    <div className="fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* ── YouTube aerial WTC video ─────────────────── */}
      <div className="absolute inset-0 bg-black">
        <iframe
          src={ytSrc}
          allow="autoplay; encrypted-media"
          allowFullScreen={false}
          title="ambient background"
          /* Oversized to cover all aspect ratios without letterboxing */
          className="absolute w-[300%] h-[300%] -left-[100%] -top-[100%]"
          style={{ border: 0, pointerEvents: 'none' }}
        />
      </div>

      {/* ── Scroll-linked temperature overlay ────────── */}
      <motion.div className="absolute inset-0" style={{ backgroundColor: overlayColor }} />

      {/* ── Wet glass / rain SVG filter ──────────────── */}
      <svg
        className="absolute inset-0 w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
        style={{ pointerEvents: 'none' }}
      >
        <defs>
          {/* Rain streaks displacement */}
          <filter id="rain-warp" x="0%" y="0%" width="100%" height="100%">
            <feTurbulence
              type="turbulence"
              baseFrequency="0.009 0.38"
              numOctaves="2"
              seed="12"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="7"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>

          {/* Droplet mask — isolated beads of water */}
          <filter id="droplet-mask">
            <feTurbulence type="fractalNoise" baseFrequency="0.025 0.05" numOctaves="3" seed="7" result="blob"/>
            <feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 22 -9" in="blob" result="mask"/>
            <feGaussianBlur stdDeviation="0.5" in="mask" result="softMask"/>
            <feComposite in="SourceGraphic" in2="softMask" operator="in"/>
          </filter>
        </defs>

        {/* Rain streak layer */}
        <rect
          width="100%"
          height="100%"
          fill="transparent"
          style={{
            backgroundImage:
              'repeating-linear-gradient(to bottom, rgba(210,225,255,0.0) 0px, rgba(210,225,255,0.06) 1px, transparent 1px, transparent 9px)',
          }}
          filter="url(#rain-warp)"
          opacity="0.55"
        />
      </svg>

      {/* ── CSS animated rain drop streaks ───────────── */}
      <div className="rain-container absolute inset-0 pointer-events-none" />

      {/* ── Vignette ─────────────────────────────────── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 75% 75% at 50% 35%, transparent 25%, rgba(0,0,0,0.6) 100%)',
        }}
      />

      {/* ── Film grain ───────────────────────────────── */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.055]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.88' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />
    </div>
  );
}
