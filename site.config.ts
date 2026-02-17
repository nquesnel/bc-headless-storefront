// =============================================================================
// SITE CONFIGURATION
// =============================================================================
// This is the ONLY file you need to edit to brand a new store.
// Change the values below, connect your BigCommerce store via .env.local,
// and deploy to Vercel. That's it.
// =============================================================================

export const siteConfig = {
  // ---------------------------------------------------------------------------
  // Brand
  // ---------------------------------------------------------------------------
  name: "Your Store Name",
  tagline: "Premium products for people who demand the best.",
  description:
    "Your store description for SEO. Keep it under 160 characters for best results in search.",
  url: "https://yourdomain.com",

  // ---------------------------------------------------------------------------
  // Navigation
  // ---------------------------------------------------------------------------
  nav: {
    /** Desktop + mobile primary nav links */
    main: [
      { href: "/collections", label: "Shop" },
      { href: "/collections", label: "Collections" },
      { href: "/about", label: "About" },
      { href: "/quote", label: "Quote" },
    ],
    /** Mobile secondary nav links */
    secondary: [
      { href: "/about", label: "About Us" },
      { href: "/quote", label: "Request a Quote" },
      { href: "/about#contact", label: "Contact" },
    ],
    /** Footer quick links */
    quickLinks: [
      { href: "/collections", label: "Shop All" },
      // Add your category links here once you set up BigCommerce categories
      { href: "/about", label: "About" },
      { href: "/about#contact", label: "Contact" },
    ],
  },

  // ---------------------------------------------------------------------------
  // Announcement Bar
  // ---------------------------------------------------------------------------
  announcement: {
    text: "Free Shipping on Orders Over $75",
    secondaryText: "Bulk Pricing Available", // hidden on mobile
  },

  // ---------------------------------------------------------------------------
  // Homepage Hero
  // ---------------------------------------------------------------------------
  hero: {
    title: ["The Art of the", "Right Easel"],
    subtitle:
      "Premium easels, brushes, and studio supplies for artists who demand the best.",
    backgroundImage:
      "https://images.unsplash.com/photo-1747311585699-d7a659864cac?w=1920&q=80",
    primaryCta: { label: "Shop Now", href: "/collections" },
    secondaryCta: { label: "Request Wholesale Pricing", href: "/quote" },
  },

  // ---------------------------------------------------------------------------
  // Featured Collections (Homepage)
  // ---------------------------------------------------------------------------
  collections: [
    {
      name: "Collection One",
      slug: "collection-one",
      description: "Short description of this collection",
      image: "https://images.unsplash.com/photo-1747311585699-d7a659864cac?w=600&h=750&fit=crop",
    },
    {
      name: "Collection Two",
      slug: "collection-two",
      description: "Short description of this collection",
      image: "https://images.unsplash.com/photo-1580493113011-ad79f792a7c2?w=600&h=750&fit=crop",
    },
    {
      name: "Collection Three",
      slug: "collection-three",
      description: "Short description of this collection",
      image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=600&h=750&fit=crop",
    },
    {
      name: "Collection Four",
      slug: "collection-four",
      description: "Short description of this collection",
      image: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=600&h=750&fit=crop",
    },
  ],

  // ---------------------------------------------------------------------------
  // Value Props (thin strip below hero)
  // ---------------------------------------------------------------------------
  valueProps: [
    "Free Shipping $75+",
    "Expert Curation",
    "Bulk Pricing",
    "30-Day Returns",
  ],

  // ---------------------------------------------------------------------------
  // B2B / Studio Types Section (Homepage)
  // ---------------------------------------------------------------------------
  studioTypes: {
    heading: "Built for Every Customer",
    subheading:
      "Whether you're an individual buyer or purchasing for an organization, we have you covered.",
    types: [
      {
        name: "Individual",
        features: [
          "Curated product selection",
          "Free shipping on $75+",
          "Easy returns",
          "Expert recommendations",
        ],
        cta: "Shop Now",
        href: "/collections",
      },
      {
        name: "Professional",
        features: [
          "Premium product lines",
          "Priority shipping",
          "Dedicated support",
          "Volume discounts",
        ],
        cta: "Shop Professional",
        href: "/collections",
      },
      {
        name: "Enterprise / Education",
        features: [
          "Bulk packs (10+ units)",
          "Volume discounts up to 30%",
          "NET-30 payment terms",
          "Dedicated account manager",
        ],
        cta: "Request Bulk Quote",
        href: "/quote",
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // Testimonials
  // ---------------------------------------------------------------------------
  testimonials: [
    {
      quote:
        "We ordered 30 units last fall. Bulk pricing saved us almost $2,000 and every item arrived in perfect condition. Already reordering.",
      name: "Brenda K.",
      title: "Purchasing Manager",
      initials: "BK",
    },
    {
      quote:
        "I've been in the industry 22 years and I'm very particular about quality. This is the first supplier I genuinely don't want to switch from. Rock solid.",
      name: "Tom N.",
      title: "Long-time Customer",
      initials: "TN",
    },
    {
      quote:
        "The quote process was painless — I sent a list on Monday, had pricing by Wednesday, and everything shipped within the week. Night and day from our old supplier.",
      name: "Liz O.",
      title: "Operations Manager",
      initials: "LO",
    },
  ],

  // ---------------------------------------------------------------------------
  // Newsletter Section
  // ---------------------------------------------------------------------------
  newsletter: {
    heading: "Stay in the Loop",
    subheading:
      "Get 10% off your first order, plus early access to new arrivals and exclusive offers.",
    successMessage:
      "Welcome! Check your inbox for your 10% off code.",
  },

  // ---------------------------------------------------------------------------
  // About Page
  // ---------------------------------------------------------------------------
  about: {
    heroImage:
      "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=1920&q=80",
    heading: "Founded by Experts, for Experts",
    story: [
      "Our store started when we realized something frustrating: finding quality products shouldn't be this hard. Between overpriced boutiques and unreliable online stores, buyers were settling for products that didn't match their standards.",
      "We set out to change that. Every product in our catalog has been tested by our team. We work directly with manufacturers to source materials that meet professional standards without the premium markup.",
      "Today, we serve thousands of customers across the country. From the individual buyer to enterprise teams, we believe the right products unlock potential.",
    ],
    milestones: [
      { year: "2020", event: "Founded and launched online" },
      { year: "2021", event: "Launched wholesale program" },
      { year: "2022", event: "Expanded to serve 500+ organizations" },
      { year: "2023", event: "Opened warehouse and distribution center" },
      { year: "2024", event: "10,000+ customers served nationwide" },
    ],
    values: [
      {
        title: "Quality First",
        description:
          "We test every product before it reaches you. If it doesn't meet our standards, we don't sell it.",
      },
      {
        title: "Expert-Owned",
        description:
          "We understand what you need because we need it too. Our recommendations come from experience, not a sales playbook.",
      },
      {
        title: "Sustainable Sourcing",
        description:
          "We partner with manufacturers who share our commitment to responsible materials and ethical labor practices.",
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // Quote Page
  // ---------------------------------------------------------------------------
  quote: {
    testimonial: {
      quote:
        "We placed a bulk order last fall. The pricing saved us almost $2,000 and every item arrived in perfect condition.",
      name: "Brenda K.",
      title: "Purchasing Manager",
    },
    benefits: [
      {
        title: "Volume Discounts up to 30%",
        desc: "The more you order, the more you save. Special pricing for orders of 10+ units.",
      },
      {
        title: "Dedicated Account Manager",
        desc: "A single point of contact who knows your needs and can expedite orders.",
      },
      {
        title: "NET-30 Payment Terms",
        desc: "Flexible payment terms for qualified organizations. No upfront payment required.",
      },
      {
        title: "Priority Shipping",
        desc: "Bulk orders ship within 2-3 business days with free freight on qualifying orders.",
      },
      {
        title: "Free Samples",
        desc: "Try before you buy. We'll send samples of any product for qualifying orders.",
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // Footer
  // ---------------------------------------------------------------------------
  footer: {
    tagline:
      "Premium products for people who demand the best.",
    /** B2B links in the third footer column */
    b2b: {
      heading: "For Organizations",
      description:
        "Dedicated support for bulk buyers. Volume discounts on orders of 10+ units.",
      links: [
        { href: "/collections?bulk=true", label: "Bulk Pricing" },
        { href: "/quote", label: "Request a Quote" },
      ],
    },
    /** Payment methods shown in footer */
    paymentMethods: ["Visa", "MC", "Amex", "PayPal"],
  },

  // ---------------------------------------------------------------------------
  // Social Links (set to null to hide)
  // ---------------------------------------------------------------------------
  social: {
    instagram: "#",
    facebook: "#",
    pinterest: "#",
  },

  // ---------------------------------------------------------------------------
  // Collection Page Metadata
  // Map your BigCommerce category slugs to images and descriptions.
  // These are used on the /collections index page as fallbacks.
  // ---------------------------------------------------------------------------
  categoryMeta: {
    // "category-slug": {
    //   image: "https://images.unsplash.com/...",
    //   description: "Description of this category.",
    // },
  } as Record<string, { image: string; description: string }>,
};

// =============================================================================
// THEME COLORS
// =============================================================================
// To change the color palette, edit src/app/globals.css @theme block.
// The template uses CSS custom properties so colors propagate everywhere:
//
//   --color-terracotta    → Primary accent (buttons, links, badges)
//   --color-sage          → Secondary accent (success states, checkmarks)
//   --color-charcoal      → Text and dark backgrounds
//   --color-warm-white    → Page background
//   --color-cream         → Section backgrounds
//   --color-stone-*       → Neutral scale (50-900)
//
// Rename the CSS variables if you want (e.g., "terracotta" → "brand"),
// but you'll also need to update the Tailwind class names in components.
// =============================================================================

export type SiteConfig = typeof siteConfig;
