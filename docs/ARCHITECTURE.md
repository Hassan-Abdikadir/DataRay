# DataRay Ecosystem — Technical Architecture

## 1. Monorepo Structure
- `dataray-website/` (Active Corporate Website — Next.js 16 App Router, TypeScript, Tailwind CSS v4)
- `apps/website/` (Target monorepo website directory)
- `apps/platform/` (DataRay Core — 8-role RBAC SaaS Management Platform)
- `apps/api/` (NestJS 11 Modular Monolith + Prisma ORM + PostgreSQL)
- `packages/` (`ui`, `types`, `validators`, `config`, `utils`, `api-client`)
- `infrastructure/` (Docker, Nginx, Prometheus/Grafana placeholders, backup/restore scripts)

## 2. Design System
- **Brand Colors:** Deep Midnight `#071B2B`, Emerald `#087F68`, Digital Mint `#35D6A0`, Lime Signal `#C5F36B`
- **Dashboard Surfaces:** Main `#0D1B2A`, Elevated `#122437`, Border `#23384A`, Primary Text `#F1F5F9`, Secondary Text `#94A3B8`
- **Typography:** Geist Sans & Geist Mono

## 3. Security & Isolation Boundaries
- Single identity (`User`) with scoped `UserRole` and `OrganizationMember` records.
- Owner role has global platform authority; no public Owner registration.
- Organization-level isolation enforced in backend repositories and guards, never only in frontend UI.
- Corporate website remains independent from DataRay Core via `src/config/core-bridge.ts`.
