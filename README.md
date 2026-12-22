# Revanth Poojary — Minimalist Creative Portfolio

A responsive, minimalist creative portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **Lucide Icons**.

## Project Structure

- `src/app/` — App Router layout (`layout.tsx`) and homepage (`page.tsx`).
- `src/components/` — Reusable UI components (`Navbar`, `ThemeProvider`, `ProfileAvatar`, `ProjectCard`, `LightboxModal`, `VideoModal`, `SkillIcon`, `BrandIcons`, `PortfolioApp`).
- `src/sections/` — Dedicated page sections (`HeroSection`, `SkillsBarSection`, `FeaturedWorkSection`, `PhotographySection`, `VideographySection`, `VideoEditingSection`, `GraphicDesignSection`, `AboutSection`, `ServicesSection`, `ExperienceSection`, `ContactSection`, `Footer`).
- `src/data/` — Data-driven configuration (`site.ts`) and media catalog (`portfolio.ts`).
- `src/styles/` — Global design tokens for Light & Dark palettes (`globals.css`).
- `public/media/` — Web-optimized photography, graphic designs, PDF documents, video reels, profile portrait, and extracted video poster frames.

## Running Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Updating Portfolio Content

- **Profile photo**: Replace `public/media/profile.jpg` (or update `profileImage` in `src/data/site.ts`).
- **Photos, Videos, Designs**: Edit `src/data/portfolio.ts` to add, reorder, or remove items.
- **Contact & Social links**: Edit `siteConfig.contact` in `src/data/site.ts` or override via `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_INSTAGRAM_URL`, and `NEXT_PUBLIC_INSTAGRAM_HANDLE` in `.env.local`.
