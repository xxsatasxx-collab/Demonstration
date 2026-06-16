# Конференции.РФ — вариант {{VARIANT}}

Полный рабочий проект (регистрация, вход, кабинет, заявка, админ). Тема: **{{THEME}}**.

## Запуск

```powershell
npm run install:all
copy backend\.env.example backend\.env
```

Создай в PostgreSQL базу **`exam`**.

Запуск:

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

В личном кабинете пользователь может **удалить свои заявки**.

## Модуль 4 (Figma)

См. `FIGMA-MODUL-4.txt` — отдельно от кода.
