// app/blog/cribs/page.jsx
import CribsPage from "@/pages/blogPage/CribsPage";
import React from "react"; 

// PAGE METADATA (Server Component Only)
export const metadata = {
  title: "Best Baby Cribs | Baby Gear Blog",
  description:
    "Discover the best baby cribs for safety, comfort, and durability. Expert curated lists, crib buying guides, and 2025 recommendations for new parents.",
  keywords: [
    "baby crib",
    "best crib",
    "crib for newborn",
    "safe baby crib",
    "crib reviews",
    "crib buying guide",
    "infant bed",
  ],
  alternates: {
    canonical: "https://yourwebsite.com/cribs",
  },
  openGraph: {
    title: "Best Baby Cribs | Baby Gear Blog",
    description:
      "Discover the best baby cribs for newborns with safety ratings, durability reviews, and detailed crib buying guides.",
    url: "https://yourwebsite.com/cribs",
    siteName: "Baby Gear Blog",
    type: "website",
    images: [
      {
        url: "/images/a2itCribBanner.png",
        width: 800,
        height: 600,
        alt: "Best Baby Cribs Banner",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Baby Cribs | Baby Gear Blog",
    description:
      "Read expert reviews of the safest and most comfortable baby cribs for 2025.",
    images: ["/images/a2itCribBanner.png"],
  },
  authors: [{ name: "A2it" }],
  publisher: "A2it",
  robots: {
    index: true,
    follow: true,
  },
};

// ---------------
// ORGANIZATION SCHEMA
// ---------------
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

// ---------------
// WEBPAGE SCHEMA
// ---------------
function WebPageJsonLD() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Best Baby Cribs | Baby Gear Blog",
    description:
      "Discover the best baby cribs for newborn safety and comfort. Compare crib designs, materials, and safety certifications.",
    url: "https://yourwebsite.com/cribs",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

// ---------------------------
// BREADCRUMB SCHEMA
// ---------------------------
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
        name: "Cribs",
        item: "https://yourwebsite.com/cribs",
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

// ---------------------
// PAGE (SERVER COMPONENT)
// ---------------------
export default function Page() {
  return (
    <>
      {/* Structured Data */}
      <OrganizationJsonLD />
      <WebPageJsonLD />
      <BreadcrumbJsonLD />

      {/* Page Content */}
      <CribsPage/>
    </>
  );
}
