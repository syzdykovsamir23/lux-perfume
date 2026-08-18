import React from 'react';
import ScrollReveal from '../components/ScrollReveal';

const BoxesSection: React.FC = () => {
  const recipientTags = [
    'Женщины',
    'Мужчины',
    'Пары',
    'Друга или подруги',
    'Коллеги',
    'Любимого человека',
  ];

  return (
    <section id="boxes" className="relative bg-surface pt-32 pb-24 md:pt-40 md:pb-32 lg:pt-48 lg:pb-40">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        {/* Section label */}
        <ScrollReveal>
          <p className="caption mb-8">Боксы</p>
        </ScrollReveal>

        {/* Divider */}
        <div className="divider mb-12 md:mb-16" />

        {/* Header */}
        <ScrollReveal>
          <h2 className="heading-display text-3xl md:text-4xl lg:text-5xl text-ink mb-6">
            ПОДАРОЧНЫЕ БОКСЫ
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <h3 className="heading-editorial text-xl md:text-2xl lg:text-3xl text-ink italic mb-10">
            Подарок, который запомнится
          </h3>
        </ScrollReveal>

        <ScrollReveal delay={150}>
          <p className="body-refined text-ink-muted text-base md:text-lg mb-12 max-w-3xl leading-relaxed">
            Не знаете, что подарить? Мы собрали красивые подарочные боксы с парфюмерией, которые подойдут для дня рождения, годовщины, праздника или просто как приятный подарок без повода.
          </p>
        </ScrollReveal>

        {/* Recipient tags */}
        <ScrollReveal delay={200}>
          <div className="mb-12">
            <p className="font-sans text-sm font-medium text-ink mb-5 tracking-wide">
              Можно подобрать вариант для:
            </p>
            <div className="flex flex-wrap gap-3">
              {recipientTags.map((tag, index) => (
                <span
                  key={index}
                  className="px-5 py-2.5 bg-surface-soft border border-line text-sm text-ink-muted hover:border-ink/20 hover:text-ink transition-all duration-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* Accent line */}
        <ScrollReveal delay={250}>
          <p className="font-sans text-base md:text-lg font-light tracking-wide text-ink italic">
            Красивый аромат + красивое оформление = идеальный подарок.
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default BoxesSection;
