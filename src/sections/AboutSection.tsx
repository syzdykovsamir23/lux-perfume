import React from 'react';
import ScrollReveal from '../components/ScrollReveal';
import FormatTabs from '../components/FormatTabs';

const AboutSection: React.FC = () => {
  return (
    <section id="about" className="relative bg-surface pt-32 pb-24 md:pt-40 md:pb-32 lg:pt-48 lg:pb-40">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        {/* Section label */}
        <ScrollReveal>
          <p className="caption mb-8">О нас</p>
        </ScrollReveal>

        {/* Divider */}
        <div className="divider mb-12 md:mb-16" />

        {/* Content area */}
        <div>
          <ScrollReveal>
            <h2 className="heading-display text-3xl md:text-4xl lg:text-5xl text-ink mb-10">
              О НАС
            </h2>
          </ScrollReveal>
          
          <ScrollReveal delay={100}>
            <p className="body-refined text-ink-muted text-base md:text-lg mb-10 leading-relaxed max-w-4xl">
              7212 LUX PARFUME — это место для тех, кто любит качественную и красивую парфюмерию. Мы предлагаем ароматы различных направлений и на любой случай: для повседневного использования, работы, свиданий, особых мероприятий и в качестве подарка.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={150}>
            <h3 className="font-serif text-xl md:text-2xl text-ink mb-6">
              В нашем ассортименте:
            </h3>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <ul className="space-y-3 mb-12">
              <li className="flex items-start gap-3 text-ink-muted body-refined text-base md:text-lg">
                <span className="text-ink mt-0.5">—</span>
                <span>Оригинальные полноразмерные парфюмы</span>
              </li>
              <li className="flex items-start gap-3 text-ink-muted body-refined text-base md:text-lg">
                <span className="text-ink mt-0.5">—</span>
                <span>Парфюмерия на распив</span>
              </li>
              <li className="flex items-start gap-3 text-ink-muted body-refined text-base md:text-lg">
                <span className="text-ink mt-0.5">—</span>
                <span>Парфюмерия на разлив</span>
              </li>
              <li className="flex items-start gap-3 text-ink-muted body-refined text-base md:text-lg">
                <span className="text-ink mt-0.5">—</span>
                <span>Мужские, женские и унисекс-ароматы</span>
              </li>
              <li className="flex items-start gap-3 text-ink-muted body-refined text-base md:text-lg">
                <span className="text-ink mt-0.5">—</span>
                <span>Подарочные боксы</span>
              </li>
              <li className="flex items-start gap-3 text-ink-muted body-refined text-base md:text-lg">
                <span className="text-ink mt-0.5">—</span>
                <span>Ароматы мировых брендов</span>
              </li>
            </ul>
          </ScrollReveal>

          <ScrollReveal delay={250}>
            <p className="font-sans text-sm md:text-base font-light tracking-[0.15em] text-ink-muted uppercase">
              Парфюмерная продукция представлена производством из Франции, Англии и Швеции.
            </p>
          </ScrollReveal>
        </div>

        {/* Format tabs */}
        <FormatTabs />
      </div>
    </section>
  );
};

export default AboutSection;
