# 7212 LUX PARFUME — Интернет-магазин парфюмерии

Люксовый минималистичный сайт интернет-магазина парфюмерии с админ-панелью.

## Технологии

- **Frontend:** React 19, TypeScript, Tailwind CSS v4, Vite
- **Backend:** Supabase (PostgreSQL, Auth, Storage)
- **3D:** WebGL шейдеры (абстрактный стеклянный визуал)
- **Анимации:** Framer Motion, IntersectionObserver

## Структура

### Публичные страницы
- **Hero** — главный экран с 3D-визуалом
- **О нас** — информация о магазине + переключаемые табы (На распив / На разлив / Оригинальные)
- **Каталог** — фильтры по нотам и полу, карточки товаров
- **Боксы** — подарочные боксы
- **Акции** — промо-предложения (2+1, -20%)
- **Бренд-история** — почему 7212 LUX PARFUME
- **Контакты** — адреса, телефон, WhatsApp, Instagram

### Админ-панель (/admin)
- Защищённая авторизация через Supabase Auth
- CRUD операции для парфюмов
- Валидация форм
- Загрузка изображений через URL

## Установка и запуск

### 1. Установка зависимостей
```bash
npm install
```

### 2. Настройка Supabase

#### Создание проекта
1. Зарегистрируйтесь на [supabase.com](https://supabase.com)
2. Создайте новый проект
3. Скопируйте **Project URL** и **anon/public key** из Settings → API

#### Создание таблицы perfumes
Выполните в SQL Editor:

```sql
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
```

#### Настройка RLS (Row Level Security)
Включите RLS для таблицы perfumes:

```sql
ALTER TABLE perfumes ENABLE ROW LEVEL SECURITY;
```

Создайте политики:

```sql
-- SELECT разрешён всем (публичный доступ)
CREATE POLICY "Public read access" ON perfumes
  FOR SELECT
  USING (true);

-- INSERT только для авторизованных пользователей
CREATE POLICY "Authenticated users can insert" ON perfumes
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- UPDATE только для авторизованных пользователей
CREATE POLICY "Authenticated users can update" ON perfumes
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- DELETE только для авторизованных пользователей
CREATE POLICY "Authenticated users can delete" ON perfumes
  FOR DELETE
  TO authenticated
  USING (true);
```

#### Настройка Auth
1. Перейдите в Authentication → Users
2. Нажмите **Add user** → **Create new user**
3. Введите email и пароль администратора
4. Отключите **Auto Confirm User** если хотите подтверждение по email (или включите для мгновенного доступа)

### 3. Настройка переменных окружения

Создайте файл `.env` в корне проекта:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

Замените значения на ваши из Supabase Dashboard.

### 4. Запуск разработки

```bash
npm run dev
```

Сайт будет доступен на `http://localhost:5173`

Админ-панель: `http://localhost:5173/admin`

### 5. Сборка для продакшена

```bash
npm run build
```

Результат в папке `dist/`

## Деплой

### Vercel
1. Подключите репозиторий к Vercel
2. Добавьте переменные окружения в Settings → Environment Variables:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
3. Deploy

### Другие платформы
Соберите проект (`npm run build`) и задеплойте папку `dist/` на любой статический хостинг (Netlify, Cloudflare Pages, etc.)

## Дизайн-система

### Цвета
- Фон (основной): `#FFFFFF`
- Фон (мягкий): `#F7F6F4`
- Текст (основной): `#121212`
- Текст (второстепенный): `#6E6E6E`
- Разделители: `#E8E6E2`
- Инверсия: фон `#121212`, текст `#FFFFFF`

### Типографика
- Заголовки: **Playfair Display** (serif), uppercase, letter-spacing 0.08em
- Основной текст: **Inter** (sans-serif)

### Компоненты
- Плавающая pill-навигация с backdrop-blur
- Scroll-reveal анимации
- Переключаемые табы
- Карточки товаров с hover-эффектами
- Фильтры с множественным выбором

## Безопасность

- **Пароли не хранятся в коде** — используется Supabase Auth
- **RLS-политики** защищают данные на уровне базы данных
- **anon key** безопасен для использования на фронтенде (ограничен RLS)
- **service_role key** НЕ используется (только для серверных операций)

## Производительность

- **3D-визуал:** останавливается вне viewport (IntersectionObserver) и на неактивной вкладке (Page Visibility API)
- **prefers-reduced-motion:** статичная версия вместо анимации
- **Lazy loading:** 3D-компонент подгружается динамически
- **Pixel ratio:** ограничен 2x
- **WebGL:** `powerPreference: 'low-power'`

## Лицензия

Проект создан для 7212 LUX PARFUME.
