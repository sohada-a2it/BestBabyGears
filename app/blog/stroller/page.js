// app/blog/baby-strollers/page.jsx
import StrollerPage from "@/pages/blogPage/StrollerPage";
import React from "react"; 

// PAGE METADATA (Server Component Only)
export const metadata = {
  title: "Best Baby Strollers 2025 | Baby Gear Blog",
  description:
    "Find the safest and most comfortable baby strollers of 2025. Expert reviews, buying guides, and tips for parents to select the perfect stroller for their newborn.",
  keywords: [
    "baby stroller",
    "best stroller",
    "infant stroller",
    "travel system stroller",
    "lightweight stroller",
    "stroller reviews",
    "baby stroller 2025",
  ],
  alternates: {
    canonical: "https://yourwebsite.com/baby-strollers",
  },
  openGraph: {
    title: "Best Baby Strollers 2025 | Baby Gear Blog",
    description:
      "Explore top-rated baby strollers with safety harnesses, smooth ride, adjustable seating, and convenience for parents in 2025.",
    url: "https://yourwebsite.com/baby-strollers",
    siteName: "Baby Gear Blog",
    type: "website",
    images: [
      {
        url: "/images/babyStrollerBanner.png",
        width: 800,
        height: 600,
        alt: "Best Baby Strollers",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Baby Strollers 2025",
    description:
      "Discover the safest and most convenient baby strollers with expert reviews and buying tips for parents.",
    images: ["/images/babyStrollerBanner.png"],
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
// WEB PAGE SCHEMA
// -------------------------------------
function WebPageJsonLD() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Best Baby Strollers 2025 | Baby Gear Blog",
    description:
      "A comprehensive guide to the best baby strollers with safety, comfort, and parent-friendly features.",
    url: "https://yourwebsite.com/baby-strollers",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

// -------------------------------------
// BREADCRUMB SCHEMA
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
        name: "Baby Strollers",
        item: "https://yourwebsite.com/baby-strollers",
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
// PAGE (SERVER COMPONENT)
// -------------------------------------
export default function Page() {
  return (
    <>
      {/* Structured Data */}
      <OrganizationJsonLD />
      <WebPageJsonLD />
      <BreadcrumbJsonLD />

      {/* Page Content */}
      <StrollerPage/>
    </>
  );
}
