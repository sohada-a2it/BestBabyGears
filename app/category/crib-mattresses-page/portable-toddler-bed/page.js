import PortableToddlerBed from "@/pages/productComponent/PortableToddlerBed";
import React from "react"; 

export const metadata = {
  title: "Best Portable Toddler Beds 2025 | Safe & Comfortable Travel Sleep for Kids",
  description:
    "Discover the best portable toddler beds of 2025. Compare safe, comfortable, and travel-friendly beds for toddlers — lightweight, foldable, and easy-to-carry designs for home or on-the-go use.",
  keywords: [
"best crib mattress"," best infant crib mattress", 'best rated crib mattresses', 'best organic crib mattress', 'best cot mattress',' best crib mattresses 2025',' best crib mattresses 2025',
  ],
  alternates: {
    canonical: "https://bestbuyersview.com/best-portable-toddler-beds",
  },
  openGraph: {
    title: "Best Portable Toddler Beds 2025 | Safe & Comfortable Travel Sleep for Kids",
    description:
      "Explore top-rated portable toddler beds — lightweight, foldable, safe, and comfortable options for travel or home use.",
    url: "https://bestbuyersview.com/best-portable-toddler-beds",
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
    title: "Best Portable Toddler Beds 2025",
    description:
      "Compare the best portable toddler beds — foldable, lightweight, safe, and travel-friendly sleep options for toddlers.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

// Publisher JSON-LD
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

// Author JSON-LD
function AuthorJsonLD() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Best Buyers View Editorial Team",
    url: "https://bestbuyersview.com",
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}

// Article JSON-LD — Portable Toddler Bed
function WebPageJsonLD() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Best Portable Toddler Beds 2025",
    description:
      "Compare the best portable toddler beds — foldable, lightweight, safe, and comfortable sleep solutions for toddlers at home or on the go.",
    articleSection: "Portable Toddler Beds",
    author: { "@type": "Person", name: "Best Buyers View Editorial Team" },
    publisher: {
      "@type": "Organization",
      name: "Best Buyers View",
      logo: { "@type": "ImageObject", url: "https://bestbuyersview.com/logo.png" },
    },
    mainEntityOfPage: "https://bestbuyersview.com/best-portable-toddler-beds",
    url: "https://bestbuyersview.com/best-portable-toddler-beds",
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}

// Breadcrumb JSON-LD
function BreadcrumbJsonLD() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://bestbuyersview.com/" },
      { "@type": "ListItem", position: 2, name: "Portable Toddler Beds", item: "https://bestbuyersview.com/best-portable-toddler-beds" },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}

export default function Page() {
  return (
    <>
      <PublisherJsonLD />
      <AuthorJsonLD />
      <WebPageJsonLD />
      <BreadcrumbJsonLD />

      {/* PAGE CONTENT */} 
      <PortableToddlerBed/>
    </>
  );
}
