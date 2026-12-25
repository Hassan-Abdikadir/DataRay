FROM node:22-alpine AS base
WORKDIR /app

COPY package.json pnpm-lock.yaml* ./
RUN corepack enable pnpm && pnpm install --frozen-lockfile || npm install

COPY . .
RUN npx prisma generate || true
RUN npm run build || true

EXPOSE 4000
CMD ["node", "dist/main.js"]
