import React, { useState } from 'react';
import ScrollReveal from './ScrollReveal';

interface TabContent {
  id: string;
  label: string;
  title: string;
  description: string;
  cards: {
    title: string;
    text: string;
  }[];
  footer: string;
}

const TABS: TabContent[] = [
  {
    id: 'raspiv',
    label: 'На распив',
    title: 'НА РАСПИВ',
    description:
      'Хотите попробовать аромат перед покупкой полноразмерного флакона? Выбирайте парфюм на распив — удобный формат для знакомства с оригинальным ароматом и формирования собственной коллекции.',
    cards: [
      {
        title: 'Мужские ароматы',
        text: 'Актуальная коллекция мужской парфюмерии.',
      },
      {
        title: 'Женские ароматы',
        text: 'Элегантные, нежные, яркие и притягательные композиции для женщин.',
      },
      {
        title: 'Унисекс',
        text: 'Ароматы, которые подходят как мужчинам, так и женщинам.',
      },
    ],
    footer: 'Выберите аромат, который хочется носить каждый день.',
  },
  {
    id: 'razliv',
    label: 'На разлив',
    title: 'НА РАЗЛИВ',
    description:
      'Для тех, кто хочет красивый аромат по доступной цене, у нас представлен парфюм на разлив.',
    cards: [
      {
        title: 'Мужские',
        text: 'Яркие, стильные и мужественные ароматы.',
      },
      {
        title: 'Женские',
        text: 'Нежные, чувственные, сладкие, свежие и элегантные композиции.',
      },
      {
        title: 'Унисекс',
        text: 'Универсальные ароматы для него и для неё.',
      },
    ],
    footer: 'Большой выбор ароматов — выбирайте свой.',
  },
  {
    id: 'original',
    label: 'Оригинальные',
    title: 'Полноразмерные оригинальные парфюмы',
    description:
      'Для тех, кто уже нашёл свой идеальный аромат, мы предлагаем полноразмерные оригинальные парфюмы мировых брендов. Выбирайте любимый аромат в оригинальном флаконе и наслаждайтесь им каждый день.',
    cards: [],
    footer: '',
  },
];

const FormatTabs: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);
  const currentTab = TABS[activeTab];

  return (
    <div className="mt-24 md:mt-32">
      <ScrollReveal>
        <div className="divider mb-16 md:mb-20" />
      </ScrollReveal>

      {/* Tab buttons */}
      <ScrollReveal>
        <div className="flex flex-wrap gap-2 md:gap-3 mb-12 md:mb-16">
          {TABS.map((tab, index) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(index)}
              className={`min-h-[44px] px-6 py-3 text-sm font-medium tracking-wide rounded-full transition-all duration-300 ${
                activeTab === index
                  ? 'bg-ink text-inverse-text'
                  : 'bg-surface-soft text-ink-muted hover:text-ink hover:bg-line/50'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </ScrollReveal>

      {/* Tab content with fade/slide transition */}
      <div className="relative min-h-[500px]">
        {TABS.map((tab, index) => (
          <div
            key={tab.id}
            className={`transition-all duration-500 ease-in-out ${
              activeTab === index
                ? 'opacity-100 translate-y-0 relative'
                : 'opacity-0 translate-y-4 absolute inset-0 pointer-events-none'
            }`}
          >
            {/* Title */}
            <h3 className="heading-display text-2xl md:text-3xl lg:text-4xl text-ink mb-8">
              {tab.title}
            </h3>

            {/* Description */}
            <p className="body-refined text-ink-muted text-base md:text-lg mb-12 max-w-3xl leading-relaxed">
              {tab.description}
            </p>

            {/* Cards grid */}
            {tab.cards.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-12">
                {tab.cards.map((card, cardIndex) => (
                  <div
                    key={cardIndex}
                    className="bg-surface-soft border border-line p-8 hover:border-ink/20 transition-all duration-300 group"
                  >
                    <h4 className="font-serif text-lg md:text-xl text-ink mb-3 group-hover:text-ink-muted transition-colors duration-200">
                      {card.title}
                    </h4>
                    <p className="body-refined text-sm md:text-base text-ink-muted leading-relaxed">
                      {card.text}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {/* Footer line */}
            {tab.footer && (
              <p className="font-sans text-sm md:text-base font-light tracking-wide text-ink-muted italic">
                {tab.footer}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default FormatTabs;
