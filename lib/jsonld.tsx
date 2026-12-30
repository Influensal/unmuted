import type { QAItem } from "@/components/FAQAccordion";
import { CONTACT_EMAIL, ONE_LINER, SITE_NAME, SITE_URL } from "@/lib/site";
import { BRAND, PLAN, PILOT, MONTHLY_OUTPUT, PRICE_LINE } from "@/lib/offer";

/* Structured data (schema.org JSON-LD). Google, Bing and AI answer engines
   read these to understand who Unmuted Studio is, what it sells and for how much.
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
  alternateName: [BRAND.formerName, BRAND.short],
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

/* the one plan and the pilot, from lib/offer.ts (same numbers the pricing
   page shows) */
const monthly = (price: number) => ({
  "@type": "UnitPriceSpecification",
  price: String(price),
  priceCurrency: "USD",
  unitText: "MONTH",
  referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: "MON" },
});

export const service: Json = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${SITE_URL}/#service`,
  name: PLAN.name,
  serviceType: "Founder-led content team",
  description: ONE_LINER,
  provider: { "@id": ORG_ID },
  url: `${SITE_URL}/pricing`,
  audience: {
    "@type": "BusinessAudience",
    audienceType: "YC founders, in the batch or just after the raise",
  },
  areaServed: "Worldwide",
  offers: [
    {
      "@type": "Offer",
      name: PLAN.name,
      description: `${PRICE_LINE} with ${PLAN.noticeDays} days' notice. No setup fee. Each month: ${MONTHLY_OUTPUT.join("; ")}.`,
      url: `${SITE_URL}/pricing`,
      price: String(PLAN.monthlyPrice),
      priceCurrency: "USD",
      priceSpecification: monthly(PLAN.monthlyPrice),
    },
    {
      "@type": "Offer",
      name: `${PILOT.weeks}-week pilot`,
      description: `${PILOT.recordingHours} recording hours and about two weeks of content, made and posted. ${PILOT.refund} ${PILOT.rollover}`,
      url: `${SITE_URL}/start`,
      price: String(PILOT.price),
      priceCurrency: "USD",
    },
  ],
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

/* an article (guides, the comparison list), dated, written by the company */
export function article(opts: {
  path: string;
  headline: string;
  description: string;
  published: string;
  modified: string;
}): Json {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${SITE_URL}${opts.path}#article`,
    headline: opts.headline,
    description: opts.description,
    datePublished: opts.published,
    dateModified: opts.modified,
    mainEntityOfPage: `${SITE_URL}${opts.path}`,
    author: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
  };
}

/* the founder, on /about. Only fields that are actually known are included. */
export function person(opts: { name: string; jobTitle: string; sameAs?: string[] }): Json {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: opts.name,
    jobTitle: opts.jobTitle,
    worksFor: { "@id": ORG_ID },
    ...(opts.sameAs && opts.sameAs.length ? { sameAs: opts.sameAs } : {}),
  };
}

/* a testimonial video that is on the page */
export function videoObject(opts: {
  name: string;
  description: string;
  contentPath: string;
  thumbnailPath: string;
  uploadDate: string;
  transcript?: string;
}): Json {
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: opts.name,
    description: opts.description,
    contentUrl: `${SITE_URL}${opts.contentPath}`,
    thumbnailUrl: `${SITE_URL}${opts.thumbnailPath}`,
    uploadDate: opts.uploadDate,
    ...(opts.transcript ? { transcript: opts.transcript } : {}),
    publisher: { "@id": ORG_ID },
  };
}
