# Revanth Poojary — Hybrid Creative Portfolio

A dark-editorial and expressive creative portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **Lucide Icons**.

## Project Structure

- `src/app/` — App Router layout (`layout.tsx`), homepage (`page.tsx`), and Contact API route (`api/contact/route.ts`).
- `src/components/` — Reusable UI components (`Navbar`, `ThemeProvider`, `EditorialDecor`, `Reveal`, `CustomCursor`, `ProfileAvatar`, `ProjectCard`, `LightboxModal`, `VideoModal`, `SkillIcon`, `BrandIcons`, `PortfolioApp`).
- `src/sections/` — Dedicated page sections (`HeroSection`, `ShowreelSection`, `FeaturedWorkSection`, `SkillsBarSection`, `PhotographySection`, `VideographySection`, `VideoEditingSection`, `GraphicDesignSection`, `AboutSection`, `ExperienceSection`, `ServicesSection`, `ContactSection`, `Footer`).
- `src/data/` — Data-driven configuration (`site.ts`) and media catalog (`portfolio.ts`).
- `src/styles/` — Design tokens for Dark Mode (default) and Light Mode (`globals.css`).
- `public/images/` — Organized high-resolution images across `photography/`, `posters/`, `thumbnails/`, `branding/`, `graphic-design/`, and `profile/`.
- `public/videos/` — Web-ready H.264 + AAC-LC `.mp4` videos.
- `public/docs/` — Original PDF design deliverables.

## Running Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Updating Content & Social Links

- **Showreel video**: Set `siteConfig.showreel.defaultVideoId` in `src/data/site.ts` or add a new reel to `src/data/portfolio.ts`.
- **Profile photo**: Replace `public/images/profile/profile.jpg` (or update `profileImage` in `src/data/site.ts`).
- **Photos, Videos, Designs**: Edit `src/data/portfolio.ts` to add, reorder, or remove items.
- **Contact & Social links**: Edit `siteConfig.contact` in `src/data/site.ts` or set `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_INSTAGRAM_URL`, `NEXT_PUBLIC_INSTAGRAM_HANDLE`, and `NEXT_PUBLIC_LINKEDIN_URL` in `.env.local`.

## Contact Form Email Setup (Resend)

Copy `.env.example` to `.env.local` (and add the same variables in Vercel Project Settings → Environment Variables):

- `RESEND_API_KEY` — Secret API key from your Resend dashboard (never exposed to the client).
- `CONTACT_EMAIL` — Destination inbox that receives portfolio enquiries (e.g. `revanthr7474@gmail.com`).
- `RESEND_FROM_EMAIL` — Verified sender address in Resend (e.g. `Portfolio Contact <contact@yourdomain.com>`, or `Portfolio Contact <onboarding@resend.dev>` for initial Resend testing).

If `RESEND_API_KEY` or `CONTACT_EMAIL` is missing, `/api/contact` returns HTTP `503` and displays an honest error notice instead of faking a successful submission.
