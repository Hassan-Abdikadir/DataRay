# DataRay Technologies & DataRay Core — Development Roadmap

## Phase 0 — Audit & Recovery (Completed)
- Inspect existing codebase (`dataray-website`, `apps/platform`, `apps/api`, `packages`, `infrastructure`).
- Document audit findings, architecture, and implementation status.

## Phase 1 — Corporate Website (Active Priority)
- Complete all 29 corporate website pages:
  - `/services/[slug]` (Software Engineering, Custom Software, Web, Mobile, Enterprise, AI/ML, Data Science, Cybersecurity)
  - `/technology`, `/portfolio`, `/careers/[slug]`, `/consultation`, `/cookies-policy`
- Complete all homepage sections (including Vision & Mission, Development Process, and Portfolio/Case Studies).
- Add Open Graph metadata, structured data, and verify `pnpm build`.

## Phase 2 — DataRay Core Foundation & Security
- Implement `JwtAuthGuard` and global `RolesGuard` in `apps/api`.
- Add `AuditLog` service/interceptor for sensitive mutations.
- Implement `middleware.ts` session/role protection in `apps/platform`.
- Populate `@dataray/types`, `@dataray/validators`, and `@dataray/api-client`.

## Phase 3 — Core Management Dashboards (Priority Order)
1. **Owner Dashboard (`/owner`)**: Live product CRUD, organization management, revenue/analytics charts, security center.
2. **Company Admin (`/company`)**: Employees, departments, teams, attendance, leave approvals.
3. **Product Manager & Developer (`/product-manager`, `/developer`)**: Projects, Kanban tasks, sprints, releases, GitHub integration.
4. **Finance & HR (`/finance`, `/hr`)**: Ledger, invoices, payments, expenses, payroll access controls.
5. **Customer & Support (`/customer`, `/support`)**: Tenant-isolated org portal, subscriptions, support tickets.
6. **DataRay AI & Notifications**: Provider-independent AI assistant interface + BullMQ/Socket.IO notifications.
