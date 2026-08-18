import React, { useState } from 'react';
import { Perfume, ALL_NOTES, GENDER_LABELS, Gender } from '../types/perfume';
import ImageUpload from './ImageUpload';

interface AdminPerfumeFormProps {
  perfume?: Perfume | null;
  onSubmit: (data: Omit<Perfume, 'id' | 'created_at'>) => Promise<void>;
  onCancel: () => void;
}

const AdminPerfumeForm: React.FC<AdminPerfumeFormProps> = ({
  perfume,
  onSubmit,
  onCancel,
}) => {
  const [name, setName] = useState(perfume?.name || '');
  const [description, setDescription] = useState(perfume?.description || '');
  const [price, setPrice] = useState(perfume?.price.toString() || '');
  const [gender, setGender] = useState<Gender>(perfume?.gender || 'unisex');
  const [notes, setNotes] = useState<string[]>(perfume?.notes || []);
  const [imageUrl, setImageUrl] = useState(perfume?.image_url || '');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const toggleNote = (note: string) => {
    if (notes.includes(note)) {
      setNotes(notes.filter((n) => n !== note));
    } else {
      setNotes([...notes, note]);
    }
  };

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!name.trim()) {
      newErrors.name = 'Название обязательно';
    }

    if (!description.trim()) {
      newErrors.description = 'Описание обязательно';
    }

    const priceNum = parseFloat(price);
    if (!price || isNaN(priceNum) || priceNum <= 0) {
      newErrors.price = 'Цена должна быть числом больше 0';
    }

    if (!gender) {
      newErrors.gender = 'Выберите пол';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    setLoading(true);
    try {
      await onSubmit({
        name: name.trim(),
        description: description.trim(),
        price: parseFloat(price),
        gender,
        notes,
        image_url: imageUrl.trim() || null,
      });
    } catch (err) {
      console.error('Error submitting form:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-6">
      <div className="bg-surface border border-line w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="p-8 md:p-10">
          <h2 className="heading-display text-2xl md:text-3xl text-ink mb-8">
            {perfume ? 'Редактировать парфюм' : 'Добавить парфюм'}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name */}
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-ink mb-2">
                Название *
              </label>
              <input
                type="text"
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={`w-full px-4 py-3 bg-surface border ${
                  errors.name ? 'border-red-500' : 'border-line'
                } text-ink focus:outline-none focus:border-ink transition-colors duration-200`}
                placeholder="Например: Bleu de Chanel"
              />
              {errors.name && (
                <p className="mt-1 text-sm text-red-600">{errors.name}</p>
              )}
            </div>

            {/* Description */}
            <div>
              <label htmlFor="description" className="block text-sm font-medium text-ink mb-2">
                Описание *
              </label>
              <textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={4}
                className={`w-full px-4 py-3 bg-surface border ${
                  errors.description ? 'border-red-500' : 'border-line'
                } text-ink focus:outline-none focus:border-ink transition-colors duration-200 resize-none`}
                placeholder="Краткое описание аромата..."
              />
              {errors.description && (
                <p className="mt-1 text-sm text-red-600">{errors.description}</p>
              )}
            </div>

            {/* Price */}
            <div>
              <label htmlFor="price" className="block text-sm font-medium text-ink mb-2">
                Цена (₸) *
              </label>
              <input
                type="number"
                id="price"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                step="0.01"
                className={`w-full px-4 py-3 bg-surface border ${
                  errors.price ? 'border-red-500' : 'border-line'
                } text-ink focus:outline-none focus:border-ink transition-colors duration-200`}
                placeholder="25000"
              />
              {errors.price && (
                <p className="mt-1 text-sm text-red-600">{errors.price}</p>
              )}
            </div>

            {/* Gender */}
            <div>
              <label htmlFor="gender" className="block text-sm font-medium text-ink mb-2">
                Пол *
              </label>
              <select
                id="gender"
                value={gender}
                onChange={(e) => setGender(e.target.value as Gender)}
                className={`w-full px-4 py-3 bg-surface border ${
                  errors.gender ? 'border-red-500' : 'border-line'
                } text-ink focus:outline-none focus:border-ink transition-colors duration-200`}
              >
                {Object.entries(GENDER_LABELS).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
              {errors.gender && (
                <p className="mt-1 text-sm text-red-600">{errors.gender}</p>
              )}
            </div>

            {/* Notes */}
            <div>
              <label className="block text-sm font-medium text-ink mb-3">
                Ноты аромата
              </label>
              <div className="flex flex-wrap gap-2">
                {ALL_NOTES.map((note) => (
                  <button
                    key={note}
                    type="button"
                    onClick={() => toggleNote(note)}
                    className={`px-4 py-2 text-sm rounded-full transition-all duration-200 ${
                      notes.includes(note)
                        ? 'bg-ink text-inverse-text'
                        : 'bg-surface-soft text-ink-muted hover:text-ink hover:bg-line/50'
                    }`}
                  >
                    {note}
                  </button>
                ))}
              </div>
            </div>

            {/* Image Upload */}
            <ImageUpload
              value={imageUrl || null}
              onChange={(url) => setImageUrl(url || '')}
              error={errors.image}
            />

            {/* Buttons */}
            <div className="flex gap-4 pt-4">
              <button
                type="submit"
                disabled={loading}
                className="flex-1 px-6 py-3.5 bg-ink text-inverse-text text-sm font-medium tracking-wide rounded-full hover:bg-ink/90 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Сохранение...' : perfume ? 'Сохранить' : 'Добавить'}
              </button>
              <button
                type="button"
                onClick={onCancel}
                disabled={loading}
                className="flex-1 px-6 py-3.5 bg-surface-soft text-ink text-sm font-medium tracking-wide rounded-full hover:bg-line/50 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Отмена
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AdminPerfumeForm;
