// src/app/graco-high-chair-page/graco-high-chair-home/page.js 
import GracoHighChair from "@/pages/productComponent/GracoHighChair";
import React from "react"; 

// ✅ Metadata (server)
export const metadata = {
  title: "Best Graco High Chairs 2025 | Safe & Comfortable Feeding Chairs by Graco",
  description:
    "Discover the best Graco high chairs of 2025. Compare Graco’s safe, durable, and comfortable high chairs for infants and toddlers — ideal for feeding, easy cleaning and long use.",
  keywords: [
"best high chairs for baby",' best baby high chairs', 'best baby high chairs 2025', 'best high chairs for baby led weaning', 'best high chair',' best rated high chairs', 'best highchair', 'best newborn high chair', "best infant chair", 'best cheap high chair',' best feeding chair', 'best high chair for baby',
  ],
  alternates: {
    canonical: "https://bestbuyersview.com/best-graco-high-chairs",
  },
  openGraph: {
    title: "Best Graco High Chairs 2025 | Safe & Comfortable Feeding Chairs by Graco",
    description:
      "Explore top-rated Graco high chairs — safe, durable, and comfortable options for infants and toddlers.",
    url: "https://bestbuyersview.com/best-graco-high-chairs",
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
    title: "Best Graco High Chairs 2025",
    description:
      "Compare the best Graco high chairs — safe, durable, and comfortable feeding chairs for babies and toddlers.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

// ✅ Publisher JSON‑LD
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

// ✅ Author JSON‑LD
function AuthorJsonLD() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Best Buyers View Editorial Team",
    url: "https://bestbuyersview.com",
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}

// ✅ Article JSON‑LD
function WebPageJsonLD() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Best Graco High Chairs 2025",
    description:
      "Compare the best Graco high chairs — safe, durable, and comfortable feeding chairs for infants and toddlers.",
    articleSection: "Graco High Chairs",
    author: { "@type": "Person", name: "Best Buyers View Editorial Team" },
    publisher: {
      "@type": "Organization",
      name: "Best Buyers View",
      logo: { "@type": "ImageObject", url: "https://bestbuyersview.com/logo.png" },
    },
    mainEntityOfPage: "https://bestbuyersview.com/best-graco-high-chairs",
    url: "https://bestbuyersview.com/best-graco-high-chairs",
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}

// ✅ Breadcrumb JSON‑LD
function BreadcrumbJsonLD() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://bestbuyersview.com/" },
      { "@type": "ListItem", position: 2, name: "Graco High Chairs", item: "https://bestbuyersview.com/best-graco-high-chairs" },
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

      {/* Graco High Chairs content */}  
      <GracoHighChair/>
    </>
  );
}
