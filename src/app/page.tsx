'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import ScarcityTicker from '@/components/ScarcityTicker';
import ShopShowcase from '@/components/ShopShowcase';
import DiscordMoat from '@/components/DiscordMoat';
import BeehiivFooter from '@/components/BeehiivFooter';

// SSR disabled — both components rely on browser APIs
const CinematicPreLoader = dynamic(() => import('@/components/CinematicPreLoader'), { ssr: false });
const RainyBackground   = dynamic(() => import('@/components/RainyBackground'),    { ssr: false });

export default function Home() {
  const [ready, setReady] = useState(false);

  return (
    <>
      {/* Cinematic gate — blocks page until preloader completes */}
      <CinematicPreLoader onComplete={() => setReady(true)} />

      {/* Fixed ambient background — WTC aerial video + rain overlay */}
      {ready && <RainyBackground />}

      {/*
       * 4-step funnel on the center axis:
       * Shop → Scarcity ticker → Discord → Beehiiv
       */}
      <main
        className="relative z-10 min-h-screen flex flex-col items-center w-full"
        style={{ opacity: ready ? 1 : 0, transition: 'opacity 0.7s ease' }}
      >
        <ShopShowcase />
        <ScarcityTicker />
        <DiscordMoat />
        <BeehiivFooter />
      </main>
    </>
  );
}
