# 🦜 PARROT — Good English

A modern, elegant, **bilingual (Arabic / English)** marketing website for an English-courses academy, showcasing **16 specialized programs**.

Built with **Next.js 14 (App Router)** + **Tailwind CSS** + **Framer Motion**.

---

## ✨ Features

- **Bilingual with one-click switch** (🇬🇧 EN / 🇪🇬 AR) — full **RTL ⇄ LTR** layout flip, with the language saved in the browser.
- **Brand identity from the logo** — PARROT red `#E2231A`, green `#43B649`, navy `#232B3E`.
- **16 course cards** with real themed photos + a category filter (General / Exams / Business / Kids & Teens / Skills).
- Smooth scroll-reveal animations, floating cards, and an animated trust marquee.
- Fully **responsive** + **SEO-ready** (metadata, semantic sections, fast static export).
- Reusable PARROT logo as a crisp **SVG** (no image dependency).

## 🧩 Sections

`Navbar` → `Hero` → `Trust marquee` → `Why us (Features)` → `Courses (16)` → `Levels (CEFR A1–C2)` → `How it works` → `Testimonials` → `Pricing` → `FAQ` → `CTA + Contact form` → `Footer` + floating WhatsApp button.

## 🚀 Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # run the production build
```

## 🖼️ Replacing the images

- **Course photos** are stored **locally** in `public/courses/` (one `.jpg` per course slug) — real themed stock photos, so there is zero runtime dependency and the site works offline.
  To use your own photo for a course, just replace the matching file in `public/courses/` (keep the same filename) — or change the path in [`data/courses.js`](data/courses.js).
- **Hero & avatars** live in `public/hero/` and `public/avatars/`.
- **Logo:** the vector recreation lives in [`components/Logo.jsx`](components/Logo.jsx). To use the original artwork instead, place it at `public/logo.png` and swap the `<ParrotMark/>` for a `next/image`.

## ✏️ Editing content

- All text (both languages) is in [`data/translations.js`](data/translations.js).
- Course names, levels, durations & accent colors are in [`data/courses.js`](data/courses.js).

## 📦 Deploy

Push to GitHub and import into **[Vercel](https://vercel.com)** — zero config. Or `npm run build` and host the output anywhere that runs Node.

---

© PARROT — Good English.
