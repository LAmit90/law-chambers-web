# Bhosale Law Chambers Associates LLP — Website

A modern, minimal, Bar Council of India–compliant website built with **Next.js 15 (App Router)**, **TypeScript**, and **Tailwind CSS v4**.

## Pre-Launch Checklist (Replace Editable Placeholders)

All firm details are centralized in **`src/config/firm.ts`**. Items wrapped in `[...]` are intentional placeholders so no unverified credentials or claims are ever published:

- [ ] Replace `emailDisplay` and `emailHref` with the chambers' verified email address
- [ ] Replace `officeAddressLines` / `officeAddressInline` suite number and PIN code
- [ ] Replace `leadAdvocate.name`, `designation`, `fullBio`, `qualifications`, `barEnrollment`, `experienceYears`, and `courtsAndForums`
- [ ] Replace `public/images/advocate-portrait.webp` with the advocate's actual studio portrait
- [ ] Update `socialLinks` with verified profile URLs (or remove unused entries)
- [ ] Set `NEXT_PUBLIC_SITE_URL` in `.env.local` to the production domain (used for canonical URLs, sitemap, robots.txt, and JSON-LD)
- [ ] Optional: Set `CONTACT_WEBHOOK_URL` in `.env.local` to forward validated contact enquiries from `/api/contact` to your email service, CRM, or database

## Routes

- `/` — Home Page (Hero, Chambers Introduction, 8 Practice Area Cards, Why Choose Us, Experience & Credentials, Contact CTA)
- `/about` — Editorial Advocate Profile & Legal Philosophy
- `/practice-areas` — Complete Practice Areas Overview
- `/practice-areas/[slug]` — 8 dedicated, statically generated practice area detail pages
- `/expertise` — Our Expertise & 4-Phase Methodology
- `/contact` — Office Details, Google Maps embed, WhatsApp, Click-to-call/email, & Validated Enquiry Form
- `/privacy-policy` — Privacy Policy & Bar Council of India Rule 36 Compliance Notice
- `/sitemap.xml` & `/robots.txt` — Auto-generated SEO files
- `examples/api-contact-route.ts` — Reference Next.js POST handler (Zod, honeypot, rate limiting) if later deployed on Node/Vercel

## GitHub Pages Hosting

This project is pre-configured for **static export (`output: "export"`)** via [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).

1. In GitHub, open **Settings → Pages**.
2. Under **Build and deployment → Source**, choose **GitHub Actions**.
3. Every push to `main` automatically builds `out/` with `basePath: "/law-chambers-web"` and deploys to:
   `https://lamit90.github.io/law-chambers-web/`
4. Because GitHub Pages is static-only, the Contact form validates all fields and offers pre-filled **WhatsApp** and **Email** dispatch buttons out of the box. To accept direct form submissions, add a repository variable `NEXT_PUBLIC_CONTACT_ENDPOINT` pointing to Formspree, Web3Forms, or your own backend API.

## Commands

```bash
npm install
npm run dev
npm run typecheck
npm run lint
npm run build
npm start
```
