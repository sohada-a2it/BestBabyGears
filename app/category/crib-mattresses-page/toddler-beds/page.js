import ToddlerBeds from "@/pages/productComponent/ToddlerBeds";
import React from "react"; 

export const metadata = {
  title: "Best Toddler Beds 2025 | Safe & Comfortable Sleep for Kids",
  description:
    "Discover the best toddler beds of 2025. Compare safe, comfortable, and stylish beds designed for toddlers — with low height, guardrails, durable construction, and easy-to-clean surfaces.",
  keywords: [
"best crib mattress"," best infant crib mattress", 'best rated crib mattresses', 'best organic crib mattress', 'best cot mattress',' best crib mattresses 2025',' best crib mattresses 2025',
  ],
  alternates: {
    canonical: "https://bestbuyersview.com/best-toddler-beds",
  },
  openGraph: {
    title: "Best Toddler Beds 2025 | Safe & Comfortable Sleep for Kids",
    description:
      "Explore top-rated toddler beds — low height, safe, comfortable, and stylish options for your little ones.",
    url: "https://bestbuyersview.com/best-toddler-beds",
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
    title: "Best Toddler Beds 2025",
    description:
      "Compare the best toddler beds — low height, safe, durable, and comfortable sleep solutions for kids.",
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

// Article JSON-LD — Toddler Beds
function WebPageJsonLD() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Best Toddler Beds 2025",
    description:
      "Compare the best toddler beds — low height, safe, durable, and comfortable options suitable for young children transitioning from crib to bed.",
    articleSection: "Toddler Beds",
    author: { "@type": "Person", name: "Best Buyers View Editorial Team" },
    publisher: {
      "@type": "Organization",
      name: "Best Buyers View",
      logo: { "@type": "ImageObject", url: "https://bestbuyersview.com/logo.png" },
    },
    mainEntityOfPage: "https://bestbuyersview.com/best-toddler-beds",
    url: "https://bestbuyersview.com/best-toddler-beds",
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
      { "@type": "ListItem", position: 2, name: "Toddler Beds", item: "https://bestbuyersview.com/best-toddler-beds" },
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
      <ToddlerBeds/>
    </>
  );
}
