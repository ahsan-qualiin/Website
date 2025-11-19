# React + Tailwind + Lucide + Supabase Starter

Quick-start Vite + React starter with Tailwind CSS, Lucide icons, and Supabase client setup.

## Setup

1. Install deps:
   ```bash
   npm install
   ```
2. Add environment variables in `.env.local`:
   ```
   VITE_SUPABASE_URL=https://your-project.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-key
   ```
3. Run dev server:
   ```bash
   npm run dev
   ```

## Notes

- This template uses React Router and a single `MainLayout` that includes Header, Footer, and Menu.
- Pages are in `src/pages`. Swap the `Outlet` content by adding new routes in `src/App.jsx`.
- Do NOT commit `.env.local` or service_role keys.
