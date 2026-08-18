import React, { Suspense, lazy } from 'react';

const HeroScene = lazy(() => import('./HeroScene'));

// Static fallback for reduced motion or while loading
const StaticFallback: React.FC = () => (
  <div className="absolute inset-0 overflow-hidden">
    <div className="w-full h-full bg-surface-soft">
      {/* Subtle gradient shapes as static fallback */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[70%] rounded-full bg-gradient-to-br from-white via-[#F0EFED] to-[#E8E6E2] opacity-60 blur-2xl" />
      <div className="absolute top-[40%] left-[45%] w-[30%] h-[40%] rounded-full bg-white/40 blur-xl" />
    </div>
  </div>
);

const HeroSceneLazy: React.FC = () => {
  return (
    <Suspense fallback={<StaticFallback />}>
      <HeroScene />
    </Suspense>
  );
};

export default HeroSceneLazy;
