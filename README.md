# Masjid-finder
Locate nearby masjids across Davao del Norte instantly, check accurate daily prayer and Iqamah times, view facilities (wudu, women's section, aircon, Jumu'ah), and get turn-by-turn directions wherever you are.

## Tech Stack
- **Next.js** (App Router) + **TypeScript**
- **Tailwind CSS**
- **MapLibre GL JS** + **OpenFreeMap / OpenMapTiles**
- **Supabase** (PostgreSQL + PostGIS)

## Getting Started

1. Install dependencies and run the development server:

```bash
npm install
npm run dev
```

2. Open [http://localhost:3000](http://localhost:3000) in your browser.
3. *(Optional)* Copy `.env.local.example` to `.env.local`, add your Supabase URL and anon key, and run `supabase/schema.sql` in the Supabase SQL Editor.
