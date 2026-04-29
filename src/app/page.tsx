'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import ScarcityTicker from '@/components/ScarcityTicker';
import ShopShowcase from '@/components/ShopShowcase';
import DiscordMoat from '@/components/DiscordMoat';
import BeehiivFooter from '@/components/BeehiivFooter';

// SSR-disabled: both use browser APIs (scroll, DOM)
const PreLoader = dynamic(() => import('@/components/PreLoader'), { ssr: false });
const RainyBackground = dynamic(() => import('@/components/RainyBackground'), { ssr: false });

export default function Home() {
  const [ready, setReady] = useState(false);

  return (
    <>
      {/* Preloader — gates content until complete */}
      <PreLoader onComplete={() => setReady(true)} />

      {/* Fixed atmospheric background — always mounted, hidden until ready */}
      {ready && <RainyBackground />}

      {/* 4-step funnel on center axis */}
      <main
        className="relative z-10 min-h-screen flex flex-col items-center"
        style={{
          opacity: ready ? 1 : 0,
          transition: 'opacity 0.7s ease',
        }}
      >
        {/* Step 1 — Shop (Drop 001) */}
        <ShopShowcase />

        {/* Step 2 — Scarcity ticker between shop and village */}
        <ScarcityTicker />

        {/* Step 3 — Discord Moat */}
        <DiscordMoat />

        {/* Step 4 — Beehiiv Footer */}
        <BeehiivFooter />
      </main>
    </>
  );
}
