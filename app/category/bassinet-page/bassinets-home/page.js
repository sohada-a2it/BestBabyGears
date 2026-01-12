import BassinetHome from "@/pages/productComponent/BassinetHome";
import React from "react"; 

export const metadata = {
  title: "Best Bassinets 2025 | Safe & Comfortable Sleep for Newborns",
  description:
    "Discover the best bassinets of 2025. Compare newborn bassinets with breathable mesh, adjustable height, rocking or stationary options, portability, and safety features.",
  keywords: [
"bassinets for babies", "bassinets for baby", "best bassinets for baby", "best bassinets 2025", "best bassinets 2024", "bassinets on sale"," bassinets that attach to bed", "stroller bassinets, best bedside bassinet", 

  ],
  alternates: {
    canonical: "https://bestbuyersview.com/best-bassinets",
  },
  openGraph: {
    title: "Best Bassinets 2025 | Safe & Comfortable Sleep for Newborns",
    description:
      "Explore top-rated bassinets for newborns with breathable mesh, safe design, and portability for convenient sleep.",
    url: "https://bestbuyersview.com/best-bassinets",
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
    title: "Best Bassinets 2025",
    description:
      "Compare the best bassinets for newborns for safety, comfort, and portability.",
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

// ⭐ ARTICLE JSON‑LD — Bassinet
function WebPageJsonLD() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Best Bassinets 2025",
    description:
      "Explore the best bassinets for newborns with breathable mesh, safe design, adjustable height, rocking or stationary options, and portability.",
    articleSection: "Bassinets",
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
    mainEntityOfPage: "https://bestbuyersview.com/best-bassinets",
    url: "https://bestbuyersview.com/best-bassinets",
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
        name: "Bassinets",
        item: "https://bestbuyersview.com/best-bassinets",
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
      <BassinetHome/>
    </>
  );
}
