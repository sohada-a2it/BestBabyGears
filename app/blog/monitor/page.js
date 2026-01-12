// app/blog/baby-monitors/page.jsx  
import BabyMonitorPage from "@/pages/blogPage/BabyMonitorPage";
import React from "react"; 

// PAGE METADATA (Server Component Only)
export const metadata = {
  title: "Best Baby Monitors 2025 | Baby Gear Blog",
  description:
    "Discover the safest and most reliable baby monitors of 2025. Expert reviews, buying guides, and tips to monitor your baby with confidence.",
  keywords: [
    "baby monitor",
    "best baby monitor",
    "video baby monitor",
    "audio baby monitor",
    "smart baby monitor",
    "baby monitor reviews",
    "baby monitor 2025",
  ],
  alternates: {
    canonical: "https://yourwebsite.com/baby-monitors",
  },
  openGraph: {
    title: "Best Baby Monitors 2025 | Baby Gear Blog",
    description:
      "Top-rated baby monitors with video, audio, and smart features. Find the perfect baby monitor for safety and peace of mind.",
    url: "https://yourwebsite.com/baby-monitors",
    siteName: "Baby Gear Blog",
    type: "website",
    images: [
      {
        url: "/images/babyMonitorBanner.png",
        width: 800,
        height: 600,
        alt: "Best Baby Monitors",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Baby Monitors 2025",
    description:
      "Explore the safest and most convenient baby monitors with expert reviews and buying tips.",
    images: ["/images/babyMonitorBanner.png"],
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
    name: "Best Baby Monitors 2025 | Baby Gear Blog",
    description:
      "Complete guide to the safest and most reliable baby monitors with video, audio, and smart features.",
    url: "https://yourwebsite.com/baby-monitors",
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
        name: "Baby Monitors",
        item: "https://yourwebsite.com/baby-monitors",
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
      <BabyMonitorPage/>
    </>
  );
}
