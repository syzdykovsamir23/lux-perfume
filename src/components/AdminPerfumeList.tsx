import React, { useState } from 'react';
import { Edit2, Trash2 } from 'lucide-react';
import { Perfume, GENDER_LABELS } from '../types/perfume';

interface AdminPerfumeListProps {
  perfumes: Perfume[];
  onEdit: (perfume: Perfume) => void;
  onDelete: (id: string) => Promise<void>;
}

const AdminPerfumeList: React.FC<AdminPerfumeListProps> = ({
  perfumes,
  onEdit,
  onDelete,
}) => {
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [deleting, setDeleting] = useState<string | null>(null);

  const handleDelete = async (id: string) => {
    setDeleting(id);
    try {
      await onDelete(id);
    } finally {
      setDeleting(null);
      setDeleteConfirm(null);
    }
  };

  if (perfumes.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="body-refined text-ink-muted text-lg">
          Парфюмы не найдены. Добавьте первый парфюм.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {perfumes.map((perfume) => (
        <div
          key={perfume.id}
          className="bg-surface-soft border border-line p-6 hover:border-ink/20 transition-all duration-200"
        >
          <div className="flex flex-col md:flex-row md:items-start gap-4">
            {/* Image */}
            <div className="w-20 h-20 flex-shrink-0 bg-surface border border-line overflow-hidden">
              {perfume.image_url ? (
                <img
                  src={perfume.image_url}
                  alt={perfume.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <div className="w-8 h-8 border border-line rounded-full" />
                </div>
              )}
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-4 mb-2">
                <div className="flex-1 min-w-0">
                  <h3 className="font-serif text-lg text-ink mb-1 truncate">
                    {perfume.name}
                  </h3>
                  <p className="text-sm text-ink-muted mb-2">
                    {perfume.price.toLocaleString('ru-RU')} ₸
                  </p>
                </div>
                <span className="px-3 py-1 text-xs bg-surface text-ink-muted rounded-full flex-shrink-0">
                  {GENDER_LABELS[perfume.gender]}
                </span>
              </div>

              <p className="body-refined text-sm text-ink-muted line-clamp-2 mb-3">
                {perfume.description}
              </p>

              {/* Notes */}
              {perfume.notes.length > 0 && (
                <div className="flex flex-wrap gap-1 mb-3">
                  {perfume.notes.slice(0, 5).map((note, index) => (
                    <span
                      key={index}
                      className="px-2 py-0.5 text-[0.65rem] bg-surface text-ink-muted rounded"
                    >
                      {note}
                    </span>
                  ))}
                  {perfume.notes.length > 5 && (
                    <span className="px-2 py-0.5 text-[0.65rem] bg-surface text-ink-muted rounded">
                      +{perfume.notes.length - 5}
                    </span>
                  )}
                </div>
              )}

              {/* Actions */}
              <div className="flex gap-2">
                <button
                  onClick={() => onEdit(perfume)}
                  className="flex items-center gap-2 px-4 py-2 text-sm text-ink-muted hover:text-ink bg-surface hover:bg-line/50 transition-all duration-200 rounded"
                >
                  <Edit2 size={14} />
                  Редактировать
                </button>

                {deleteConfirm === perfume.id ? (
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleDelete(perfume.id)}
                      disabled={deleting === perfume.id}
                      className="px-4 py-2 text-sm text-white bg-red-600 hover:bg-red-700 transition-colors duration-200 rounded disabled:opacity-50"
                    >
                      {deleting === perfume.id ? 'Удаление...' : 'Да, удалить'}
                    </button>
                    <button
                      onClick={() => setDeleteConfirm(null)}
                      disabled={deleting === perfume.id}
                      className="px-4 py-2 text-sm text-ink-muted hover:text-ink bg-surface hover:bg-line/50 transition-all duration-200 rounded disabled:opacity-50"
                    >
                      Отмена
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => setDeleteConfirm(perfume.id)}
                    className="flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:text-red-700 bg-surface hover:bg-red-50 transition-all duration-200 rounded"
                  >
                    <Trash2 size={14} />
                    Удалить
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default AdminPerfumeList;
