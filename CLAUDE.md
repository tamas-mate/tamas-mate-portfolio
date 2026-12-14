# Tamás Máté Portfolio

## Stack

- **Language / Runtime**: TypeScript, Node.js
- **Framework**: React with Vite
- **Styling**: Tailwind CSS 4
- **Key dependencies**: TanStack Query, Supabase, Swiper, i18next
- **Package manager**: pnpm (version pinned in `package.json`)

## Commands

```bash
# Install dependencies
pnpm install

# Start the development server
pnpm dev

# Build for production
pnpm build

# Preview the production build
pnpm preview

# Inspect the production bundle (writes stats.html, git-ignored)
pnpm analyze

# Check lint rules
pnpm lint

# Format files (writes changes)
pnpm pretty

# Check formatting without writing
pnpm format:check

# Run the tests once
pnpm test:run

# Run the tests in watch mode
pnpm test
```

CI (`.github/workflows/ci.yml`) runs `lint`, `format:check`, `build` and `test:run` on every push, and `main` requires it to pass. Tests live next to the code as `*.test.ts(x)`. Mock outside services (EmailJS, reCAPTCHA); never send real email from tests.

## Rules

- Keep application code in `src/`, using TypeScript and React components.
- Import from other folders with the `@/` alias; use `./` only for files in the same folder. ESLint enforces this (`no-restricted-imports`).
- Keep the page frame (components mounted once: `Header`, `Main`, `Footer`, navigation, controls, the toast host) in `src/components/layout/`, reusable interface components in `src/components/ui/` and page sections in `src/components/sections/`.
- Keep shared content typed as `Content`. The app loads remote content through Supabase and uses `src/data/content.json` as fallback content.
- Keep application providers in `src/main.tsx` and their contexts under `src/context/`.
- Put user facing text in the English, Hungarian, and Romanian locale files, and access it with `useTranslation`.
- Tailwind CSS 4 is imported in `src/index.css`. Prefer utility classes, keeping shared base styles and custom component styles there.
- Keep TypeScript strict and use type only imports for types.
- Read environment variables through Vite's `import.meta.env` using the `VITE_` prefix. Keep local values in `.env.local` and out of source control.

## Context files

<!-- Nested CLAUDE.md files are listed here as they are created -->

_Drafted by /audit from the repo, worth a quick human pass. Edit freely: once a line stops matching this draft, later runs treat it as curated and will flag rather than overwrite it._
