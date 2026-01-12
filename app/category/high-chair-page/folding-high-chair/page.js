// src/app/folding-high-chair-page/folding-high-chair-home/page.js
import FoldingHighChair from "@/pages/productComponent/FoldingHighChair";
import React from "react"; 

// ✅ Metadata (server)
export const metadata = {
  title: "Best Folding High Chairs 2025 | Space‑Saving & Safe High Chairs for Babies",
  description:
    "Discover the best folding high chairs of 2025. Compare foldable, space‑saving high chairs for infants and toddlers — easy to store, safe, comfortable and ideal for small spaces.",
  keywords: [
"best high chairs for baby",' best baby high chairs', 'best baby high chairs 2025', 'best high chairs for baby led weaning', 'best high chair',' best rated high chairs', 'best highchair', 'best newborn high chair', "best infant chair", 'best cheap high chair',' best feeding chair', 'best high chair for baby',
  ],
  alternates: {
    canonical: "https://bestbuyersview.com/best-folding-high-chairs",
  },
  openGraph: {
    title: "Best Folding High Chairs 2025 | Space‑Saving & Safe High Chairs for Babies",
    description:
      "Explore top-rated folding high chairs — foldable, safe and comfortable options ideal for infants and toddlers for easy meal times and small living spaces.",
    url: "https://bestbuyersview.com/best-folding-high-chairs",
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
    title: "Best Folding High Chairs 2025",
    description:
      "Compare the best folding high chairs — foldable, safe, and space‑saving for babies and toddlers.",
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
    headline: "Best Folding High Chairs 2025",
    description:
      "Compare the best folding high chairs — foldable, space‑saving, safe and comfortable high chairs for infants and toddlers.",
    articleSection: "Folding High Chairs",
    author: { "@type": "Person", name: "Best Buyers View Editorial Team" },
    publisher: {
      "@type": "Organization",
      name: "Best Buyers View",
      logo: { "@type": "ImageObject", url: "https://bestbuyersview.com/logo.png" },
    },
    mainEntityOfPage: "https://bestbuyersview.com/best-folding-high-chairs",
    url: "https://bestbuyersview.com/best-folding-high-chairs",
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
      { "@type": "ListItem", position: 2, name: "Folding High Chairs", item: "https://bestbuyersview.com/best-folding-high-chairs" },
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

      {/* Folding High Chairs content */}
       <FoldingHighChair/>
    </>
  );
}
