# Tamás Máté Portfolio

A fast, multi-language portfolio built with **Vite + React + Tailwind CSS (v4)**.\
It showcases projects, skills, and contact options with a focus on **performance**, **accessibility**, and **clean UX/UI**.

**Repo:** [https://github.com/tamas-mate/tamas-mate-portfolio](https://github.com/tamas-mate/tamas-mate-portfolio)

---

## ✨ Features

- **Fast & modern stack:** Vite + React 19 + Tailwind v4
- **Dark / Light theme:** CSS variables with `html.dark` toggle
- **Internationalization:** `i18next` + `react-i18next` (EN/RO/HU)
- **Contact form:** EmailJS + reCAPTCHA (v2) for spam protection
- **Toasts & UX feedback:** `react-toastify` with theme-aware colors
- **Data fetching & caching:** `@tanstack/react-query`
- **Image/gallery/slider:** `swiper`
- **Sticky section nav:** `react-scrollspy-navigation`
- **Hosted data:** Supabase (PostgREST client) for data storage
- **Code style & formatting:** Prettier

---

## 🧱 Tech Stack

- **Core:** `react`, `react-dom`, `vite`, `tailwindcss`
- **Styling:** Tailwind v4 (`@tailwindcss/vite`), CSS variables via `@theme`
- **i18n:** `i18next`, `react-i18next`
- **Forms & Email:** `@emailjs/browser`, `react-google-recaptcha`
- **Data:** `@tanstack/react-query`, `@supabase/postgrest-js`
- **UI/UX:** `react-toastify`, `swiper`, `react-scrollspy-navigation`
- **Tooling:** `prettier`

---

## 🏁 Getting Started

### Prerequisites

- Node `^22.18.0 || ^24.11.0 || ^26.0.0` (Node 26 LTS recommended; see `.nvmrc`)
- pnpm (version pinned in `package.json` → `packageManager`)

### Install

```bash
pnpm install
```

### Dev

```bash
pnpm run dev
```

### Build & Preview

```bash
pnpm run build
pnpm run preview
```

---

## ⚙️ Environment Variables

Copy the template and fill in the values:

```bash
cp .env.example .env.local
```

| Variables                                                                        | Used for                      | Where to get them                                                |
| -------------------------------------------------------------------------------- | ----------------------------- | ---------------------------------------------------------------- |
| `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`                             | Loading the portfolio content | your [Supabase](https://supabase.com/) project's API settings    |
| `VITE_RECAPTCHA_SITE_KEY`                                                        | Spam protection on the form   | [Google reCAPTCHA admin](https://www.google.com/recaptcha/admin) |
| `VITE_EMAILJS_PUBLIC_KEY`, `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID` | Sending contact form messages | the [EmailJS](https://www.emailjs.com/) dashboard                |

Without them the site still runs and shows the content from `src/data/content.json`; only the contact form needs its keys.

Vite only exposes `VITE_`-prefixed variables, and it builds them into the public JavaScript, so they are configuration, not secrets. Protection comes from each service's own settings (Supabase row-level security, the reCAPTCHA domain list).

💡 Never commit `.env.local`. On Vercel, set the same variables in the project settings.

## 🚀 Deployment on Vercel

- link project repo with Vercel
- set environment variables in project settings
- modify or leave basic framework settings
- deploy

## 📄 License

MIT © Tamás Máté

## 📬 Contact

- Website: [https://tamas-mate-portfolio.vercel.app/](https://tamas-mate-portfolio.vercel.app/)
- Email: `tamasmate.dev@gmail.com`
- GitHub: [https://github.com/tamas-mate](https://github.com/tamas-mate)
