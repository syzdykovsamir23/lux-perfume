import React from 'react';
import Logo from './Logo';

const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-surface border-t border-line">
      <div className="max-w-6xl mx-auto px-6 md:px-12 py-12 md:py-16">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <Logo size="sm" />

          <div className="flex flex-wrap gap-x-8 gap-y-2 text-xs text-ink-muted">
            <span>Казахстан</span>
            <span className="hidden sm:inline">·</span>
            <span>Доставка по всему Казахстану</span>
          </div>
        </div>

        <div className="divider my-8" />

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[0.7rem] text-ink-muted">
          <span>© {year} 7212 LUX PARFUME. Все права защищены.</span>
          <div className="flex gap-6">
            <button className="hover:text-ink transition-colors duration-200">
              Политика конфиденциальности
            </button>
            <button className="hover:text-ink transition-colors duration-200">
              Оферта
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
