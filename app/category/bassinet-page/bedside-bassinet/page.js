import BedSideBassinet from "@/pages/productComponent/BedSideBassinet";
import React from "react"; 

export const metadata = {
  title: "Best Bedside Bassinets 2025 | Safe & Convenient Sleep for Newborns",
  description:
    "Discover the best bedside bassinets of 2025. Compare newborn bassinets designed for safe co-sleeping, adjustable height, breathable mesh sides, rocking or stationary options, and portability.",
  keywords: [
"bassinets for babies", "bassinets for baby", "best bassinets for baby", "best bassinets 2025", "best bassinets 2024", "bassinets on sale"," bassinets that attach to bed", "stroller bassinets, best bedside bassinet", 
  ],
  alternates: {
    canonical: "https://bestbuyersview.com/best-bedside-bassinets",
  },
  openGraph: {
    title: "Best Bedside Bassinets 2025 | Safe & Convenient Sleep for Newborns",
    description:
      "Explore top-rated bedside bassinets with adjustable height, breathable mesh, safe co-sleeping design, and portability for newborns.",
    url: "https://bestbuyersview.com/best-bedside-bassinets",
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
    title: "Best Bedside Bassinets 2025",
    description:
      "Compare the best bedside bassinets for safe and convenient co-sleeping with newborns.",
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

// ⭐ ARTICLE JSON‑LD — Bedside Bassinet
function WebPageJsonLD() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Best Bedside Bassinets 2025",
    description:
      "Compare the best bedside bassinets for safe co-sleeping with newborns, featuring adjustable height, breathable mesh, rocking or stationary options, and portability.",
    articleSection: "Bedside Bassinets",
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
    mainEntityOfPage: "https://bestbuyersview.com/best-bedside-bassinets",
    url: "https://bestbuyersview.com/best-bedside-bassinets",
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
        name: "Bedside Bassinets",
        item: "https://bestbuyersview.com/best-bedside-bassinets",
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
      <BedSideBassinet/>
    </>
  );
}
