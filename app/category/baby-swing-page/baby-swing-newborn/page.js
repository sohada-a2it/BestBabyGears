import React from "react"; 
import BabySwingNewborn from "@/pages/productComponent/BabySwingNewborn";

export const metadata = {
  title: "Best Baby Swings for Newborns 2025 | Safe & Soothing Infant Swings",
  description:
    "Discover the best baby swings for newborns in 2025. Compare infant swings with gentle rocking, soothing vibrations, adjustable recline, safety harness, and both battery and plug-in options.",
  keywords: [
  "best baby swing", "best infant swing", 'best rocking bassinet', "best newborn swing", "best swing", "best baby swings", "best baby swings 2025"," best baby swings 2025", "best baby swings 2025",  
  ],
  alternates: {
    canonical: "https://bestbuyersview.com/best-baby-swings-for-newborns",
  },
  openGraph: {
    title: "Best Baby Swings for Newborns 2025 | Safe & Soothing Infant Swings",
    description:
      "Explore top-rated baby swings for newborns with gentle motion, soothing vibrations, and safety features to comfort your little one.",
    url: "https://bestbuyersview.com/best-baby-swings-for-newborns",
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
    title: "Best Baby Swings for Newborns 2025",
    description:
      "Compare the best baby swings for newborns with safe, soothing, and adjustable features.",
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

// ⭐ ARTICLE SCHEMA — Baby Swing for Newborn
function WebPageJsonLD() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Best Baby Swings for Newborns 2025",
    description:
      "Compare the best baby swings for newborns with gentle rocking, soothing vibrations, adjustable recline, and safety harness features.",
    articleSection: "Baby Swings for Newborns",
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
      "https://bestbuyersview.com/best-baby-swings-for-newborns",
    url: "https://bestbuyersview.com/best-baby-swings-for-newborns",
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
        name: "Baby Swings for Newborns",
        item: "https://bestbuyersview.com/best-baby-swings-for-newborns",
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
       <BabySwingNewborn/>
    </>
  );
}
