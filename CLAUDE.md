# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start dev server at http://localhost:3000
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run ESLint
```

TypeScript type-checking (no dedicated script):
```bash
npx tsc --noEmit
```

## Stack

- **Next.js 16** with App Router (`app/` directory)
- **React 19**
- **TypeScript** (strict mode, path alias `@/*` maps to project root)
- **Tailwind CSS v4** (configured via `@tailwindcss/postcss` in `postcss.config.mjs`)
- **ESLint 9** with `eslint-config-next`

## Architecture

This is a fresh Next.js App Router project. The routing and rendering model:

- `app/layout.tsx` — root layout; wraps all pages, sets global fonts (Geist Sans/Mono via `next/font/google`) and global CSS
- `app/page.tsx` — the `/` route
- `app/globals.css` — global styles imported by the root layout

New routes are created by adding `page.tsx` files inside subdirectories of `app/`. Layouts, loading states, and error boundaries are co-located as `layout.tsx`, `loading.tsx`, and `error.tsx` within each route segment.

Server Components are the default; add `"use client"` at the top of a file only when browser APIs or React hooks are needed.
