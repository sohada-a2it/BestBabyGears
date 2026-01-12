import ConvertibleCarSeat from "@/pages/productComponent/ConvertibleCarSeat";
import React from "react"; 

export const metadata = {
  title: "Best Convertible Car Seats 2025 | Safe & Adjustable Travel for Kids",
  description:
    "Discover the best convertible car seats of 2025. Compare rear-facing and forward-facing convertible car seats with adjustable recline, safety harness, side-impact protection, and easy installation for infants and toddlers.",
  keywords: [
"best car seats", "best car seats 2024",' best car seats 2025', 'best car seats for infants','best baby car seats', ' best toddler car seats'," best travel car seats",' best rotating car seats', 'best car seats for newborns', "best car seats for 1 year old", 'best convertible car seat', 'best booster car seat'," best car for 3 car seats", "best rated car seats for infants",' best car for baby seats', "best newborn car seats"
  ],
  alternates: {
    canonical: "https://bestbuyersview.com/best-convertible-car-seats",
  },
  openGraph: {
    title: "Best Convertible Car Seats 2025 | Safe & Adjustable Travel for Kids",
    description:
      "Explore top-rated convertible car seats with adjustable recline, safety harness, side-impact protection, and easy installation for infants and toddlers.",
    url: "https://bestbuyersview.com/best-convertible-car-seats",
    siteName: "Best Buyers View",
    type: "article",
    authors: ["Best Buyers View Editorial Team"],
  },
  authors: [
    {
      name: "Best Buyers View Editorial Team",
      url: "https://bestbuyersview.com",
    },
  ],
  publisher: {
    name: "Best Buyers View",
    url: "https://bestbuyersview.com",
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Convertible Car Seats 2025",
    description:
      "Compare the best convertible car seats for safe and adjustable travel for infants and toddlers.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

// ⭐ PUBLISHER JSON‑LD
function PublisherJsonLD() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Best Buyers View",
    url: "https://bestbuyersview.com",
    logo: "https://bestbuyersview.com/logo.png",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

// ⭐ AUTHOR JSON‑LD
function AuthorJsonLD() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Best Buyers View Editorial Team",
    url: "https://bestbuyersview.com",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

// ⭐ ARTICLE JSON‑LD — Convertible Car Seat
function WebPageJsonLD() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Best Convertible Car Seats 2025",
    description:
      "Compare the best convertible car seats for infants and toddlers featuring rear-facing and forward-facing modes, adjustable recline, safety harness, side-impact protection, and easy installation.",
    articleSection: "Convertible Car Seats",
    author: {
      "@type": "Person",
      name: "Best Buyers View Editorial Team",
    },
    publisher: {
      "@type": "Organization",
      name: "Best Buyers View",
      logo: {
        "@type": "ImageObject",
        url: "https://bestbuyersview.com/logo.png",
      },
    },
    mainEntityOfPage: "https://bestbuyersview.com/best-convertible-car-seats",
    url: "https://bestbuyersview.com/best-convertible-car-seats",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

// ⭐ BREADCRUMB JSON‑LD
function BreadcrumbJsonLD() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://bestbuyersview.com/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Convertible Car Seats",
        item: "https://bestbuyersview.com/best-convertible-car-seats",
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

export default function Page() {
  return (
    <>
      <PublisherJsonLD />
      <AuthorJsonLD />
      <WebPageJsonLD />
      <BreadcrumbJsonLD />

      {/* PAGE CONTENT */} 
      <ConvertibleCarSeat/>
    </>
  );
}
