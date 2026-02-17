// =============================================================================
// Site-wide Constants — pulled from site.config.ts
// =============================================================================

import { siteConfig } from "../../site.config";

export const SITE_NAME = siteConfig.name;
export const SITE_DESCRIPTION = siteConfig.description;
export const SITE_URL = siteConfig.url;

// ---------------------------------------------------------------------------
// Navigation
// ---------------------------------------------------------------------------

export interface NavLink {
  label: string;
  href: string;
}

export const NAV_LINKS: NavLink[] = siteConfig.nav.main;

// ---------------------------------------------------------------------------
// Studio Types (for targeted marketing sections)
// ---------------------------------------------------------------------------

export interface StudioType {
  name: string;
  description: string;
  href: string;
}

export const STUDIO_TYPES: StudioType[] = siteConfig.studioTypes.types.map(
  (t) => ({
    name: t.name,
    description: t.features.join(". ") + ".",
    href: t.href,
  }),
);

// ---------------------------------------------------------------------------
// Value Propositions (for banners, footer, trust signals)
// ---------------------------------------------------------------------------

export interface ValueProp {
  title: string;
  description: string;
  icon: string;
}

export const VALUE_PROPS: ValueProp[] = [
  {
    title: "Free Shipping $75+",
    description: "Complimentary ground shipping on all orders over $75.",
    icon: "Truck",
  },
  {
    title: "Expert Curation",
    description:
      "Every product hand-selected by working professionals.",
    icon: "Award",
  },
  {
    title: "Bulk Pricing",
    description:
      "Tiered discounts for organizations and large orders. Save up to 25%.",
    icon: "Tags",
  },
  {
    title: "30-Day Returns",
    description:
      "Not satisfied? Return any unused item within 30 days for a full refund.",
    icon: "RotateCcw",
  },
];

// ---------------------------------------------------------------------------
// Pagination
// ---------------------------------------------------------------------------

export const DEFAULT_PAGE_SIZE = 12;
export const MAX_PAGE_SIZE = 48;

// ---------------------------------------------------------------------------
// Revalidation (ISR cache intervals in seconds)
// ---------------------------------------------------------------------------

/** Product list / category pages */
export const REVALIDATE_PRODUCTS = 3600; // 1 hour

/** Individual product detail pages */
export const REVALIDATE_PRODUCT_DETAIL = 1800; // 30 min

/** Category tree / navigation */
export const REVALIDATE_CATEGORIES = 7200; // 2 hours

/** Cart operations (no cache) */
export const REVALIDATE_CART = 0;
