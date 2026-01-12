import ToddlerSwing from "@/pages/productComponent/ToddlerSwing";
import React from "react"; 

export const metadata = {
  title: "Best Toddler Swings 2025 | Durable & Safe Swings for Toddlers",
  description:
    "Discover the best toddler swings of 2025. Compare swings designed for toddlers with sturdy build, safety harness, adjustable seat, and smooth swinging motion for fun and safety.",
  keywords: [
  "best baby swing", "best infant swing", 'best rocking bassinet', "best newborn swing", "best swing", "best baby swings", "best baby swings 2025"," best baby swings 2025", "best baby swings 2025",  
  ],
  alternates: {
    canonical: "https://bestbuyersview.com/best-toddler-swings",
  },
  openGraph: {
    title: "Best Toddler Swings 2025 | Durable & Safe Swings for Toddlers",
    description:
      "Explore top-rated toddler swings built for safety, durability and smooth swinging — perfect for preschoolers and toddlers.",
    url: "https://bestbuyersview.com/best-toddler-swings",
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
    title: "Best Toddler Swings 2025",
    description:
      "Compare the best toddler swings for safety, fun, and durability for preschoolers and toddlers.",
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

// ⭐ ARTICLE SCHEMA — Toddler Swing
function WebPageJsonLD() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Best Toddler Swings 2025",
    description:
      "Explore the best toddler swings with sturdy construction, safety harness, adjustable seats, and smooth swinging motion for toddlers.",
    articleSection: "Toddler Swings",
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
    mainEntityOfPage: "https://bestbuyersview.com/best-toddler-swings",
    url: "https://bestbuyersview.com/best-toddler-swings",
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
        name: "Toddler Swings",
        item: "https://bestbuyersview.com/best-toddler-swings",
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
     <ToddlerSwing/>
    </>
  );
}
