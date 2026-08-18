import React from 'react';
import ScrollReveal from '../components/ScrollReveal';

const BrandStorySection: React.FC = () => {
  return (
    <section className="relative bg-surface-soft py-24 md:py-32 lg:py-40 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section label */}
        <ScrollReveal>
          <p className="caption mb-8">Наша история</p>
        </ScrollReveal>

        {/* Divider */}
        <div className="divider mb-12 md:mb-16" />

        {/* Large 7212 graphic accent */}
        <ScrollReveal>
          <div className="mb-16 md:mb-20">
            <span className="heading-display text-[8rem] sm:text-[12rem] md:text-[16rem] lg:text-[20rem] xl:text-[24rem] text-line leading-none select-none block text-center">
              7212
            </span>
          </div>
        </ScrollReveal>

        {/* Content */}
        <div className="max-w-4xl mx-auto">
          <ScrollReveal>
            <h2 className="heading-display text-3xl md:text-4xl lg:text-5xl text-ink mb-10 text-center">
              ПОЧЕМУ 7212 LUX PARFUME
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <div className="body-refined text-ink-muted text-base md:text-lg lg:text-xl leading-relaxed space-y-6 mb-16">
              <p>
                7212 — это не просто название. Это часть нашей истории.
              </p>
              <p>
                7212 — телефонный код Караганды, города, с которым связаны наши корни, наша команда и наше дело. Мы выбрали это число как символ родного города и сделали его частью нашего бренда.
              </p>
              <p>
                LUX — от слова Luxury, что означает роскошь, стиль и особое отношение к деталям.
              </p>
              <p>
                PARFUME — наша любовь к миру ароматов.
              </p>
              <p>
                Так появился бренд 7212 LUX PARFUME — парфюмерия, вдохновлённая Карагандой и созданная для людей, которые ценят качество, стиль и индивидуальность.
              </p>
              <p>
                Для нас аромат — это больше, чем просто парфюм. Это настроение, характер, воспоминание и первое впечатление.
              </p>
            </div>
          </ScrollReveal>

          {/* Large quote */}
          <ScrollReveal delay={200}>
            <blockquote className="text-center py-12 md:py-16">
              <div className="divider mb-10" />
              <p className="heading-editorial text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-ink italic leading-tight">
                7212 LUX PARFUME — аромат с характером.
                <br />
                История, которую хочется носить.
              </p>
              <div className="divider mt-10" />
            </blockquote>
          </ScrollReveal>
        </div>
      </div>

      {/* Decorative background element */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] rounded-full blur-3xl pointer-events-none opacity-30"
        style={{
          background: 'radial-gradient(circle, rgba(232, 230, 226, 0.4) 0%, transparent 70%)',
        }}
      />
    </section>
  );
};

export default BrandStorySection;
