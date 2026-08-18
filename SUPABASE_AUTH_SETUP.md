# Настройка Supabase Auth для админ-панели

## Шаг 1: Создание администратора

### Вариант A: Через Dashboard (рекомендуется)

1. Откройте [Supabase Dashboard](https://app.supabase.com)
2. Выберите ваш проект
3. Перейдите в **Authentication** → **Users**
4. Нажмите **Add user** → **Create new user**
5. Заполните:
   - **Email:** admin@7212luxparfume.kz (или ваш email)
   - **Password:** надёжный пароль (минимум 12 символов)
   - **Auto Confirm User:** ✅ включите (для мгновенного доступа без подтверждения email)
6. Нажмите **Create user**

### Вариант B: Через SQL

```sql
-- Создайте пользователя через Supabase Auth API
-- Это нужно делать через Dashboard или Auth API, не через SQL напрямую
```

## Шаг 2: Настройка Email Templates (опционально)

Если хотите кастомные email-уведомления:

1. Перейдите в **Authentication** → **Email Templates**
2. Настройте шаблоны для:
   - Confirm signup
   - Reset password
   - Magic link

## Шаг 3: Настройка URL Configuration

1. Перейдите в **Authentication** → **URL Configuration**
2. Добавьте URLs:
   - **Site URL:** `https://your-domain.com` (ваш домен после деплоя)
   - **Redirect URLs:** `https://your-domain.com/admin`

## Шаг 4: Отключение публичной регистрации

Чтобы только вы могли создавать пользователей:

1. Перейдите в **Authentication** → **Providers** → **Email**
2. Отключите **Enable Email provider** если не хотите публичную регистрацию
3. Или оставьте включённым, но создавайте пользователей только вручную через Dashboard

## Шаг 5: Тестирование входа

1. Откройте `/admin/login` на вашем сайте
2. Введите email и пароль администратора
3. Должен произойти редирект на `/admin` (панель управления)

## Безопасность

### Что защищено:

✅ **RLS-политики** — только авторизованные пользователи могут добавлять/редактировать/удалять парфюмы  
✅ **Пароли не в коде** — используются через Supabase Auth API  
✅ **anon key безопасен** — ограничен RLS на уровне базы данных  
✅ **Session tokens** — автоматически обновляются Supabase клиентом  

### Что НЕ нужно делать:

❌ НЕ хардкодьте пароли в JavaScript коде  
❌ НЕ используйте `service_role` key на фронтенде  
❌ НЕ отключайте RLS для таблицы perfumes  
❌ НЕ делайте публичной регистрацию если не нужно  

## Управление сессиями

### Автоматический logout при неактивности

Supabase клиент автоматически управляет сессиями. Токены обновляются каждые час.

### Принудительный logout

В админ-панели есть кнопка **Выйти** (LogOut), которая вызывает:

```typescript
await supabase.auth.signOut();
```

### Проверка авторизации

При каждом открытии `/admin` происходит проверка:

```typescript
const { data: { session } } = await supabase.auth.getSession();
if (!session) {
  navigate('/admin/login');
}
```

## Troubleshooting

### Ошибка "Invalid login credentials"

- Проверьте правильность email и пароля
- Убедитесь что пользователь создан в Authentication → Users
- Проверьте что **Auto Confirm User** включён (или подтвердите email)

### Ошибка "Permission denied" при добавлении парфюма

- Проверьте что RLS включён для таблицы perfumes
- Убедитесь что созданы все 4 политики (SELECT, INSERT, UPDATE, DELETE)
- Проверьте что вы авторизованы (есть сессия в localStorage)

### Сессия не сохраняется после перезагрузки

- Supabase клиент автоматически сохраняет сессию в localStorage
- Проверьте что не очищаете localStorage вручную
- Убедитесь что cookies не блокируются браузером

## Дополнительные настройки

### Двухфакторная аутентификация (2FA)

Supabase поддерживает 2FA через TOTP:

1. Включите в **Authentication** → **Providers** → **Two-Factor (TOTP)**
2. Пользователи могут настроить через свой профиль

### Rate limiting

Supabase автоматически ограничивает попытки входа:
- 30 попыток в час на IP
- 30 попыток в час на email

### Audit logs

Все события аутентификации логируются:
- **Authentication** → **Logs**
- Видно кто, когда и откуда входил

## Полезные ссылки

- [Supabase Auth Documentation](https://supabase.com/docs/guides/auth)
- [Row Level Security](https://supabase.com/docs/guides/auth/row-level-security)
- [JavaScript Client Reference](https://supabase.com/docs/reference/javascript/auth-signinwithpassword)
