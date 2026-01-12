// src/app/airplane-stroller-page/airplane-stroller-home/page.js
import AirplaneStroller from "@/pages/productComponent/AirplaneStroller";
import React from "react"; 

// ✅ Metadata (server)
export const metadata = {
  title: "Best Airplane Strollers 2025 | Lightweight & Travel-Friendly Strollers",
  description:
    "Discover the best airplane strollers of 2025. Compare lightweight, compact, and travel-friendly strollers ideal for air travel and on-the-go families.",
  keywords: [
" best stroller",' best travel stroller','best baby stroller', 'best double stroller', 'best infant stroller', 'evenflo pivot stroller reviews',' evenflo stroller reviews', 'best car seat stroller combo', 'best jogging stroller','best umbrella stroller',  'best double stroller for infant and toddler',' best wagon stroller',' best lightweight stroller',' best compact stroller', "best running stroller", 'best travel stroller for airplane', "best stroller 2025", "best toddler stroller", "best cat stroller", "best stroller for twins", 

  ],
  alternates: {
    canonical: "https://bestbuyersview.com/best-airplane-strollers",
  },
  openGraph: {
    title: "Best Airplane Strollers 2025 | Lightweight & Travel-Friendly Strollers",
    description:
      "Explore top-rated airplane strollers — compact, lightweight, and convenient options for traveling families with infants and toddlers.",
    url: "https://bestbuyersview.com/best-airplane-strollers",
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
    title: "Best Airplane Strollers 2025",
    description:
      "Compare the best airplane strollers — lightweight, compact, and travel-friendly options for infants and toddlers.",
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
    headline: "Best Airplane Strollers 2025",
    description:
      "Compare the best airplane strollers — lightweight, compact, and travel-friendly strollers suitable for infants and toddlers.",
    articleSection: "Airplane Strollers",
    author: { "@type": "Person", name: "Best Buyers View Editorial Team" },
    publisher: {
      "@type": "Organization",
      name: "Best Buyers View",
      logo: { "@type": "ImageObject", url: "https://bestbuyersview.com/logo.png" },
    },
    mainEntityOfPage: "https://bestbuyersview.com/best-airplane-strollers",
    url: "https://bestbuyersview.com/best-airplane-strollers",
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
      { "@type": "ListItem", position: 2, name: "Airplane Strollers", item: "https://bestbuyersview.com/best-airplane-strollers" },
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

      {/* Airplane Strollers content */}
      <AirplaneStroller/>
    </>
  );
}
