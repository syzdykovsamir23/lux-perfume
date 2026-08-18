import React, { useEffect, useState, useMemo } from 'react';
import ScrollReveal from '../components/ScrollReveal';
import CatalogFilters from '../components/CatalogFilters';
import PerfumeCard from '../components/PerfumeCard';
import { supabase } from '../lib/supabase';
import { Perfume, ALL_NOTES, ALL_GENDERS, GENDER_LABELS } from '../types/perfume';

const CatalogSection: React.FC = () => {
  const [perfumes, setPerfumes] = useState<Perfume[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedNotes, setSelectedNotes] = useState<string[]>([]);
  const [selectedGenders, setSelectedGenders] = useState<string[]>([]);

  // Fetch perfumes from Supabase
  useEffect(() => {
    const fetchPerfumes = async () => {
      try {
        const { data, error } = await supabase
          .from('perfumes')
          .select('*')
          .order('created_at', { ascending: false });

        if (error) throw error;
        setPerfumes(data || []);
      } catch (error) {
        console.error('Error fetching perfumes:', error);
        setPerfumes([]);
      } finally {
        setLoading(false);
      }
    };

    fetchPerfumes();
  }, []);

  // Filter perfumes
  const filteredPerfumes = useMemo(() => {
    return perfumes.filter((perfume) => {
      // Filter by gender (OR logic)
      if (selectedGenders.length > 0) {
        if (!selectedGenders.includes(perfume.gender)) {
          return false;
        }
      }

      // Filter by notes (OR logic - match if at least one note matches)
      if (selectedNotes.length > 0) {
        const hasMatchingNote = perfume.notes.some((note) =>
          selectedNotes.includes(note)
        );
        if (!hasMatchingNote) {
          return false;
        }
      }

      return true;
    });
  }, [perfumes, selectedNotes, selectedGenders]);

  const handleReset = () => {
    setSelectedNotes([]);
    setSelectedGenders([]);
  };

  const genderOptions = ALL_GENDERS.map((g) => ({
    value: g,
    label: GENDER_LABELS[g],
  }));

  return (
    <section id="catalog" className="relative bg-surface-soft pt-32 pb-24 md:pt-40 md:pb-32 lg:pt-48 lg:pb-40">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section label */}
        <ScrollReveal>
          <p className="caption mb-8">Каталог</p>
        </ScrollReveal>

        {/* Divider */}
        <div className="divider mb-12 md:mb-16" />

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12 md:mb-16">
          <ScrollReveal>
            <h2 className="heading-editorial text-3xl md:text-4xl lg:text-5xl text-ink">
              Каталог ароматов
            </h2>
          </ScrollReveal>
        </div>

        {/* Filters */}
        <ScrollReveal delay={100}>
          <CatalogFilters
            selectedNotes={selectedNotes}
            selectedGenders={selectedGenders}
            onNotesChange={setSelectedNotes}
            onGendersChange={setSelectedGenders}
            onReset={handleReset}
            resultCount={filteredPerfumes.length}
            allNotes={ALL_NOTES}
            allGenders={genderOptions}
          />
        </ScrollReveal>

        {/* Loading state */}
        {loading && (
          <div className="flex items-center justify-center py-20">
            <div className="w-8 h-8 border-2 border-line border-t-ink rounded-full animate-spin" />
          </div>
        )}

        {/* Empty state */}
        {!loading && filteredPerfumes.length === 0 && (
          <ScrollReveal>
            <div className="text-center py-20">
              <p className="body-refined text-ink-muted text-lg mb-6">
                По выбранным фильтрам ничего не найдено
              </p>
              <button
                onClick={handleReset}
                className="px-6 py-3 bg-ink text-inverse-text text-sm font-medium tracking-wide rounded-full hover:bg-ink/90 transition-all duration-300"
              >
                Сбросить фильтры
              </button>
            </div>
          </ScrollReveal>
        )}

        {/* Product grid */}
        {!loading && filteredPerfumes.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-12">
            {filteredPerfumes.map((perfume, index) => (
              <ScrollReveal key={perfume.id} delay={index * 40}>
                <PerfumeCard perfume={perfume} />
              </ScrollReveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default CatalogSection;
