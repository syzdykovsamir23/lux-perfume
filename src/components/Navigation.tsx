import React, { useEffect, useState, useCallback } from 'react';
import { Menu, X } from 'lucide-react';
import Logo from './Logo';

const NAV_ITEMS = [
  { id: 'hero', label: 'Главная' },
  { id: 'about', label: 'О нас' },
  { id: 'catalog', label: 'Каталог' },
  { id: 'boxes', label: 'Боксы' },
  { id: 'promo', label: 'Акции' },
  { id: 'contacts', label: 'Контакты' },
];

const Navigation: React.FC = () => {
  const [active, setActive] = useState('hero');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Track scroll position for active section
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = NAV_ITEMS.map((item) => ({
        id: item.id,
        el: document.getElementById(item.id),
      }));

      let current = 'hero';
      for (const section of sections) {
        if (section.el) {
          const rect = section.el.getBoundingClientRect();
          if (rect.top <= 120) {
            current = section.id;
          }
        }
      }
      setActive(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setMobileOpen(false);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      {/* Floating pill navigation */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 flex justify-center transition-all duration-300 ${
          scrolled ? 'pt-3' : 'pt-5'
        }`}
      >
        <nav
          className={`flex items-center justify-between px-5 md:px-8 py-2.5 rounded-full transition-all duration-300 ${
            scrolled
              ? 'bg-white/80 backdrop-blur-xl shadow-[0_1px_0_0_rgba(0,0,0,0.04),0_4px_24px_-4px_rgba(0,0,0,0.06)]'
              : 'bg-white/50 backdrop-blur-md'
          } mx-4 md:mx-8 max-w-5xl w-full`}
        >
          {/* Logo */}
          <button
            onClick={() => scrollTo('hero')}
            className="flex-shrink-0 hover:opacity-70 transition-opacity duration-200"
            aria-label="На главную"
          >
            <Logo size="sm" />
          </button>

          {/* Desktop nav items */}
          <ul className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => scrollTo(item.id)}
                  className={`px-3.5 py-1.5 rounded-full text-[0.8rem] font-medium tracking-wide transition-all duration-200 ${
                    active === item.id
                      ? 'bg-ink text-inverse-text'
                      : 'text-ink-muted hover:text-ink hover:bg-surface-soft'
                  }`}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>

          {/* Mobile burger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 -mr-2 text-ink hover:text-ink-muted transition-colors duration-200"
            aria-label={mobileOpen ? 'Закрыть меню' : 'Открыть меню'}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>
      </header>

      {/* Mobile overlay menu */}
      <div
        className={`fixed inset-0 z-40 transition-all duration-300 md:hidden ${
          mobileOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-white/95 backdrop-blur-xl"
          onClick={() => setMobileOpen(false)}
        />

        {/* Menu items */}
        <nav className="relative flex flex-col items-center justify-center h-full gap-2">
          {NAV_ITEMS.map((item, i) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className={`text-2xl font-serif tracking-[0.06em] uppercase py-3 px-6 transition-all duration-300 ${
                active === item.id ? 'text-ink' : 'text-ink-muted'
              }`}
              style={{
                transitionDelay: mobileOpen ? `${i * 50}ms` : '0ms',
                opacity: mobileOpen ? 1 : 0,
                transform: mobileOpen ? 'translateY(0)' : 'translateY(12px)',
              }}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </div>
    </>
  );
};

export default Navigation;
