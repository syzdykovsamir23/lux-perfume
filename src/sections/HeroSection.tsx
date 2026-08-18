import React, { lazy, Suspense } from 'react';
import ScrollReveal from '../components/ScrollReveal';

const HeroSceneLazy = lazy(() => import('../components/HeroSceneLazy'));

const HeroSection: React.FC = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-surface-soft"
    >
      {/* 3D Background — lazy loaded */}
      <Suspense
        fallback={
          <div className="absolute inset-0 bg-surface-soft" />
        }
      >
        <HeroSceneLazy />
      </Suspense>

      {/* Content overlay */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <ScrollReveal>
          <p className="caption mb-8">Парфюмерия мировых брендов</p>
        </ScrollReveal>
        <ScrollReveal delay={100}>
          <h1 className="heading-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-ink mb-8">
            7212 LUX PARFUME
          </h1>
        </ScrollReveal>
        <ScrollReveal delay={200}>
          <p className="heading-editorial text-xl sm:text-2xl md:text-3xl text-ink mb-6 italic">
            Ароматы, которые создают впечатление.
          </p>
        </ScrollReveal>
        <ScrollReveal delay={300}>
          <p className="body-refined text-ink-muted text-base md:text-lg max-w-2xl mx-auto mb-12">
            Добро пожаловать в 7212 LUX PARFUME — магазин парфюмерии, где собрана коллекция ароматов мировых брендов для женщин и мужчин. У нас вы можете приобрести оригинальные полноразмерные парфюмы, выбрать аромат на распив или разлив, а также подобрать красивый подарочный бокс для себя или близкого человека.
          </p>
        </ScrollReveal>
        <ScrollReveal delay={400}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => {
                const el = document.getElementById('catalog');
                if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className="px-8 py-3.5 bg-ink text-inverse-text text-sm font-medium tracking-wide rounded-full hover:bg-ink/90 transition-all duration-300 hover:scale-105"
            >
              Смотреть каталог
            </button>
          </div>
        </ScrollReveal>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <div className="flex flex-col items-center gap-2">
          <span className="caption text-[0.6rem]">Scroll</span>
          <div className="w-px h-8 bg-line animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
