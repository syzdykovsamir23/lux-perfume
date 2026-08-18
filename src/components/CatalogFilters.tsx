import React from 'react';
import { X } from 'lucide-react';

interface CatalogFiltersProps {
  selectedNotes: string[];
  selectedGenders: string[];
  onNotesChange: (notes: string[]) => void;
  onGendersChange: (genders: string[]) => void;
  onReset: () => void;
  resultCount: number;
  allNotes: string[];
  allGenders: { value: string; label: string }[];
}

const CatalogFilters: React.FC<CatalogFiltersProps> = ({
  selectedNotes,
  selectedGenders,
  onNotesChange,
  onGendersChange,
  onReset,
  resultCount,
  allNotes,
  allGenders,
}) => {
  const toggleNote = (note: string) => {
    if (selectedNotes.includes(note)) {
      onNotesChange(selectedNotes.filter((n) => n !== note));
    } else {
      onNotesChange([...selectedNotes, note]);
    }
  };

  const toggleGender = (gender: string) => {
    if (selectedGenders.includes(gender)) {
      onGendersChange(selectedGenders.filter((g) => g !== gender));
    } else {
      onGendersChange([...selectedGenders, gender]);
    }
  };

  const hasFilters = selectedNotes.length > 0 || selectedGenders.length > 0;

  return (
    <div className="mb-12 md:mb-16">
      {/* Result count */}
      <div className="flex items-center justify-between mb-8">
        <p className="body-refined text-ink-muted text-base">
          Найдено: <span className="text-ink font-medium">{resultCount}</span>
        </p>
        {hasFilters && (
          <button
            onClick={onReset}
            className="flex items-center gap-2 text-sm text-ink-muted hover:text-ink transition-colors duration-200"
          >
            <X size={16} />
            Сбросить фильтры
          </button>
        )}
      </div>

      {/* Notes filter */}
      <div className="mb-8">
        <h3 className="font-sans text-sm font-medium text-ink mb-4 tracking-wide">
          Ноты аромата
        </h3>
        <div className="flex flex-wrap gap-2">
          {allNotes.map((note) => (
            <button
              key={note}
              onClick={() => toggleNote(note)}
              className={`min-h-[44px] px-4 py-2 text-sm rounded-full transition-all duration-200 ${
                selectedNotes.includes(note)
                  ? 'bg-ink text-inverse-text'
                  : 'bg-white text-ink-muted border border-[#D1D5DB] hover:border-[#9CA3AF] hover:text-ink'
              }`}
            >
              {note}
            </button>
          ))}
        </div>
      </div>

      {/* Gender filter */}
      <div>
        <h3 className="font-sans text-sm font-medium text-ink mb-4 tracking-wide">
          Пол
        </h3>
        <div className="flex flex-wrap gap-2">
          {allGenders.map((gender) => (
            <button
              key={gender.value}
              onClick={() => toggleGender(gender.value)}
              className={`min-h-[44px] px-4 py-2 text-sm rounded-full transition-all duration-200 ${
                selectedGenders.includes(gender.value)
                  ? 'bg-ink text-inverse-text'
                  : 'bg-white text-ink-muted border border-[#D1D5DB] hover:border-[#9CA3AF] hover:text-ink'
              }`}
            >
              {gender.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CatalogFilters;
