// src/app/lightweight-stroller-page/lightweight-stroller-home/page.js
import LighweightStroller from "@/pages/productComponent/LighweightStroller";
import React from "react"; 

// ✅ Metadata (server)
export const metadata = {
  title: "Best Lightweight Strollers 2025 | Compact & Easy-to-Carry Baby Strollers",
  description:
    "Discover the best lightweight strollers of 2025. Compare compact, easy-to-carry strollers for infants and toddlers — perfect for travel, city use, and everyday convenience.",
  keywords: [
" best stroller",' best travel stroller','best baby stroller', 'best double stroller', 'best infant stroller', 'evenflo pivot stroller reviews',' evenflo stroller reviews', 'best car seat stroller combo', 'best jogging stroller','best umbrella stroller',  'best double stroller for infant and toddler',' best wagon stroller',' best lightweight stroller',' best compact stroller', "best running stroller", 'best travel stroller for airplane', "best stroller 2025", "best toddler stroller", "best cat stroller", "best stroller for twins", 
  ],
  alternates: {
    canonical: "https://bestbuyersview.com/best-lightweight-strollers",
  },
  openGraph: {
    title: "Best Lightweight Strollers 2025 | Compact & Easy-to-Carry Baby Strollers",
    description:
      "Explore top-rated lightweight strollers — compact, travel-friendly, and convenient options for infants and toddlers.",
    url: "https://bestbuyersview.com/best-lightweight-strollers",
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
    title: "Best Lightweight Strollers 2025",
    description:
      "Compare the best lightweight strollers — compact, travel-friendly, and easy-to-carry strollers for babies and toddlers.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

// ✅ Publisher JSON-LD
function PublisherJsonLD() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Best Buyers View",
    url: "https://bestbuyersview.com",
    logo: "https://bestbuyersview.com/logo.png",
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}

// ✅ Author JSON-LD
function AuthorJsonLD() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Best Buyers View Editorial Team",
    url: "https://bestbuyersview.com",
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}

// ✅ Article JSON-LD
function WebPageJsonLD() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Best Lightweight Strollers 2025",
    description:
      "Compare the best lightweight strollers — compact, travel-friendly, and easy-to-carry strollers suitable for infants and toddlers.",
    articleSection: "Lightweight Strollers",
    author: { "@type": "Person", name: "Best Buyers View Editorial Team" },
    publisher: {
      "@type": "Organization",
      name: "Best Buyers View",
      logo: { "@type": "ImageObject", url: "https://bestbuyersview.com/logo.png" },
    },
    mainEntityOfPage: "https://bestbuyersview.com/best-lightweight-strollers",
    url: "https://bestbuyersview.com/best-lightweight-strollers",
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}

// ✅ Breadcrumb JSON-LD
function BreadcrumbJsonLD() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://bestbuyersview.com/" },
      { "@type": "ListItem", position: 2, name: "Lightweight Strollers", item: "https://bestbuyersview.com/best-lightweight-strollers" },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}

// ✅ Page Component (server)
export default function Page() {
  return (
    <>
      <PublisherJsonLD />
      <AuthorJsonLD />
      <WebPageJsonLD />
      <BreadcrumbJsonLD />

      {/* Lightweight Strollers content */}
      <LighweightStroller/>
    </>
  );
}
