// app/blog/high-chairs/page.jsx
import HighChairPage from "@/pages/blogPage/HighChairPage";
import React from "react"; 

// PAGE METADATA (Server Component Only)
export const metadata = {
  title: "Best Baby High Chairs 2025 | Baby Gear Blog",
  description:
    "Explore the safest and most comfortable baby high chairs of 2025. Expert buying guides, reviews, adjustable high chair comparisons, and feeding-time tips.",
  keywords: [
    "baby high chair",
    "best high chair",
    "foldable high chair",
    "infant feeding chair",
    "baby feeding gear",
    "high chair reviews",
    "high chair 2025",
  ],
  alternates: {
    canonical: "https://yourwebsite.com/high-chairs",
  },
  openGraph: {
    title: "Best Baby High Chairs 2025 | Baby Gear Blog",
    description:
      "Top-rated baby high chairs with safety harnesses, adjustable heights, easy-to-clean trays, and top recommendations for 2025.",
    url: "https://yourwebsite.com/high-chairs",
    siteName: "Baby Gear Blog",
    type: "website",
    images: [
      {
        url: "/images/highchairBanner.png",
        width: 800,
        height: 600,
        alt: "Best Baby High Chairs",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Baby High Chairs 2025",
    description:
      "Top-rated baby high chairs for feeding time. Adjustable, safe, durable, and easy to clean.",
    images: ["/images/highchairBanner.png"],
  },
  authors: [{ name: "A2it" }],
  publisher: "A2it",
  robots: {
    index: true,
    follow: true,
  },
};

// -------------------------------------
// ORGANIZATION JSON-LD
// -------------------------------------
function OrganizationJsonLD() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Baby Gear Blog",
    url: "https://yourwebsite.com",
    logo: "https://yourwebsite.com/logo.png",
    sameAs: [
      "https://www.facebook.com/yourpage",
      "https://www.linkedin.com/company/yourcompany",
      "https://www.youtube.com/@yourchannel",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

// -------------------------------------
// WEB PAGE JSON-LD
// -------------------------------------
function WebPageJsonLD() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Best Baby High Chairs 2025 | Baby Gear Blog",
    description:
      "A complete guide to the best baby high chairs with safety, comfort, and easy-clean features.",
    url: "https://yourwebsite.com/high-chairs",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

// -------------------------------------
// BREADCRUMB JSON-LD
// -------------------------------------
function BreadcrumbJsonLD() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://yourwebsite.com/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "High Chairs",
        item: "https://yourwebsite.com/high-chairs",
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

// -------------------------------------
// PAGE COMPONENT (SERVER COMPONENT)
// -------------------------------------
export default function Page() {
  return (
    <>
      {/* Structured Data */}
      <OrganizationJsonLD />
      <WebPageJsonLD />
      <BreadcrumbJsonLD />

      {/* Page Content */}  
      <HighChairPage/>
    </>
  );
}
