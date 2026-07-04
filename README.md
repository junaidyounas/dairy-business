# Dairy Business Website Template

A bilingual (English / Arabic) Next.js marketing website for dairy and food stores. Pre-configured for **Ashtora Dairy & Food Store** in Doha, Qatar.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000/en](http://localhost:3000/en) or [http://localhost:3000/ar](http://localhost:3000/ar).

## Rebrand for a New Client

**Edit only these files:**

1. **[`BUSINESS.md`](./BUSINESS.md)** — all client-specific content (name, phone, address, products, SEO, theme colors, etc.)
2. **`public/images/`** — replace logo and product photos

The top of `BUSINESS.md` contains an AI rebrand guide mapping every YAML field to what it controls on the site.

**Do not edit** `components/` or `messages/` unless adding new features — those are shared template code.

After editing, run `npm run dev` and verify both `/en` and `/ar`.

## Tech Stack

- Next.js 16 (App Router)
- React 19, TypeScript
- Tailwind CSS v4
- next-intl (EN/AR with RTL)
- Framer Motion
- gray-matter (parses `BUSINESS.md` at build time)

## Pages

| Route | Description |
|-------|-------------|
| `/en`, `/ar` | Home |
| `/[locale]/products` | Product categories & showcase |
| `/[locale]/about` | Store story |
| `/[locale]/contact` | Map, hours, contact form, WhatsApp |

## Deployment

Deploy to [Vercel](https://vercel.com) (recommended):

```bash
npm run build
```

Set `NEXT_PUBLIC_SITE_URL` to your production domain for sitemap/robots.

## Contact Form

The contact form shows a success message on submit. To connect real delivery, wire `components/sections/Contact.tsx` to Formspree, Resend, or a `mailto:` link.

## License

Private — for client sales use.
