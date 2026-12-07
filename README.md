# Pesapp API

NestJS + Prisma 7 + PostgreSQL.

## Run locally
```bash
cp .env.example .env        # fill in JWT_SECRET (16+ chars) and optionally MAILTRAP_TOKEN
docker compose up -d        # Postgres
npm install
npx prisma migrate dev
npx prisma generate
npm run start:dev           # http://localhost:8080  (docs: /docs)
```

## Endpoints
| Method | Path | Auth |
|---|---|---|
| POST | /user/register, /user/login, /user/logout | – |
| POST | /user/verify-email, /user/resend-verification | ✔ |
| POST | /user/pushtoken | ✔ |
| GET | /user, /user/me | ✔ |
| POST | /finance/send-money, /request-money, /approve-transaction, /reject-transaction, /deposit | ✔ |
| GET | /finance/transactions | ✔ |

## Tests
```bash
npm test
```# pesapp-api-nest
