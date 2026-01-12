import BabySwingInfants from "@/pages/productComponent/BabySwingInfants";
import React from "react"; 

export const metadata = {
  title: "Best Infant Baby Swings 2025 | Safe & Soothing Baby Swing Reviews",
  description:
    "Discover the best infant baby swings of 2025. Compare baby swings for newborns with gentle rocking, soothing vibrations, adjustable recline, safety harness, and both battery and plug-in options.",
  keywords: [
  "best baby swing", "best infant swing", 'best rocking bassinet', "best newborn swing", "best swing", "best baby swings", "best baby swings 2025"," best baby swings 2025", "best baby swings 2025",  
  ],
  alternates: {
    canonical: "https://bestbuyersview.com/best-infant-baby-swings",
  },
  openGraph: {
    title: "Best Infant Baby Swings 2025 | Safe & Soothing Newborn Swings",
    description:
      "Explore top-rated infant baby swings with gentle motion, vibrations, and safety features to comfort your newborn.",
    url: "https://bestbuyersview.com/best-infant-baby-swings",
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
    title: "Best Infant Baby Swings 2025",
    description:
      "Compare the best infant baby swings for newborns with safe and soothing features.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

// ⭐ PUBLISHER JSON-LD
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

// ⭐ AUTHOR JSON-LD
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

// ⭐ ARTICLE SCHEMA — Infant Baby Swing
function WebPageJsonLD() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Best Infant Baby Swings 2025",
    description:
      "Explore the best infant baby swings for newborns with gentle rocking, soothing vibrations, adjustable recline, and safety harness.",
    articleSection: "Infant Baby Swings",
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
    mainEntityOfPage: "https://bestbuyersview.com/best-infant-baby-swings",
    url: "https://bestbuyersview.com/best-infant-baby-swings",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

// ⭐ BREADCRUMB SCHEMA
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
        name: "Infant Baby Swings",
        item: "https://bestbuyersview.com/best-infant-baby-swings",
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
      <BabySwingInfants/>
    </>
  );
}
