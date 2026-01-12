import AffortableBabySwing from "@/pages/productComponent/AffortableBabySwing";
import React from "react"; 

export const metadata = {
  title: "Best Affordable Baby Monitors 2025 | Budget-Friendly Monitors Under $100",
  description:
    "Explore the best affordable baby monitors of 2025. Budget-friendly video and audio monitors under $50 and $100 with clear sound, long range, night vision, and reliable performance.",
  keywords: [
   "best baby swing", "best infant swing", 'best rocking bassinet', "best newborn swing", "best swing", "best baby swings", "best baby swings 2025"," best baby swings 2025", "best baby swings 2025",   
  ],
  alternates: {
    canonical: "https://bestbuyersview.com/best-affordable-baby-monitors",
  },
  openGraph: {
    title: "Best Affordable Baby Monitors 2025 | Budget Video & Audio Monitors",
    description:
      "Find the best budget baby monitors under $50 and $100 with reliable sound, good range, and essential features for parents.",
    url: "https://bestbuyersview.com/best-affordable-baby-monitors",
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
    title: "Best Affordable Baby Monitors 2025",
    description:
      "Discover affordable baby monitors that fit your budget without compromising essential features.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

// ⭐ PUBLISHER SCHEMA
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

// ⭐ AUTHOR SCHEMA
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

// ⭐ ARTICLE SCHEMA — Affordable Baby Monitors
function WebPageJsonLD() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Best Affordable Baby Monitors 2025",
    description:
      "See the best affordable baby monitors under $50 and $100 with reliable sound quality, long range, and essential features.",
    articleSection: "Affordable Baby Monitors",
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
      "https://bestbuyersview.com/best-affordable-baby-monitors",
    url: "https://bestbuyersview.com/best-affordable-baby-monitors",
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
        name: "Affordable Baby Monitors",
        item: "https://bestbuyersview.com/best-affordable-baby-monitors",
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
      <AffortableBabySwing/>
    </>
  );
}
