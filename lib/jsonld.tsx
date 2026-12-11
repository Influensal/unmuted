import type { QAItem } from "@/components/FAQAccordion";
import { CONTACT_EMAIL, ONE_LINER, SITE_NAME, SITE_URL } from "@/lib/site";

/* Structured data (schema.org JSON-LD). Google, Bing and AI answer engines
   read these to understand who Unmuted is, what it sells and for how much.
   Every fact here must match what the visible page says. */

type Json = Record<string, unknown>;

export function JsonLd({ data }: { data: Json | Json[] }) {
  return (
    <script
      type="application/ld+json"
      // "<" is escaped so no string in the data can close the script tag
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

const ORG_ID = `${SITE_URL}/#organization`;

export const organization: Json = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": ORG_ID,
  name: SITE_NAME,
  alternateName: "Unmuted Studio",
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/logo.png`,
  email: CONTACT_EMAIL,
  description: ONE_LINER,
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    email: CONTACT_EMAIL,
    url: `${SITE_URL}/start`,
  },
};

export const website: Json = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  publisher: { "@id": ORG_ID },
};

/* the three public plans, as shown on /pricing (components/sections/Pricing.tsx).
   Kept here as plain data because that file is a client component and its
   exports can't be read from server code. Update both together. */
const PLANS = [
  { name: "Signal", price: "2500", desc: "6 to 10 edited short videos, 8 to 12 LinkedIn posts and 15 to 20 tweets a month, published across LinkedIn, X and Instagram, plus a monthly results report." },
  { name: "Engine", price: "5000", desc: "20 to 25 edited short videos, 12 to 16 LinkedIn posts and 25 to 35 tweets a month, a newsletter, daily engagement across all channels and a monthly results report." },
  { name: "Broadcast", price: "8500", desc: "Everything in Engine plus long-form pieces, podcast placement and a dedicated senior strategist." },
];

export const service: Json = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${SITE_URL}/#service`,
  name: "Founder-led content team",
  serviceType: "Founder-led content agency",
  description: ONE_LINER,
  provider: { "@id": ORG_ID },
  url: `${SITE_URL}/`,
  audience: {
    "@type": "BusinessAudience",
    audienceType: "B2B startup founders who raised pre-seed, seed or Series A in the last 12 months",
  },
  areaServed: "Worldwide",
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Unmuted plans",
    itemListElement: PLANS.map((p) => ({
      "@type": "Offer",
      name: p.name,
      description: p.desc,
      url: `${SITE_URL}/pricing`,
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: p.price,
        priceCurrency: "USD",
        unitText: "MONTH",
        referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: "MON" },
      },
    })),
  },
};

export function faqPage(items: QAItem[], path: string): Json {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${SITE_URL}${path}#faq`,
    mainEntity: items.map((qa) => ({
      "@type": "Question",
      name: qa.q,
      acceptedAnswer: { "@type": "Answer", text: qa.a },
    })),
  };
}

export function breadcrumbs(trail: { name: string; path: string }[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...trail].map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: `${SITE_URL}${c.path}`,
    })),
  };
}
