# Revanth Poojary — Hybrid Creative Portfolio

A dark-editorial and expressive creative portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **Lucide Icons**.

## Project Structure

- `src/app/` — App Router layout (`layout.tsx`), homepage (`page.tsx`), and Contact API route (`api/contact/route.ts`).
- `src/components/` — Reusable UI components (`Navbar`, `ThemeProvider`, `EditorialDecor`, `Reveal`, `CustomCursor`, `ProfileAvatar`, `ProjectCard`, `LightboxModal`, `VideoModal`, `SkillIcon`, `BrandIcons`, `PortfolioApp`).
- `src/sections/` — Dedicated page sections (`HeroSection`, `ShowreelSection`, `FeaturedWorkSection`, `SkillsBarSection`, `PhotographySection`, `VideographySection`, `VideoEditingSection`, `GraphicDesignSection`, `AboutSection`, `ExperienceSection`, `ServicesSection`, `ContactSection`, `Footer`).
- `src/data/` — Data-driven configuration (`site.ts`) and media catalog (`portfolio.ts`).
- `src/styles/` — Design tokens for Dark Mode (default) and Light Mode (`globals.css`).
- `public/media/` — Web-optimized photography, graphic designs, PDF documents, video reels, profile portrait, and extracted video poster frames.

## Running Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Updating Content & Social Links

- **Showreel video**: Set `siteConfig.showreel.defaultVideoId` in `src/data/site.ts` or add a new reel to `src/data/portfolio.ts`.
- **Profile photo**: Replace `public/media/profile.jpg` (or update `profileImage` in `src/data/site.ts`).
- **Photos, Videos, Designs**: Edit `src/data/portfolio.ts` to add, reorder, or remove items.
- **Contact & Social links**: Edit `siteConfig.contact` in `src/data/site.ts` or set `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_INSTAGRAM_URL`, `NEXT_PUBLIC_INSTAGRAM_HANDLE`, and `NEXT_PUBLIC_LINKEDIN_URL` in `.env.local`.

## Contact Form Delivery Setup

Copy `.env.example` to `.env.local` and configure one provider:

- **Resend**: Set `RESEND_API_KEY` and `CONTACT_TO_EMAIL` (plus optional `CONTACT_FROM_EMAIL`).
- **SMTP (Nodemailer)**: Set `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, and `CONTACT_TO_EMAIL`.
- **Webhook / Formspree**: Set `CONTACT_WEBHOOK_URL`.

If no delivery provider is configured on the server, `/api/contact` returns HTTP `503` and shows a transparent notice instead of faking a successful submission.
