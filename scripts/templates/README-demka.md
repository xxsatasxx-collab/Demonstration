# Банкетам.Нет — вариант 6 (отдельный проект)

Полный проект **без связи** с вариантами 1–5 (Конференции.РФ).  
Свой дизайн, помещения: Зал, Ресторан, Летняя и Закрытая веранда.

## Запуск

```powershell
npm run install:all
Copy-Item backend\.env.example backend\.env
```

Создай в PostgreSQL базу **`exam`**.

```powershell
npm start
```

Открой: **http://127.0.0.1:3000**

Остановка: Ctrl+C

## PostgreSQL (`backend/.env`)

| Параметр | Значение |
|----------|----------|
| DB_USER | postgres |
| DB_PASSWORD | **12345** |
| DB_HOST | localhost |
| DB_PORT | 5432 |
| DB_NAME | exam |

## Вход

| Роль | Логин | Пароль |
|------|-------|--------|
| Администратор | Admin26 | Demo20 |
| Пользователь | свой логин | после регистрации |
