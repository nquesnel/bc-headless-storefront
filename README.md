# BigCommerce Headless Storefront Template

A production-ready headless BigCommerce storefront built with Next.js 16, Tailwind CSS v4, and Framer Motion. Designed as a white-label template — edit one config file, connect your BigCommerce store, deploy to Vercel.

**Demo:** [artisteaselshop.com](https://artisteaselshop.com)

---

## Quick Start (5 minutes)

### 1. Clone and install

```bash
git clone https://github.com/your-org/bc-headless-storefront.git my-store
cd my-store
pnpm install
```

### 2. Connect BigCommerce

Copy the environment template and fill in your credentials:

```bash
cp .env.example .env.local
```

You need 4 values from your BigCommerce admin:

| Variable | Where to find it |
|----------|-----------------|
| `BIGCOMMERCE_STORE_HASH` | Your admin URL: `store-XXXXX.mybigcommerce.com` → `XXXXX` |
| `BIGCOMMERCE_ACCESS_TOKEN` | Store Settings → API Accounts → Create API Account |
| `BIGCOMMERCE_CHANNEL_ID` | Usually `1` (your default storefront) |
| `BIGCOMMERCE_CUSTOMER_IMPERSONATION_TOKEN` | See below |

**Generate a Customer Impersonation Token:**

```bash
curl -X POST \
  "https://api.bigcommerce.com/stores/{store_hash}/v3/storefront/api-token-customer-impersonation" \
  -H "X-Auth-Token: {access_token}" \
  -H "Content-Type: application/json" \
  -d '{"channel_id": 1, "expires_at": 1893456000}'
```

### 3. Brand it

Open `site.config.ts` — this is the **only file you need to edit** to rebrand the entire store:

```typescript
export const siteConfig = {
  name: "Your Store Name",
  tagline: "Your tagline here",
  url: "https://yourdomain.com",
  // ... hero content, nav links, testimonials, about page, etc.
};
```

Everything flows from this file: header, footer, SEO metadata, JSON-LD, hero, testimonials, about page, quote page, and newsletter.

### 4. Run it

```bash
pnpm dev
```

Open [localhost:3000](http://localhost:3000). Products load from your BigCommerce store.

### 5. Deploy

```bash
# Push to GitHub, then:
vercel --prod
```

Add your `.env.local` variables in the Vercel dashboard under Settings → Environment Variables.

---

## What's Included

### Pages
- **Homepage** — Hero, value props, featured collections, B2B studio types, featured products, testimonials, newsletter
- **Collection pages** (`/collections/[slug]`) — Category browsing with filters and sort
- **Product detail pages** (`/products/[slug]`) — Gallery, variants, bulk pricing tiers, related products
- **Cart** (`/cart`) — Full cart management → BigCommerce hosted checkout
- **Quote request** (`/quote`) — B2B form with benefits panel
- **About** (`/about`) — Timeline, values, CTA

### Features
- **BigCommerce Storefront GraphQL API** for products, categories, cart
- **Hosted checkout redirect** — no PCI headaches
- **Zustand cart store** with API-backed persistence (httpOnly cookie)
- **Framer Motion** scroll reveals and page transitions
- **ADA/WCAG 2.1 AA** compliant (skip nav, focus management, ARIA, reduced motion)
- **JSON-LD** structured data (Organization, Product, BreadcrumbList)
- **ISR caching** with configurable revalidation intervals
- **Bulk pricing tiers** displayed on product pages
- **Responsive** from 375px to 1440px+

### Design System
- **Palette:** Terracotta primary, sage secondary, warm stone neutrals
- **Typography:** Playfair Display (headings) + Inter (body)
- **Shadows:** Soft, medium, elevated
- **Canvas texture** utility for premium feel
- **Custom scrollbar** styling

---

## Architecture

```
site.config.ts              ← Brand configuration (edit this)
src/
├── app/                    ← Next.js App Router pages
│   ├── api/cart/           ← Cart API (proxies to BigCommerce)
│   ├── api/checkout/       ← Checkout redirect URL generation
│   ├── collections/        ← Category pages
│   ├── products/           ← Product detail pages
│   ├── cart/               ← Cart page
│   ├── quote/              ← B2B quote form
│   └── about/              ← About page
├── components/
│   ├── home/               ← Homepage sections
│   ├── layout/             ← Header, footer, mobile nav
│   ├── products/           ← Product card, gallery, filters
│   ├── cart/               ← Cart drawer, icon
│   └── ui/                 ← Primitives (button, input, skeleton)
├── lib/
│   └── bigcommerce/        ← GraphQL client, queries, mutations, types
└── stores/
    └── cart-store.ts       ← Zustand cart state
```

### Cart Flow

```
Add to Cart → POST /api/cart → BigCommerce createCart/addLineItems → httpOnly cookie
View Cart → GET /api/cart → BigCommerce getCart by entity ID
Checkout → POST /api/checkout → createCartRedirectUrls → redirect to BC hosted checkout
```

---

## Customization

### Colors

Edit `src/app/globals.css` — the `@theme` block at the top:

```css
@theme {
  --color-terracotta: #C4623A;     /* Your primary accent */
  --color-sage: #7A8B6F;           /* Your secondary accent */
  --color-charcoal: #2C2C2C;       /* Text color */
  --color-warm-white: #FAF8F5;     /* Background */
  --color-cream: #F5F0EB;          /* Section backgrounds */
}
```

### Fonts

Edit `src/app/layout.tsx` — swap the Google Font imports:

```typescript
const heading = Your_Font({ subsets: ["latin"], variable: "--font-heading" });
const body = Your_Font({ subsets: ["latin"], variable: "--font-body" });
```

### Content

Everything in `site.config.ts`:

- `hero` — Title, subtitle, background image, CTA buttons
- `collections` — Homepage featured collection cards
- `testimonials` — Customer quotes
- `about` — Story paragraphs, milestones, values
- `nav` — Header, mobile, footer links
- `announcement` — Top banner text
- `newsletter` — Heading, subheading, success message

### Category Images

Map your BigCommerce category slugs to images in `site.config.ts`:

```typescript
categoryMeta: {
  "my-category": {
    image: "/images/my-category.jpg",
    description: "Category description here.",
  },
},
```

---

## Tech Stack

| Technology | Purpose |
|-----------|---------|
| Next.js 16 | App Router, RSC, ISR, API routes |
| Tailwind CSS v4 | CSS-first config, design tokens |
| Framer Motion | Animations, scroll reveals |
| Zustand | Cart state management |
| React Hook Form | Quote request form |
| Zod | Schema validation |
| BigCommerce Storefront GraphQL | Product/category/cart data |
| BigCommerce Management REST API | Token generation |

---

## License

MIT — use it however you want.
