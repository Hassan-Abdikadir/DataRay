# DataRay Technologies & DataRay Core

**Technology. Intelligence. Innovation.**  
*One Identity. One Ecosystem. Complete Control.*

Headquartered in **Hargeisa, Somaliland**, DataRay Technologies builds enterprise SaaS platforms, AI-enabled systems, and digital business infrastructure unified by **DataRay Core**.

---

## Repository Structure

| Folder | Purpose | README |
| :--- | :--- | :--- |
| `dataray-website/` | Active Corporate Website (Next.js 16, EN/SO, 57 routes) | [dataray-website/README.md](./dataray-website/README.md) |
| `apps/` | Core applications (`platform`, `api`, `website`) | [apps/README.md](./apps/README.md) |
| `packages/` | Shared monorepo packages (`ui`, `types`, `validators`, `config`, `utils`, `api-client`) | [packages/README.md](./packages/README.md) |
| `infrastructure/` | Docker, Nginx, monitoring, deployment, and DB backup/restore scripts | [infrastructure/README.md](./infrastructure/README.md) |
| `docs/` | Project audit, architecture, roadmap, and implementation status | [docs/README.md](./docs/README.md) |

---

## Brand Palette

- **Deep Midnight:** `#071B2B`
- **Emerald:** `#087F68`
- **Digital Mint:** `#35D6A0`
- **Lime Signal:** `#C5F36B`

---

## Running Locally

```powershell
# 1. Corporate Website (http://localhost:3000)
cd dataray-website; pnpm dev

# 2. DataRay Core Dashboards (http://localhost:3001)
cd apps/platform; pnpm dev

# 3. DataRay Core API (http://localhost:4000/api/v1)
cd apps/api; pnpm start:dev
```
