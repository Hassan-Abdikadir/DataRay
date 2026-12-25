# Infrastructure (`infrastructure/`)

Deployment, containerization, reverse-proxy, monitoring, and database operations:

- `docker/` — `api.Dockerfile`, `docker-compose.yml`, `docker-compose.dev.yml`, `docker-compose.prod.yml`
- `nginx/` — `nginx.conf` and virtual host configs (`sites/`)
- `monitoring/` — `prometheus/`, `grafana/`, `alerts/`
- `deployment/` — `production/`, `staging/`, `development/`
- `backups/` — `database-backup.sh` and `restore-database.sh`
