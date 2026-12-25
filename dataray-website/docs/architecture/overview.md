# DataRay Website Architecture

Feature-oriented Next.js App Router structure designed for:
- Server Components by default (`src/app/(marketing)/*`)
- Isolated client interactivity (`src/components/*`, `src/features/*`)
- Clean integration boundary for **DataRay Core** (`src/config/core-bridge.ts`)
- Bilingual localization (`en` and `so`)
