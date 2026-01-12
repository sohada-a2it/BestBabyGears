// src/app/crib-page/crib-home/page.js
import ConvertibleCrib from "@/pages/productComponent/ConvertibleCrib";
import React from "react"; 

// ✅ Metadata (server)
export const metadata = {
  title: "Best Baby Cribs 2025 | Safe & Comfortable Cribs for Infants",
  description:
    "Discover the best baby cribs of 2025. Compare safe, durable, and comfortable cribs for newborns and infants, with stylish designs and easy-to-use features.",
  keywords: [
"best baby cribs",' best cribs for baby', 'best baby cribs 2025', 'best baby cribs 2024', 'best convertible baby cribs', 'best baby cribs convertible',

  ],
  alternates: {
    canonical: "https://bestbuyersview.com/best-baby-cribs",
  },
  openGraph: {
    title: "Best Baby Cribs 2025 | Safe & Comfortable Cribs for Infants",
    description:
      "Explore top-rated baby cribs — safe, durable, and comfortable options for newborns and infants.",
    url: "https://bestbuyersview.com/best-baby-cribs",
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
    title: "Best Baby Cribs 2025",
    description:
      "Compare the best baby cribs — safe, durable, and comfortable options for newborns and infants.",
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
    headline: "Best Baby Cribs 2025",
    description:
      "Compare the best baby cribs — safe, durable, and comfortable options for newborns and infants.",
    articleSection: "Baby Cribs",
    author: { "@type": "Person", name: "Best Buyers View Editorial Team" },
    publisher: {
      "@type": "Organization",
      name: "Best Buyers View",
      logo: { "@type": "ImageObject", url: "https://bestbuyersview.com/logo.png" },
    },
    mainEntityOfPage: "https://bestbuyersview.com/best-baby-cribs",
    url: "https://bestbuyersview.com/best-baby-cribs",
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
      { "@type": "ListItem", position: 2, name: "Baby Cribs", item: "https://bestbuyersview.com/best-baby-cribs" },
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

      {/* Baby Cribs content */}
       <ConvertibleCrib/>
    </>
  );
}
