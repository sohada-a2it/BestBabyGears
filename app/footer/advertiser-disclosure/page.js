import Adviser from "@/pages/footerPage/Adviser";
import React from "react"; 
export const metadata = {
  title: "Advisor Disclosure | Best Baby Gear",
  description:
    "Read the advisor disclosure for Best Baby Gear to understand our commitment to unbiased, honest product reviews and affiliate partnerships.",
  keywords: [
    "advisor disclosure",
    "affiliate disclosure",
    "best baby gear",
    "unbiased baby product reviews",
    "affiliate partnerships",
  ],
  alternates: {
    canonical: "https://bestbabygear.com/advisor-disclosure",
  },
  openGraph: {
    title: "Advisor Disclosure | Best Baby Gear",
    description:
      "Learn how Best Baby Gear provides honest, unbiased reviews while maintaining affiliate partnerships with transparency.",
    url: "https://bestbabygear.com/advisor-disclosure",
    siteName: "Best Baby Gear",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Advisor Disclosure | Best Baby Gear",
    description:
      "Discover how Best Baby Gear stays transparent with unbiased baby product reviews and affiliate relationships.",
  },
   authors: [{ name: "A2it" }],
  publisher: "A2it",
  robots: {
    index: true,
    follow: true,
  },
};

// ORGANIZATION SCHEMA
function OrganizationJsonLD() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Best Baby Gear",
    url: "https://bestbabygear.com",
    logo: "https://bestbabygear.com/logo.png",
    sameAs: [
      "https://www.facebook.com/bestbabygear",
      "https://www.linkedin.com/company/bestbabygear",
      "https://www.youtube.com/@bestbabygear",
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

// WEBPAGE SCHEMA
function WebPageJsonLD() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Advisor Disclosure | Best Baby Gear",
    description:
      "Disclosure about affiliate partnerships and our commitment to unbiased, honest baby product reviews at Best Baby Gear.",
    url: "https://bestbabygear.com/advisor-disclosure",
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

// BREADCRUMB SCHEMA
function BreadcrumbJsonLD() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://bestbabygear.com/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Advisor Disclosure",
        item: "https://bestbabygear.com/advisor-disclosure",
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
} 
// EXPORT DEFAULT PAGE
export default function Page() {
  return (
    <>
      {/* JSON-LD SCHEMAS */}
      <OrganizationJsonLD />
      <WebPageJsonLD />
      <BreadcrumbJsonLD />

      {/* PAGE CONTENT */} 
      <Adviser/>
    </>
  );
}
