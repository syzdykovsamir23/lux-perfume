-- Supabase SQL Setup for 7212 LUX PARFUME
-- Выполните этот скрипт в SQL Editor вашего Supabase проекта

-- ============================================
-- 1. Создание таблицы perfumes
-- ============================================

CREATE TABLE perfumes (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  price NUMERIC NOT NULL CHECK (price > 0),
  gender TEXT NOT NULL CHECK (gender IN ('male', 'female', 'unisex')),
  notes TEXT[] DEFAULT '{}',
  image_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- 2. Индексы для производительности
-- ============================================

CREATE INDEX idx_perfumes_gender ON perfumes(gender);
CREATE INDEX idx_perfumes_created_at ON perfumes(created_at DESC);
CREATE INDEX idx_perfumes_notes ON perfumes USING GIN(notes);

-- ============================================
-- 3. Включение Row Level Security (RLS)
-- ============================================

ALTER TABLE perfumes ENABLE ROW LEVEL SECURITY;

-- ============================================
-- 4. Политики доступа (RLS Policies)
-- ============================================

-- SELECT разрешён всем (публичный доступ для каталога)
CREATE POLICY "Public read access" ON perfumes
  FOR SELECT
  USING (true);

-- INSERT только для авторизованных пользователей (админ-панель)
CREATE POLICY "Authenticated users can insert" ON perfumes
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- UPDATE только для авторизованных пользователей (админ-панель)
CREATE POLICY "Authenticated users can update" ON perfumes
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- DELETE только для авторизованных пользователей (админ-панель)
CREATE POLICY "Authenticated users can delete" ON perfumes
  FOR DELETE
  TO authenticated
  USING (true);

-- ============================================
-- 5. Пример данных (опционально)
-- ============================================

INSERT INTO perfumes (name, description, price, gender, notes, image_url) VALUES
  ('Bleu de Chanel', 'Древесно-ароматический парфюм для мужчин с нотами цитрусовых и кедра', 85000, 'male', ARRAY['Древесные', 'Цитрусовые', 'Свежий'], NULL),
  ('J''adore Dior', 'Цветочный аромат для женщин с нотами жасмина и розы', 92000, 'female', ARRAY['Цветочные', 'Элегантные', 'Нежные'], NULL),
  ('Acqua di Gio', 'Свежий акватический аромат для мужчин', 78000, 'male', ARRAY['Акватический', 'Свежий', 'Цитрусовые'], NULL),
  ('Chanel No. 5', 'Классический цветочный аромат для женщин', 120000, 'female', ARRAY['Цветочные', 'Элегантные', 'Восточные'], NULL),
  ('CK One', 'Унисекс цитрусовый аромат для повседневного использования', 45000, 'unisex', ARRAY['Цитрусовые', 'Свежий', 'Бодрящие'], NULL);

-- ============================================
-- 6. Проверка
-- ============================================

SELECT 'Table created successfully' as status;
SELECT COUNT(*) as total_perfumes FROM perfumes;
