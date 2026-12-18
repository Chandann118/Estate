# Himalaya Estates Nepal (demo)
Next.js 14, TypeScript, Tailwind, lucide-react, React Hook Form.

    npm install && npm run dev      # http://localhost:3000

## Structure
- `app/` pages (home, listings, listings/[slug], buy, sell, about, contact, sitemap, robots)
- `components/` Navbar, Footer, PropertyCard, ListingsClient, HeroSearch, InquiryForm, Gallery, Steps
- `data/` properties.json (12), testimonials.json. Regenerate properties with `node scripts/gen.js`
- `lib/data.ts` agent details and helpers; `types/` interfaces

## Customize
Edit `agent` in `lib/data.ts`, the JSON files, and colors `ink` / `canvas` in `tailwind.config.ts`.
Set `NEXT_PUBLIC_SITE_URL` for sitemap and Open Graph URLs.

## Mocked vs. ready
Mocked: all forms (confirmation only, no email), image upload, property data, agent info, social links.
Ready to integrate: replace `onSubmit` in `InquiryForm.tsx` with an API call; swap `lib/data.ts` for a CMS or database.
