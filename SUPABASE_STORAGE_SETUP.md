# Настройка Supabase Storage для загрузки фото парфюмов

## Шаг 1: Создание бакета

1. Откройте [Supabase Dashboard](https://app.supabase.com)
2. Выберите ваш проект
3. Перейдите в **Storage** (в левом меню)
4. Нажмите **New bucket**
5. Заполните:
   - **Name:** `perfume-photos`
   - **Public bucket:** ✅ включите (для публичного доступа к фото)
6. Нажмите **Create bucket**

## Шаг 2: Настройка политик доступа

После создания бакета нужно настроить политики безопасности:

1. Нажмите на бакет `perfume-photos`
2. Перейдите во вкладку **Policies**
3. Создайте следующие политики:

### Политика для публичного чтения (SELECT)

Нажмите **New policy** → **For full customization** → выберите **SELECT**:

```sql
CREATE POLICY "Public read access" ON storage.objects
  FOR SELECT
  USING (bucket_id = 'perfume-photos');
```

Или через UI:
- **Policy name:** `Public read access`
- **Allowed operation:** SELECT
- **Target roles:** public
- **Policy definition (USING expression):** `bucket_id = 'perfume-photos'`

### Политика для загрузки авторизованными пользователями (INSERT)

Нажмите **New policy** → **For full customization** → выберите **INSERT**:

```sql
CREATE POLICY "Authenticated users can upload" ON storage.objects
  FOR INSERT
  TO authenticated
  WITH CHECK (bucket_id = 'perfume-photos');
```

Или через UI:
- **Policy name:** `Authenticated users can upload`
- **Allowed operation:** INSERT
- **Target roles:** authenticated
- **Policy definition (WITH CHECK expression):** `bucket_id = 'perfume-photos'`

### Политика для удаления авторизованными пользователями (DELETE)

Нажмите **New policy** → **For full customization** → выберите **DELETE**:

```sql
CREATE POLICY "Authenticated users can delete" ON storage.objects
  FOR DELETE
  TO authenticated
  USING (bucket_id = 'perfume-photos');
```

Или через UI:
- **Policy name:** `Authenticated users can delete`
- **Allowed operation:** DELETE
- **Target roles:** authenticated
- **Policy definition (USING expression):** `bucket_id = 'perfume-photos'`

## Шаг 3: Настройка CORS (опционально)

Если возникают проблемы с загрузкой из-за CORS:

1. Перейдите в **Storage** → **Settings**
2. Добавьте ваш домен в **Allowed origins**:
   - `http://localhost:5173` (для разработки)
   - `https://your-domain.vercel.app` (для продакшена)
3. Сохраните настройки

## Шаг 4: Тестирование

1. Откройте админ-панель `/admin`
2. Войдите в систему
3. Нажмите **Добавить парфюм**
4. В поле "Фото" перетащите изображение или нажмите для выбора
5. Убедитесь что:
   - ✅ Превью отображается
   - ✅ Файл загружается в Storage
   - ✅ URL сохраняется в базе данных
   - ✅ Фото отображается в каталоге

## Ограничения

- **Форматы:** JPG, PNG, WebP
- **Максимальный размер:** 5 МБ
- **Бакет:** `perfume-photos`

## Устранение неполадок

### Ошибка "Bucket not found"
- Убедитесь что бакет `perfume-photos` создан
- Проверьте правильность написания имени бакета

### Ошибка "Permission denied"
- Проверьте что созданы все три политики (SELECT, INSERT, DELETE)
- Убедитесь что вы авторизованы в системе (есть сессия)

### Фото не отображается в каталоге
- Проверьте что бакет помечен как **Public**
- Убедитесь что политика SELECT создана
- Проверьте URL в базе данных (должен быть публичным)

### Ошибка CORS
- Добавьте ваш домен в **Allowed origins** в настройках Storage
- Перезагрузите страницу после изменения настроек

## SQL скрипт для быстрой настройки

Выполните в SQL Editor для автоматического создания всех политик:

```sql
-- Создание публичного бакета (если ещё не создан через UI)
INSERT INTO storage.buckets (id, name, public)
VALUES ('perfume-photos', 'perfume-photos', true)
ON CONFLICT (id) DO NOTHING;

-- Политика для публичного чтения
CREATE POLICY "Public read access" ON storage.objects
  FOR SELECT
  USING (bucket_id = 'perfume-photos');

-- Политика для загрузки авторизованными пользователями
CREATE POLICY "Authenticated users can upload" ON storage.objects
  FOR INSERT
  TO authenticated
  WITH CHECK (bucket_id = 'perfume-photos');

-- Политика для удаления авторизованными пользователями
CREATE POLICY "Authenticated users can delete" ON storage.objects
  FOR DELETE
  TO authenticated
  USING (bucket_id = 'perfume-photos');
```

## Полезные ссылки

- [Supabase Storage Documentation](https://supabase.com/docs/guides/storage)
- [Storage Policies](https://supabase.com/docs/guides/storage/security)
- [File Uploads](https://supabase.com/docs/guides/storage/uploads)
