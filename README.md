# Next.js Resume Page

A single-page resume web app built with **Next.js (App Router)** and styled with **Tailwind CSS**. The entire resume is written as JSX in `src/app/page.js` using semantic HTML elements. Built for Coding Project 03 (ISM3232).

## Tech Stack
- Next.js 16 (App Router)
- React
- Tailwind CSS v4

## How to Run Locally
1. Clone the repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Features Implemented (MVP)
- [x] Next.js App Router project scaffolded with Tailwind CSS
- [x] All resume content written as JSX in `src/app/page.js`
- [x] Real, complete personal information (no placeholder text)
- [x] Semantic HTML (`<header>`, `<main>`, `<section>`, `<footer>`)
- [x] Logical heading hierarchy (`<h1>` for name, `<h2>` for sections)
- [x] Education section
- [x] Work experience section
- [x] Projects section
- [x] Skills section
- [x] Certifications and leadership sections
- [x] Styled entirely with Tailwind utility classes via `className`
- [x] `globals.css` cleaned to the Tailwind directive only (no custom CSS)
- [x] Descriptive, accessible link labels
- [x] Runs with no console or build errors

## Known Issues / Limitations
- Layout is optimized for a standard desktop viewport.
- Content is static (no data fetching or components yet — that comes in later modules).

## Author
Tyler Dobson
