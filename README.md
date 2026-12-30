# Marcello Ryan — Portfolio

Single-page portfolio for Marcello Ryan, Forward Deployed Engineer and Technical Lead. Next.js static export: the build writes plain HTML to `out/`, with no server runtime.

## Stack

- Next.js 16 App Router with `output: "export"`, React 19, TypeScript strict
- Tailwind CSS 4, design tokens in `src/app/globals.css`
- GSAP 3.13 loaded on demand for timeline, dialog, and SVG motion; the page honors `prefers-reduced-motion`
- Zod 4 schema for all portfolio data, validated at build time
- Bricolage Grotesque and Source Sans 3 through `next/font/google`

## Commands

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint
npm run typecheck
npm run build      # static export to out/
```

Deploy the `out/` directory to any static host.

## Content

- `src/data/portfolio.ts` holds the profile, contact links, case studies, expertise, and experience. `src/data/schema.ts` fails the build on missing fields.
- `recommendation.json` holds written recommendations. An entry with an empty `message` is hidden from the page.
- `public/cv/cv-marcello-ryan.pdf` is the file behind both Download CV links.
- `public/og-image.png` is the 1200×630 social preview.

Case studies open in a dialog with shareable URLs: `/#case-smart-city`, `/#case-enterprise-security`, `/#case-industrial-ai`.

## Environment

Put local values in `.env.local`. Contact details and profile links are required environment variables; set them locally in `.env.local` and as GitHub Actions repository variables for deployments. `.env.example` lists the non-personal keys.

| Variable | Purpose | Default |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical URL for metadata, JSON-LD, sitemap, robots | `https://marcelloryan.my.id` |
| `NEXT_PUBLIC_EMAIL` | Contact email | required |
| `NEXT_PUBLIC_WHATSAPP_URL`, `NEXT_PUBLIC_WHATSAPP_DISPLAY` | WhatsApp link and label | required |
| `NEXT_PUBLIC_LINKEDIN_URL`, `NEXT_PUBLIC_GITHUB_URL` | Profile links | required |
| `NEXT_PUBLIC_CV_PATH`, `NEXT_PUBLIC_CV_FILENAME` | CV path and download name | `/cv/cv-marcello-ryan.pdf` |
| `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` | Plausible analytics domain; empty leaves the script out | empty |

## Assets

- `src/app/icon.svg`, `src/app/favicon.ico`, and `src/app/apple-icon.png` cover browser tabs and home screen icons.
- `public/images/projects/*.svg` holds the three case study previews.
- `src/app/robots.ts` and `src/app/sitemap.ts` read `NEXT_PUBLIC_SITE_URL` during the build.

## Production

GitHub Pages deploys automatically on pushes to `main` via `.github/workflows/deploy.yml` (`https://marcellocello.github.io`):

1. Configure repository variables `NEXT_PUBLIC_EMAIL`, `NEXT_PUBLIC_WHATSAPP_URL`, `NEXT_PUBLIC_WHATSAPP_DISPLAY`, `NEXT_PUBLIC_LINKEDIN_URL`, and `NEXT_PUBLIC_GITHUB_URL`; `NEXT_PUBLIC_SITE_URL` points at the production origin.
2. For a custom domain, keep `public/CNAME` containing the domain and point the DNS records at GitHub Pages.

To build locally, put the required variables in `.env.local` before `npm run build`. The `out/` directory also works on Vercel, Cloudflare Pages, Netlify, or any static CDN. Cache `/_next/static/*` for a long time and keep HTML short-lived so new builds publish quickly.

## Checks

`.github/workflows/ci.yml` runs `npm run lint`, `npm run typecheck`, and `npm run build` on pushes and pull requests.
