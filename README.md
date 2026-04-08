# Promo API

REST API для системы промокодов.

## Стек

- Node.js, TypeScript, NestJS
- TypeORM, PostgreSQL
- Docker Compose

## Запуск

```bash
# Поднять PostgreSQL если нет локального сервиса
docker-compose up -d
docker exec -it promo-api-postgres-1 psql -U postgres -c "CREATE DATABASE promo_db;"

# Установить зависимости
npm install

# Запустить в dev-режиме
npm run start:dev
```

Сервер запустится на `http://localhost:3000`

## Переменные окружения

| Переменная    | По умолчанию |
| ------------- | ------------ |
| `DB_HOST`     | `localhost`  |
| `DB_PORT`     | `5432`       |
| `DB_USERNAME` | `postgres`   |
| `DB_PASSWORD` | `postgres`   |
| `DB_NAME`     | `promo_db`   |
| `PORT`        | `3000`       |

## API

### Промокоды

```
POST   /promo-codes     — создать промокод
GET    /promo-codes      — список всех промокодов
GET    /promo-codes/:id  — получить промокод по id
```

**POST /promo-codes**

```json
{
  "code": "SUMMER2024",
  "discount": 15,
  "maxActivations": 100,
  "expiresAt": "2025-12-31T23:59:59.000Z"
}
```

### Активации

```
POST   /activations     — активировать промокод
GET    /activations      — список всех активаций
```

**POST /activations**

```json
{
  "code": "SUMMER2024",
  "email": "user@example.com"
}
```

## Тестирование

```bash
node test.js
```

Скрипт последовательно проверяет все эндпоинты: создание промокода, дубликат (409), получение списка и по id, активация, повторная активация (409), превышение лимита (400), просроченный код (400), невалидный email (400).

## Валидация и ограничения

- Код промокода уникален
- Скидка от 1 до 100%
- Один email может активировать конкретный промокод только один раз (unique constraint)
- Промокод нельзя активировать после истечения срока
- Промокод нельзя активировать сверх лимита
- Активация обёрнута в транзакцию для race condition safety
