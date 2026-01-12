// app/blog/crib-mattresses/page.jsx
import CribMattressesPage from "@/pages/blogPage/CribMattressesPage";
import React from "react"; 

// PAGE METADATA
export const metadata = {
  title: "Best Crib Mattresses | Baby Gear Blog",
  description:
    "Find the best crib mattresses for safe and comfortable newborn sleep. Expert reviews, safety standards, firmness comparison, and recommended crib mattresses.",
  keywords: [
    "crib mattress",
    "best crib mattress",
    "baby mattress",
    "newborn mattress",
    "crib mattress reviews",
    "safe baby mattress",
  ],
  alternates: {
    canonical: "https://yourwebsite.com/crib-mattresses",
  },
  openGraph: {
    title: "Best Crib Mattresses | Baby Gear Blog",
    description:
      "Find the best crib mattresses for newborn comfort and safety. Expert reviews and mattress buying guides.",
    url: "https://yourwebsite.com/crib-mattresses",
    siteName: "Baby Gear Blog",
    type: "website",
    images: [
      {
        url: "/images/a2itCribMattressBanner.png",
        width: 800,
        height: 600,
        alt: "Best Crib Mattresses",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Crib Mattresses | Baby Gear Blog",
    description:
      "Find the best crib mattresses for safe and comfortable newborn sleep.",
    images: ["/images/a2itCribMattressBanner.png"],
  },
  authors: [{ name: "A2it" }],
  publisher: "A2it",
  robots: {
    index: true,
    follow: true,
  },
};

// ---------------------
// ORGANIZATION JSON-LD
// ---------------------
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

// ------------------
// WEBPAGE JSON-LD
// ------------------
function WebPageJsonLD() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Best Crib Mattresses | Baby Gear Blog",
    description:
      "Find the best crib mattresses for safety and comfort. Compare firmness, breathability, and materials.",
    url: "https://yourwebsite.com/crib-mattresses",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

// ----------------------
// BREADCRUMB JSON-LD
// ----------------------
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
        name: "Crib Mattresses",
        item: "https://yourwebsite.com/crib-mattresses",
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

// ------------------------
// PAGE COMPONENT (SERVER)
// ------------------------
export default function Page() {
  return (
    <>
      {/* JSON-LD SCHEMAS */}
      <OrganizationJsonLD />
      <WebPageJsonLD />
      <BreadcrumbJsonLD />

      {/* PAGE CONTENT */}
      <CribMattressesPage/>
    </>
  );
}
