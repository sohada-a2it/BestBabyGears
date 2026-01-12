// page.js (server component)
import CribMttressesHome from "@/pages/productComponent/CribMttressesHome";
import React from "react"; 

// ✅ Metadata (server)
export const metadata = {
  title: "Best Crib Mattresses 2025 | Safe & Comfortable Sleep for Infants",
  description:
    "Discover the best crib mattresses of 2025. Compare safe, comfortable, and hypoallergenic mattresses with firm support, breathable materials, and easy-to-clean surfaces suitable for newborns and infants.",
  keywords: [
"best crib mattress"," best infant crib mattress", 'best rated crib mattresses', 'best organic crib mattress', 'best cot mattress',' best crib mattresses 2025',' best crib mattresses 2025',
  ],
  alternates: {
    canonical: "https://bestbuyersview.com/best-crib-mattresses",
  },
  openGraph: {
    title: "Best Crib Mattresses 2025 | Safe & Comfortable Sleep for Infants",
    description:
      "Explore top-rated crib mattresses — firm, breathable, safe, and comfortable options for newborns and infants.",
    url: "https://bestbuyersview.com/best-crib-mattresses",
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
    title: "Best Crib Mattresses 2025",
    description:
      "Compare the best crib mattresses — firm, breathable, hypoallergenic, and safe options for newborns and infants.",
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
    headline: "Best Crib Mattresses 2025",
    description:
      "Compare the best crib mattresses — firm, breathable, safe, and comfortable options suitable for newborns and infants.",
    articleSection: "Crib Mattresses",
    author: { "@type": "Person", name: "Best Buyers View Editorial Team" },
    publisher: {
      "@type": "Organization",
      name: "Best Buyers View",
      logo: { "@type": "ImageObject", url: "https://bestbuyersview.com/logo.png" },
    },
    mainEntityOfPage: "https://bestbuyersview.com/best-crib-mattresses",
    url: "https://bestbuyersview.com/best-crib-mattresses",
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
      { "@type": "ListItem", position: 2, name: "Crib Mattresses", item: "https://bestbuyersview.com/best-crib-mattresses" },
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

      {/* Crib Mattresses content */} 
      <CribMttressesHome/>
    </>
  );
}
