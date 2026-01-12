// src/app/portable-high-chair-page/portable-high-chair-home/page.js
import PortableHighChair from "@/pages/productComponent/PortableHighChair";
import React from "react"; 

// ✅ Metadata (server)
export const metadata = {
  title: "Best Portable High Chairs 2025 | Safe & Convenient Feeding Chairs",
  description:
    "Discover the best portable high chairs of 2025. Compare safe, lightweight, and convenient high chairs for infants and toddlers, perfect for home or travel use.",
  keywords: [
"best high chairs for baby",' best baby high chairs', 'best baby high chairs 2025', 'best high chairs for baby led weaning', 'best high chair',' best rated high chairs', 'best highchair', 'best newborn high chair', "best infant chair", 'best cheap high chair',' best feeding chair', 'best high chair for baby',
  ],
  alternates: {
    canonical: "https://bestbuyersview.com/best-portable-high-chairs",
  },
  openGraph: {
    title: "Best Portable High Chairs 2025 | Safe & Convenient Feeding Chairs",
    description:
      "Explore top-rated portable high chairs — safe, lightweight, and convenient options for infants and toddlers, ideal for travel or home use.",
    url: "https://bestbuyersview.com/best-portable-high-chairs",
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
    title: "Best Portable High Chairs 2025",
    description:
      "Compare the best portable high chairs — safe, lightweight, and convenient feeding chairs for babies and toddlers.",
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
    headline: "Best Portable High Chairs 2025",
    description:
      "Compare the best portable high chairs — safe, lightweight, and convenient feeding chairs suitable for infants and toddlers.",
    articleSection: "Portable High Chairs",
    author: { "@type": "Person", name: "Best Buyers View Editorial Team" },
    publisher: {
      "@type": "Organization",
      name: "Best Buyers View",
      logo: { "@type": "ImageObject", url: "https://bestbuyersview.com/logo.png" },
    },
    mainEntityOfPage: "https://bestbuyersview.com/best-portable-high-chairs",
    url: "https://bestbuyersview.com/best-portable-high-chairs",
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
      { "@type": "ListItem", position: 2, name: "Portable High Chairs", item: "https://bestbuyersview.com/best-portable-high-chairs" },
    ],
  };
 return (
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
  />
);

}

// ✅ Page Component (server)
export default function Page() {
  return (
    <>
      <PublisherJsonLD />
      <AuthorJsonLD />
      <WebPageJsonLD />
      <BreadcrumbJsonLD />

      {/* Portable High Chairs content */} 
      <PortableHighChair/>
    </>
  );
}
