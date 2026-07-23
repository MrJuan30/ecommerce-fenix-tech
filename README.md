# Fenix Tech

Premium PC-gaming e-commerce site for Fenix Tech (Bogotá, Colombia). Spanish UI
(Colombian "tú" register), "white luxury tech" identity.

**Stack:** Node 20 · Next.js 15 (App Router, `src/`) · React 19 · TypeScript
(strict) · TailwindCSS 3.4 · Framer Motion · GSAP + ScrollTrigger · Lenis ·
zustand · zod · gray-matter · pdfkit · lucide-react.

## Setup

```bash
npm ci
npm run dev        # http://localhost:3000
```

### Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Local dev server |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run lint` | Next.js lint |

### Docker

```bash
docker build -t fenix-tech .
docker run -p 3000:3000 fenix-tech
```

## Architecture overview

- **Design tokens & motion system:** `tailwind.config.ts` + `src/app/globals.css`
  implement design.md §1 (colors, fluid Sora type, shadows, expo easing). The 14
  approved animations (A1–A14) are orchestrated as follows: one GSAP ticker drives
  Lenis smooth scroll + ScrollTrigger (`SmoothScrollProvider`), Framer Motion owns
  component/UI-state motion. A global `usePrefersReducedMotion()` gate collapses
  scroll effects to simple fades.
- **Content:** `content/products/*.md` (Markdown + frontmatter, Zod-validated at
  build time via `src/lib/content/products.ts`). Categories and editable business
  settings live in `content/categories.json` / `content/settings.json`.
- **Cart:** zustand store with `persist` (key `fenix-cart`) in
  `src/lib/cart/store.ts` — items plus cart-drawer UI state.
- **Checkout:** today the order is handed off to WhatsApp
  (`src/lib/whatsapp.ts` — `buildOrderMessage` template is contractual).
- **Payments seam:** `src/lib/payments/` defines a `PaymentProvider` interface
  with stub adapters for Mercado Pago, Wompi, Stripe and PayU;
  `src/app/api/payments/[provider]` answers 501 until one is activated.
- **Services seam:** `src/lib/services/types.ts` defines Inventory / Shipping /
  CRM interfaces with null adapters (future ERP/carrier/CRM integrations).
- **PDF catalog:** `GET /api/catalogo-pdf` generates a branded product catalog
  with pdfkit from the live content.

## Adding products

Two ways (both end in the same place — a Markdown file per product):

1. **Via the CMS (`/admin`):** Decap CMS (served from `public/admin/`) lets the
   client edit products, categories and settings through a friendly UI. Changes
   are committed back to the repo.
2. **Via Git:** commit a new file `content/products/<slug>.md` with the
   frontmatter contract from design.md §7.3 (title, brand, category, price in
   COP integer, stock, featured, images, shortDescription, specs) and the full
   Spanish description as the Markdown body. Invalid files fail the build with a
   clear Zod error listing every offending field.

Product images live in `public/products/<slug>-N.jpg`.

## Activating a payment provider

1. Implement the adapter in `src/lib/payments/<provider>.ts`
   (`createCheckoutSession` + `verifyWebhook`) — each stub lists its exact
   TODOs and required env vars.
2. Point the checkout UI at `POST /api/payments/<provider>` and handle the
   returned `CheckoutSession` (redirect or widget).
3. Add the provider's webhook route that calls `verifyWebhook` and updates the
   order.

## CMS OAuth note

Decap CMS at `/admin` authenticates against GitHub. In production it requires a
GitHub OAuth app (client id/secret) plus an OAuth provider endpoint
(e.g. Netlify's `https://api.netlify.com/auth/done` or a self-hosted
`decap-cms-github-oauth`). Set the provider URL in `public/admin/config.yml`
(`backend.base_url`) and add `GH_OAUTH_CLIENT_ID` / `GH_OAUTH_CLIENT_SECRET` to
the OAuth service — not to Next.js.

## Environment variables

| Variable | Default | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | `https://www.fenixtech.com.co` | metadataBase, sitemap, JSON-LD |
| `REVALIDATE_SECRET` | `fenix-dev-secret` | `POST /api/revalidate` CMS webhook |
