'use client';

import { useRef } from 'react';
import { useScroll, useTransform, motion } from 'framer-motion';

/**
 * RainyBackground
 * Fixed behind all content. Scroll drives a warm-sunset → midnight overlay
 * transition via Framer Motion useTransform. Rain droplets are pure CSS/SVG —
 * no canvas, no JS loop.
 */
export default function RainyBackground() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Scroll progress of the entire page
  const { scrollYProgress } = useScroll();

  // Sunset warm amber/orange → deep midnight blue-black
  const overlayColor = useTransform(
    scrollYProgress,
    [0, 0.4, 1],
    [
      'rgba(90, 50, 10, 0.55)',   // warm sunset amber
      'rgba(30, 20, 40, 0.70)',   // dusk purple
      'rgba(4, 6, 20, 0.88)',     // midnight
    ]
  );

  return (
    <div ref={containerRef} className="fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* NYC/Urban background image */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/bg/nyc.jpg"
        alt=""
        className="absolute inset-0 w-full h-full object-cover object-center"
        style={{ filter: 'saturate(0.7) contrast(1.15)' }}
      />

      {/* Scroll-linked color temperature overlay */}
      <motion.div
        className="absolute inset-0"
        style={{ backgroundColor: overlayColor }}
      />

      {/* Wet glass / rain droplet SVG filter layer */}
      <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          {/* Rain streak displacement map */}
          <filter id="rain-filter" x="0%" y="0%" width="100%" height="100%" colorInterpolationFilters="sRGB">
            <feTurbulence
              type="turbulence"
              baseFrequency="0.012 0.4"
              numOctaves="2"
              seed="8"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="6"
              xChannelSelector="R"
              yChannelSelector="G"
              result="displaced"
            />
          </filter>

          {/* Droplet blur filter */}
          <filter id="droplet-filter">
            <feTurbulence type="fractalNoise" baseFrequency="0.03 0.06" numOctaves="3" seed="42" result="noisy"/>
            <feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 18 -7" in="noisy" result="mask"/>
            <feComposite in="SourceGraphic" in2="mask" operator="in"/>
          </filter>
        </defs>

        {/* Rain streaks overlay — thin vertical lines displaced by turbulence */}
        <rect
          width="100%"
          height="100%"
          fill="none"
          style={{
            backgroundImage: 'repeating-linear-gradient(to bottom, rgba(255,255,255,0.03) 0px, rgba(255,255,255,0.07) 1px, transparent 1px, transparent 8px)',
          }}
          filter="url(#rain-filter)"
          opacity="0.6"
        />
      </svg>

      {/* CSS rain drops — animated pseudo-elements via inline style keyframes */}
      <div className="rain-container absolute inset-0 pointer-events-none" />

      {/* Vignette — sharper center focus */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse 80% 80% at 50% 40%, transparent 30%, rgba(0,0,0,0.65) 100%)',
        }}
      />

      {/* Grain texture */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />
    </div>
  );
}
