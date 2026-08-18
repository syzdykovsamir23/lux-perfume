import React from 'react';
import { Perfume, GENDER_LABELS } from '../types/perfume';

interface PerfumeCardProps {
  perfume: Perfume;
}

const PerfumeCard: React.FC<PerfumeCardProps> = ({ perfume }) => {
  const visibleNotes = perfume.notes.slice(0, 3);
  const extraNotesCount = perfume.notes.length - 3;

  return (
    <article className="group cursor-pointer">
      {/* Image */}
      <div className="aspect-square bg-surface-soft border border-line mb-4 overflow-hidden transition-all duration-300 group-hover:border-ink/20 relative">
        {perfume.image_url ? (
          <img
            src={perfume.image_url}
            alt={perfume.name}
            loading="lazy"
            width="400"
            height="400"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <div className="w-20 h-20 border border-line rounded-full flex items-center justify-center">
              <div className="w-12 h-12 bg-line/30 rounded-full" />
            </div>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="space-y-2">
        {/* Gender tag */}
        <span className="inline-block px-3 py-1 text-xs bg-surface-soft text-ink-muted rounded-full">
          {GENDER_LABELS[perfume.gender]}
        </span>

        {/* Name */}
        <h3 className="font-serif text-base md:text-lg text-ink mb-1 transition-colors duration-200 group-hover:text-ink-muted">
          {perfume.name}
        </h3>

        {/* Price */}
        <p className="text-sm font-medium text-ink">
          {perfume.price.toLocaleString('ru-RU')} ₸
        </p>

        {/* Description */}
        <p className="body-refined text-xs text-ink-muted line-clamp-2 leading-relaxed">
          {perfume.description}
        </p>

        {/* Notes */}
        <div className="flex flex-wrap gap-1 pt-2">
          {visibleNotes.map((note, index) => (
            <span
              key={index}
              className="px-2 py-0.5 text-[0.65rem] bg-surface-soft text-ink-muted rounded"
            >
              {note}
            </span>
          ))}
          {extraNotesCount > 0 && (
            <span className="px-2 py-0.5 text-[0.65rem] bg-surface-soft text-ink-muted rounded">
              +{extraNotesCount}
            </span>
          )}
        </div>
      </div>
    </article>
  );
};

export default PerfumeCard;
