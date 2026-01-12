// app/blog/baby-swings/page.jsx
import BabySwingPage from "@/pages/blogPage/BabySwingPage";
import React from "react"; 

// PAGE METADATA (Server Component Only)
export const metadata = {
  title: "Best Baby Swings 2025 | Baby Gear Blog",
  description:
    "Discover the safest and most comfortable baby swings of 2025. Expert reviews, buying guides, and tips for selecting the perfect swing for your newborn.",
  keywords: [
    "baby swing",
    "best baby swing",
    "infant swing",
    "soothing baby swing",
    "baby gear",
    "swing reviews",
    "baby swing 2025",
  ],
  alternates: {
    canonical: "https://yourwebsite.com/baby-swings",
  },
  openGraph: {
    title: "Best Baby Swings 2025 | Baby Gear Blog",
    description:
      "Explore top-rated baby swings with safety harnesses, soothing motions, and easy-to-clean features for 2025.",
    url: "https://yourwebsite.com/baby-swings",
    siteName: "Baby Gear Blog",
    type: "website",
    images: [
      {
        url: "/images/babySwingBanner.png",
        width: 800,
        height: 600,
        alt: "Best Baby Swings",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Baby Swings 2025",
    description:
      "Top-rated baby swings with safety, comfort, and soothing features. Ideal for infants and newborns.",
    images: ["/images/babySwingBanner.png"],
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
    name: "Best Baby Swings 2025 | Baby Gear Blog",
    description:
      "A complete guide to the safest and most comfortable baby swings for newborns.",
    url: "https://yourwebsite.com/baby-swings",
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
        name: "Baby Swings",
        item: "https://yourwebsite.com/baby-swings",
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
      <BabySwingPage/>
    </>
  );
}
