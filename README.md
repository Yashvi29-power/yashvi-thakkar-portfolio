# Yashvi Thakkar — Portfolio

A premium, cybersecurity-themed personal portfolio built with Next.js 15, TypeScript, Tailwind CSS, and Framer Motion.

## Tech Stack

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS** (custom design tokens — see `tailwind.config.js`)
- **Framer Motion** (page-load and scroll-reveal animations)
- **lucide-react** (icon set)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Adding Your Resume

Drop your resume PDF into:

```
public/resume/Yashvi_Thakkar_Resume.pdf
```

The "Download Resume" button in the Hero section is already wired to this path — no code changes needed.

## Contact Form

The contact form sends mail through [Resend](https://resend.com). To make delivery work, set these environment variables before running locally or deploying:

- `RESEND_API_KEY`
- `RESEND_FROM_EMAIL` (optional, defaults to `Yashvi Thakkar <onboarding@resend.dev>`)

If `RESEND_API_KEY` is missing, the API returns a clear configuration error instead of pretending the mail was sent.

## Project Structure

```
app/
  layout.tsx          → root layout, fonts, metadata/SEO
  page.tsx             → assembles all sections
  globals.css           → design tokens, glass effect, cursor, scrollbar
  api/contact/route.ts   → contact form handler
  sitemap.ts            → dynamic sitemap
components/
  Navbar, Hero, About, Experience, Skills, Projects,
  Achievements, Certifications, Education, Contact, Footer
  NetworkCanvas.tsx     → animated node-graph background (canvas)
  ScanTerminal.tsx       → hero signature "scan" terminal
  CustomCursor.tsx       → custom cursor (desktop, fine pointer only)
  Reveal.tsx             → scroll-reveal wrapper
lib/data.ts             → all site content/data, centralized
public/
  favicon.svg, manifest.json, robots.txt, resume/
```

## Customizing Content

All text content (roles, experience, skills, projects, achievements, certifications, education) lives in `lib/data.ts`. Edit that file to update content without touching component code.

## Deploying to Vercel

1. Push this repo to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. Framework preset: **Next.js** (auto-detected). No special build settings needed.
4. Add any environment variables (e.g. `RESEND_API_KEY`) under Project Settings → Environment Variables.
5. Deploy.

Update `metadataBase` in `app/layout.tsx` and the sitemap URL in `app/sitemap.ts` / `public/robots.txt` to match your final production domain.

## Performance & Accessibility Notes

- Respects `prefers-reduced-motion` (animations and the canvas background degrade gracefully).
- All interactive elements have visible focus states (`:focus-visible`).
- Semantic HTML and `aria-label`s on icon-only buttons/links.
- Images/fonts are optimized via `next/font` (no extra network requests for Google Fonts at runtime).
