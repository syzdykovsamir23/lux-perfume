export interface Perfume {
  id: string;
  name: string;
  description: string;
  price: number;
  gender: 'male' | 'female' | 'unisex';
  notes: string[];
  image_url: string | null;
  created_at: string;
}

export type Gender = 'male' | 'female' | 'unisex';

export const GENDER_LABELS: Record<Gender, string> = {
  male: 'Мужские',
  female: 'Женские',
  unisex: 'Унисекс',
};

export const ALL_NOTES = [
  'Пряные',
  'Акватический',
  'Фужерные',
  'Восточные',
  'Цитрусовые',
  'Древесные',
  'Свежий',
  'Элегантные',
  'Нежные',
  'Табачные',
  'Бодрящие',
  'Цветочные',
];

export const ALL_GENDERS: Gender[] = ['male', 'female', 'unisex'];
