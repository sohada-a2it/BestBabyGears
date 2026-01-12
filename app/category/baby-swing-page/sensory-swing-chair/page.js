import SensorySwingChair from "@/pages/productComponent/SensorySwingChair";
import React from "react"; 

export const metadata = {
  title: "Best Sensory Baby Swings 2025 | Calming & Stimulating Infant Swings Reviews",
  description:
    "Discover the best sensory baby swings of 2025. Compare baby swings designed to soothe and stimulate infants with gentle rocking, vibrations, calming motion, soft music, and safety harness for newborns and toddlers.",
  keywords: [
  "best baby swing", "best infant swing", 'best rocking bassinet', "best newborn swing", "best swing", "best baby swings", "best baby swings 2025"," best baby swings 2025", "best baby swings 2025",  
  ],
  alternates: {
    canonical: "https://bestbuyersview.com/best-sensory-baby-swings",
  },
  openGraph: {
    title: "Best Sensory Baby Swings 2025 | Calming & Stimulating Infant Swings",
    description:
      "Explore top-rated sensory baby swings with gentle motion, calming vibrations, soft music, and safety features — perfect for soothing and stimulating your baby.",
    url: "https://bestbuyersview.com/best-sensory-baby-swings",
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
    title: "Best Sensory Baby Swings 2025",
    description:
      "Find the best sensory baby swings with soothing motion, calming vibrations, music, and safety features for infants and toddlers.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

// PUBLISHER JSON‑LD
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

// AUTHOR JSON‑LD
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

// ARTICLE JSON‑LD (Sensory Baby Swing)
function WebPageJsonLD() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Best Sensory Baby Swings 2025",
    description:
      "Compare the best sensory baby swings with calming motion, gentle vibrations, soft music, and safety features — ideal for soothing and stimulating infants.",
    articleSection: "Sensory Baby Swings",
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
    mainEntityOfPage:
      "https://bestbuyersview.com/best-sensory-baby-swings",
    url: "https://bestbuyersview.com/best-sensory-baby-swings",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

// BREADCRUMB JSON‑LD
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
        name: "Sensory Baby Swings",
        item: "https://bestbuyersview.com/best-sensory-baby-swings",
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
      <SensorySwingChair/>
    </>
  );
}
