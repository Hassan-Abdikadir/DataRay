# DataRay Core API (`apps/api/`)

Modular-monolith backend built with **NestJS**, **TypeScript**, **PostgreSQL**, and **Prisma ORM**.

## Key Modules
- `auth` & `users` (JWT + `JwtAuthGuard` + `RolesGuard`)
- `organizations`, `departments`, `employees`
- `products`, `projects`, `tasks`
- `finance`, `hr`, `support`, `audit-logs`, `ai`

## Commands
```powershell
cp .env.example .env
pnpm prisma:generate
pnpm prisma:migrate
pnpm prisma:seed
pnpm start:dev
```
