import TravelBassinet from "@/pages/productComponent/TravelBassinet";
import React from "react"; 

export const metadata = {
  title: "Best Travel Bassinets 2025 | Portable & Safe Sleep for Babies",
  description:
    "Discover the best travel bassinets of 2025. Compare portable newborn bassinets with foldable design, breathable mesh, safe sleeping, lightweight construction, and easy transport for travel.",
  keywords: [
"bassinets for babies", "bassinets for baby", "best bassinets for baby", "best bassinets 2025", "best bassinets 2024", "bassinets on sale"," bassinets that attach to bed", "stroller bassinets, best bedside bassinet", 
  ],
  alternates: {
    canonical: "https://bestbuyersview.com/best-travel-bassinets",
  },
  openGraph: {
    title: "Best Travel Bassinets 2025 | Portable & Safe Sleep for Babies",
    description:
      "Explore top-rated travel bassinets with foldable design, breathable mesh, safe sleeping, lightweight construction, and portability for babies.",
    url: "https://bestbuyersview.com/best-travel-bassinets",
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
    title: "Best Travel Bassinets 2025",
    description:
      "Compare the best travel bassinets for safe, portable, and convenient sleep for babies while traveling.",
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

// ⭐ ARTICLE JSON‑LD — Travel Bassinet
function WebPageJsonLD() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Best Travel Bassinets 2025",
    description:
      "Compare the best travel bassinets for babies featuring foldable design, breathable mesh, safe sleeping, lightweight construction, and portability for travel.",
    articleSection: "Travel Bassinets",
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
    mainEntityOfPage: "https://bestbuyersview.com/best-travel-bassinets",
    url: "https://bestbuyersview.com/best-travel-bassinets",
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
        name: "Travel Bassinets",
        item: "https://bestbuyersview.com/best-travel-bassinets",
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
      <TravelBassinet/>
    </>
  );
}
