# Lliffton Analytica Website

Professional marketing website for **Lliffton Analytica**, inspired by the layout and structure of [agriBORA](https://agribora.com/). Built with **Next.js** (App Router), **TypeScript**, and **Tailwind CSS**, with clear separation of concerns.

- **Content**: `src/config/`, `src/content/` — site config, navigation, and copy
- **Types**: `src/types/` — shared TypeScript types
- **Components**: `src/components/layout/`, `src/components/home/`, `src/components/ui/`
- **Pages**: `src/app/` — Home, About, Services, Solutions, Blog, Contact, Privacy

### Images (African-focused, no external links)

All images are **local** in `public/images/`. Placeholders are provided as `.svg`; replace them with your own **African-focused photos** (no white people) for a professional look.

- **Files**: `public/images/hero.svg`, `feature1.svg` … `solutionsHero.svg` (see `src/content/images.ts` for the full list).
- **To use your own photos**: Add files with the same names but `.jpg` or `.png` (e.g. `hero.jpg`), then in `src/content/images.ts` change the extension from `.svg` to `.jpg` (or use a helper that tries `.jpg` then `.svg`). Use one image per slot so none repeat.
- **Suggested sources** for free African agriculture/community imagery: Pexels, Pixabay (search e.g. “African farmers”, “East Africa agriculture”, “Kenya farming”), or your own photography.

### Site logo and favicon

Copy your **logo image** (e.g. `logo.png` from Downloads) into `public/logo.png`. It is used in the top bar (centered) and as the browser tab icon (favicon). If the file is missing, the header shows the text “Lliffton Analytica” as a fallback.

### Partner logos (Our Partners section)

Place partner logos in `public/partners/` and set paths in `src/content/partners.ts` (e.g. `/partners/partner-1.png`).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
# agri
