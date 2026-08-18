import React from 'react';
import ScrollReveal from '../components/ScrollReveal';
import { Phone, MessageCircle, Instagram } from 'lucide-react';

const ContactsSection: React.FC = () => {
  return (
    <section id="contacts" className="relative bg-surface-soft pt-32 pb-24 md:pt-40 md:pb-32 lg:pt-48 lg:pb-40">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        {/* Section label */}
        <ScrollReveal>
          <p className="caption mb-8">Контакты</p>
        </ScrollReveal>

        {/* Divider */}
        <div className="divider mb-12 md:mb-16" />

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-5">
            <ScrollReveal>
              <h2 className="heading-display text-3xl md:text-4xl lg:text-5xl text-ink mb-10">
                7212 LUX PARFUME
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={100}>
              <div className="space-y-8 mb-12">
                {/* Addresses */}
                <div>
                  <h3 className="font-serif text-lg md:text-xl text-ink mb-3">
                    ТД «Алтын Арба»
                  </h3>
                  <p className="body-refined text-ink-muted text-base">
                    1 этаж, острова O-6 и Z-3
                  </p>
                </div>

                <div>
                  <h3 className="font-serif text-lg md:text-xl text-ink mb-3">
                    ТД Global City
                  </h3>
                  <p className="body-refined text-ink-muted text-base">
                    2 этаж
                  </p>
                </div>

                {/* Phone */}
                <div>
                  <h3 className="font-serif text-lg md:text-xl text-ink mb-3 flex items-center gap-2">
                    <Phone size={18} className="text-ink-muted" />
                    Телефон
                  </h3>
                  <div className="space-y-2">
                    <a
                      href="tel:+77000721200"
                      className="block body-refined text-ink-muted text-base hover:text-ink transition-colors duration-200"
                    >
                      +7 700 072 1200
                    </a>
                    <a
                      href="tel:+77052335274"
                      className="block body-refined text-ink-muted text-base hover:text-ink transition-colors duration-200"
                    >
                      +7 705 233 5274
                    </a>
                  </div>
                </div>

                {/* WhatsApp */}
                <div>
                  <h3 className="font-serif text-lg md:text-xl text-ink mb-3 flex items-center gap-2">
                    <MessageCircle size={18} className="text-ink-muted" />
                    WhatsApp
                  </h3>
                  <div className="space-y-2">
                    <a
                      href="https://wa.me/77000721200"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block body-refined text-ink-muted text-base hover:text-ink transition-colors duration-200"
                    >
                      +7 700 072 1200
                    </a>
                    <a
                      href="https://wa.me/77052335274"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block body-refined text-ink-muted text-base hover:text-ink transition-colors duration-200"
                    >
                      +7 705 233 5274
                    </a>
                  </div>
                </div>

                {/* Instagram */}
                <div>
                  <h3 className="font-serif text-lg md:text-xl text-ink mb-3 flex items-center gap-2">
                    <Instagram size={18} className="text-ink-muted" />
                    Instagram
                  </h3>
                  <a
                    href="https://www.instagram.com/7212_lux.parfume?igsh=MTgwNHV4OTIxejluZA==&igsi=MTgwNHV4OTIxejluZA=="
                    target="_blank"
                    rel="noopener noreferrer"
                    className="body-refined text-ink-muted text-base hover:text-ink transition-colors duration-200"
                  >
                    @7212_LUX.PARFUME
                  </a>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={150}>
              <p className="body-refined text-ink-muted text-base md:text-lg leading-relaxed mb-12">
                Мы поможем подобрать аромат. Если вы не знаете, какой аромат выбрать — обратитесь к нашим консультантам. Мы поможем подобрать парфюм с учётом ваших предпочтений, характера и случая.
              </p>
            </ScrollReveal>
          </div>

          <div className="lg:col-span-7">
            <ScrollReveal delay={200}>
              <div className="bg-surface border border-line p-8 md:p-12">
                <p className="heading-editorial text-2xl md:text-3xl lg:text-4xl text-ink italic leading-tight text-center">
                  7212 LUX PARFUME — найди аромат, который говорит за тебя.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactsSection;
