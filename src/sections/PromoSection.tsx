import React from 'react';
import ScrollReveal from '../components/ScrollReveal';

const PromoSection: React.FC = () => {
  return (
    <section id="promo" className="relative bg-inverse-bg pt-32 pb-24 md:pt-40 md:pb-32 lg:pt-48 lg:pb-40">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        {/* Section label */}
        <ScrollReveal>
          <p className="caption text-white/40 mb-8">Акции</p>
        </ScrollReveal>

        {/* Divider */}
        <div className="h-px bg-white/10 mb-12 md:mb-16" />

        {/* Header */}
        <ScrollReveal>
          <h2 className="heading-display text-3xl md:text-4xl lg:text-5xl text-inverse-text mb-16">
            АКЦИИ. Выгодные предложения от 7212 LUX PARFUME
          </h2>
        </ScrollReveal>

        {/* Promo cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-16">
          <ScrollReveal delay={100}>
            <article className="border border-white/20 p-10 md:p-12 hover:border-white/40 transition-all duration-300 group">
              <div className="mb-6">
                <span className="heading-display text-5xl md:text-6xl lg:text-7xl text-inverse-text group-hover:text-white/80 transition-colors duration-300">
                  2+1
                </span>
              </div>
              <p className="body-refined text-base md:text-lg text-white/70 leading-relaxed">
                Выберите три аромата — третий в подарок.
              </p>
            </article>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <article className="border border-white/20 p-10 md:p-12 hover:border-white/40 transition-all duration-300 group">
              <div className="mb-6">
                <span className="heading-display text-4xl md:text-5xl lg:text-6xl text-inverse-text group-hover:text-white/80 transition-colors duration-300">
                  −20% от 20 мл
                </span>
              </div>
              <p className="body-refined text-base md:text-lg text-white/70 leading-relaxed">
                При покупке парфюмерии от 20 мл — скидка 20%.
              </p>
            </article>
          </ScrollReveal>
        </div>

        {/* Footer line */}
        <ScrollReveal delay={300}>
          <p className="body-refined text-white/60 text-base md:text-lg italic">
            Следите за нашими акциями и выбирайте любимые ароматы ещё выгоднее.
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default PromoSection;
