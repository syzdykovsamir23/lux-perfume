# 7212 LUX PARFUME — Полная документация

## 🎯 Обзор проекта

Люксовый минималистичный интернет-магазин парфюмерии с полным функционалом:
- Публичный сайт с 7 секциями
- Каталог с фильтрами и поиском
- Защищённая админ-панель для управления товарами
- 3D-визуал на главном экране
- Полная адаптивность (мобильный/планшет/десктоп)

## 📁 Структура проекта

```
src/
├── components/
│   ├── Logo.tsx                    # Логотип (7212 LUX PARFUME)
│   ├── Navigation.tsx              # Плавающая pill-навигация
│   ├── ScrollReveal.tsx            # Анимация появления при скролле
│   ├── HeroScene.tsx               # WebGL 3D-визуал (шейдеры)
│   ├── HeroSceneLazy.tsx           # Lazy loading для 3D
│   ├── FormatTabs.tsx              # Табы форматов покупки
│   ├── CatalogFilters.tsx          # Фильтры каталога
│   ├── PerfumeCard.tsx             # Карточка товара
│   ├── AdminPerfumeForm.tsx        # Форма добавления/редактирования
│   ├── AdminPerfumeList.tsx        # Список парфюмов в админке
│   └── Footer.tsx                  # Подвал сайта
├── sections/
│   ├── HeroSection.tsx             # Главный экран
│   ├── AboutSection.tsx            # О нас + табы форматов
│   ├── CatalogSection.tsx          # Каталог с фильтрами
│   ├── BoxesSection.tsx            # Подарочные боксы
│   ├── PromoSection.tsx            # Акции (2+1, -20%)
│   ├── BrandStorySection.tsx       # Бренд-история (почему 7212)
│   └── ContactsSection.tsx         # Контакты
├── pages/
│   ├── Admin.tsx                   # Роутер админки
│   ├── AdminLogin.tsx              # Форма входа
│   └── AdminDashboard.tsx          # Панель управления
├── lib/
│   └── supabase.ts                 # Supabase клиент
├── types/
│   └── perfume.ts                  # TypeScript типы
├── App.tsx                         # Главный компонент с роутингом
├── main.tsx                        # Точка входа
└── index.css                       # Дизайн-система (Tailwind v4)

public/
└── favicon.svg                     # Иконка сайта

supabase-setup.sql                  # SQL скрипт для настройки БД
SUPABASE_AUTH_SETUP.md              # Инструкция по настройке Auth
README.md                           # Основная документация
.env.example                        # Пример переменных окружения
```

## 🎨 Дизайн-система

### Цветовая палитра (строго 6 цветов)
```css
--color-surface: #FFFFFF        /* Основной фон */
--color-surface-soft: #F7F6F4   /* Мягкий фон для чередования */
--color-ink: #121212            /* Основной текст */
--color-ink-muted: #6E6E6E      /* Второстепенный текст */
--color-line: #E8E6E2           /* Разделители и линии */
--color-inverse-bg: #121212     /* Инверсия (чёрные блоки) */
--color-inverse-text: #FFFFFF   /* Текст на чёрном */
```

### Типографика
- **Playfair Display** (serif) — заголовки, uppercase, letter-spacing 0.08em
- **Inter** (sans-serif) — основной текст, font-weight 300-500

### Утилитарные классы
```css
.heading-display      /* Крупные заголовки, uppercase */
.heading-editorial    /* Редакционные заголовки */
.body-refined         /* Основной текст, font-weight 300 */
.caption              /* Мелкий uppercase текст, letter-spacing 0.12em */
.divider              /* Тонкий разделитель 1px */
```

## 🏗️ Секции сайта

### 1. Hero (Главный экран)
- **3D-визуал:** WebGL шейдеры, абстрактная стеклянная форма
- **Заголовок:** 7212 LUX PARFUME
- **Подзаголовок:** Парфюмерия мировых брендов
- **Слоган:** Ароматы, которые создают впечатление
- **CTA:** «Смотреть каталог» → scroll to #catalog
- **Оптимизации:**
  - IntersectionObserver (остановка вне viewport)
  - Page Visibility API (остановка на неактивной вкладке)
  - prefers-reduced-motion (статичная версия)
  - Lazy loading (динамический import)
  - Pixel ratio ≤ 2x
  - powerPreference: 'low-power'

### 2. About (О нас)
- **Заголовок:** О НАС
- **Текст:** описание магазина
- **Список:** 6 пунктов ассортимента
- **Стилизованная строка:** «Парфюмерная продукция представлена производством из Франции, Англии и Швеции.»
- **Переключаемые табы:**
  - **На распив** — 3 карточки (Мужские, Женские, Унисекс)
  - **На разлив** — 3 карточки (Мужские, Женские, Унисекс)
  - **Оригинальные** — текст без карточек
- Плавные fade/slide transitions (500ms)

### 3. Catalog (Каталог)
- **Фильтры:**
  - По нотам (12 вариантов, логика ИЛИ)
  - По полу (3 варианта, множественный выбор)
  - Счётчик «Найдено: N»
  - Кнопка «Сбросить фильтры»
- **Карточка товара:**
  - Фото (квадрат, плейсхолдер если нет)
  - Название (Playfair Display)
  - Цена (₸)
  - Тег пола (pill)
  - Теги нот (до 3 + «+N»)
  - Описание (2 строки)
- **Сетка:** 4/3/2/1 колонки (XL/LG/SM/XS)
- **Состояния:** загрузка, пустое, данные

### 4. Boxes (Подарочные боксы)
- **Заголовок:** ПОДАРОЧНЫЕ БОКСЫ
- **Подзаголовок:** Подарок, который запомнится
- **Теги-чипы:** 6 вариантов получателей
- **Акцент:** «Красивый аромат + красивое оформление = идеальный подарок.»
- Сетка из 3 плейсхолдеров

### 5. Promo (Акции)
- **Заголовок:** АКЦИИ. Выгодные предложения от 7212 LUX PARFUME
- **Две карточки в инверсии:**
  - **2+1** — Выберите три аромата — третий в подарок
  - **−20% от 20 мл** — При покупке от 20 мл — скидка 20%
- **Футер:** «Следите за нашими акциями...»

### 6. Brand Story (Бренд-история)
- **Графический акцент:** крупная цифра «7212» (до 24rem)
- **Заголовок:** ПОЧЕМУ 7212 LUX PARFUME
- **Текст:** история бренда (Караганда, LUX, PARFUME)
- **Цитата:** «7212 LUX PARFUME — аромат с характером. История, которую хочется носить.»

### 7. Contacts (Контакты)
- **Заголовок:** 7212 LUX PARFUME
- **Адреса:**
  - ТД «Алтын Арба» — 1 этаж, острова O-6 и Z-3
  - ТД Global City — 2 этаж
- **Контакты:**
  - Телефон: +7 700 072 1200 (tel:)
  - WhatsApp: +7 705 233 5274 (wa.me)
  - Instagram: @7212_LUX.PARFUME
- **Текст:** помощь в подборе аромата
- **Акцент:** «7212 LUX PARFUME — найди аромат, который говорит за тебя.»

## 🔐 Админ-панель (/admin)

### Авторизация
- **Supabase Auth** (email + пароль)
- Форма входа на `/admin/login`
- Автоматический редирект если не авторизован
- Кнопка «Выйти» в хедере

### Панель управления
- **Статистика:** всего, мужские, женские
- **Список парфюмов:** карточки с фото, названием, ценой, описанием
- **Действия:**
  - Редактировать (модальное окно)
  - Удалить (с подтверждением)
  - Добавить новый (кнопка в хедере)

### Форма добавления/редактирования
- **Поля:**
  - Название (обязательно)
  - Описание (textarea, обязательно)
  - Цена (число > 0, обязательно)
  - Пол (select, обязательно)
  - Ноты (множественный выбор, 12 вариантов)
  - URL изображения (опционально)
- **Валидация:** понятные сообщения об ошибках
- **Обновление:** без перезагрузки страницы

### Безопасность
✅ Пароли не в коде (Supabase Auth)  
✅ RLS-политики на уровне БД  
✅ anon key безопасен для фронтенда  
✅ Session tokens автоматически обновляются  

## 🗄️ Supabase

### Таблица perfumes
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

### RLS-политики
```sql
-- SELECT разрешён всем
CREATE POLICY "Public read access" ON perfumes
  FOR SELECT USING (true);

-- INSERT/UPDATE/DELETE только для авторизованных
CREATE POLICY "Authenticated users can insert" ON perfumes
  FOR INSERT TO authenticated WITH CHECK (true);

CREATE POLICY "Authenticated users can update" ON perfumes
  FOR UPDATE TO authenticated USING (true) WITH CHECK (true);

CREATE POLICY "Authenticated users can delete" ON perfumes
  FOR DELETE TO authenticated USING (true);
```

### Индексы
```sql
CREATE INDEX idx_perfumes_gender ON perfumes(gender);
CREATE INDEX idx_perfumes_created_at ON perfumes(created_at DESC);
CREATE INDEX idx_perfumes_notes ON perfumes USING GIN(notes);
```

## 🚀 Деплой

### Переменные окружения
```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

### Vercel
1. Подключите репозиторий
2. Добавьте переменные в Settings → Environment Variables
3. Deploy

### Команды
```bash
npm install          # Установка зависимостей
npm run dev          # Разработка (localhost:5173)
npm run build        # Сборка для продакшена
npm run preview      # Предпросмотр сборки
```

## 📱 Адаптивность

### Breakpoints
- **XS:** < 640px (мобильный)
- **SM:** 640-768px (большой мобильный)
- **MD:** 768-1024px (планшет)
- **LG:** 1024-1280px (десктоп)
- **XL:** > 1280px (большой десктоп)

### Особенности
- Бургер-меню на мобильных
- Touch-friendly кнопки (min 44px)
- Адаптивная типографика
- Flexible grids

## ⚡ Производительность

### Оптимизации
- **Code splitting:** 3D-компонент в отдельном чанке (6 KB)
- **Lazy loading:** React.lazy + Suspense
- **Image optimization:** object-fit, loading="lazy"
- **Font loading:** preconnect, display=swap
- **CSS:** Tailwind JIT (только используемые классы)
- **Animations:** CSS transitions вместо JS где возможно

### Метрики (ожидаемые)
- **First Contentful Paint:** < 1.5s
- **Largest Contentful Paint:** < 2.5s
- **Time to Interactive:** < 3.5s
- **Cumulative Layout Shift:** < 0.1

## 🎭 Анимации

### Scroll Reveal
- **Trigger:** IntersectionObserver (threshold: 0.12)
- **Effect:** translateY(24px) → translateY(0) + opacity
- **Duration:** 700ms
- **Easing:** cubic-bezier(0.25, 0.46, 0.45, 0.94)
- **Delay:** staggered (0-400ms)

### Hover Effects
- **Buttons:** scale(1.05), background-color
- **Cards:** border-color, shadow
- **Links:** color transition
- **Duration:** 200-300ms

### Tab Transitions
- **Effect:** opacity + translateY
- **Duration:** 500ms
- **Easing:** ease-in-out

## 🔧 Технологии

### Frontend
- **React 19** — UI библиотека
- **TypeScript** — типизация
- **Vite** — сборщик
- **Tailwind CSS v4** — стилизация
- **Framer Motion** — анимации
- **Lucide React** — иконки
- **React Router DOM** — роутинг

### Backend
- **Supabase** — BaaS (PostgreSQL + Auth + Storage)
- **Row Level Security** — безопасность на уровне БД

### 3D
- **WebGL** — низкоуровневый API
- **GLSL шейдеры** — кастомные эффекты
- **Simplex noise** — органические формы
- **Domain warping** — жидкая текстура

## 📝 Лицензия

Проект создан для 7212 LUX PARFUME.

---

**Версия:** 1.0.0  
**Дата:** 2024  
**Разработчик:** Design Arena Agent
