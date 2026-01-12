import SafestCarSeat from "@/pages/productComponent/SafestCarSeat";
import React from "react"; 

export const metadata = {
  title: "Safest Car Seats 2025 | Top-Rated & Safety-First Car Seats for Babies & Kids",
  description:
    "Discover the safest car seats of 2025. Compare top-rated infant, toddler and convertible car seats with advanced safety features — side‑impact protection, secure harness, crash‑tested designs, adjustable fit, and easy installation.",
  keywords: [
"best car seats", "best car seats 2024",' best car seats 2025', 'best car seats for infants','best baby car seats', ' best toddler car seats'," best travel car seats",' best rotating car seats', 'best car seats for newborns', "best car seats for 1 year old", 'best convertible car seat', 'best booster car seat'," best car for 3 car seats", "best rated car seats for infants",' best car for baby seats', "best newborn car seats"
  ],
  alternates: {
    canonical: "https://bestbuyersview.com/best-safest-car-seats",
  },
  openGraph: {
    title: "Safest Car Seats 2025 | Safety-First Picks for Infants & Kids",
    description:
      "Explore the safest car seats for babies and children — with crash-tested design, side-impact protection, secure harness, and premium safety features.",
    url: "https://bestbuyersview.com/best-safest-car-seats",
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
    title: "Safest Car Seats 2025",
    description:
      "Compare the top safest car seats with crash-tested designs, side‑impact protection and secure harness systems for infants, toddlers & kids.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

// Publisher JSON‑LD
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

// Author JSON‑LD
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

// Article JSON‑LD: Safest Car Seats
function WebPageJsonLD() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Safest Car Seats 2025",
    description:
      "Explore the safest car seats featuring crash-tested construction, side-impact protection, secure harness, adjustable fit, and reliable safety for infants and kids.",
    articleSection: "Safest Car Seats",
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
    mainEntityOfPage: "https://bestbuyersview.com/best-safest-car-seats",
    url: "https://bestbuyersview.com/best-safest-car-seats",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

// Breadcrumb JSON‑LD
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
        name: "Safest Car Seats",
        item: "https://bestbuyersview.com/best-safest-car-seats",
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
      <SafestCarSeat/>
    </>
  );
}
