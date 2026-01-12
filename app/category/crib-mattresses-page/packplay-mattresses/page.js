 import PackplayMattresses from "@/pages/productComponent/PackplayMattresses";
import React from "react"; 

export const metadata = {
  title: "Best Pack and Play Mattresses 2025 | Safe & Comfortable Travel Sleep for Babies",
  description:
    "Discover the best pack and play mattresses of 2025. Compare safe, comfortable, and portable mattresses designed for travel or home use, with firm support, breathable materials, and easy-to-clean surfaces.",
  keywords: [
"best crib mattress"," best infant crib mattress", 'best rated crib mattresses', 'best organic crib mattress', 'best cot mattress',' best crib mattresses 2025',' best crib mattresses 2025',
  ],
  alternates: {
    canonical: "https://bestbuyersview.com/best-pack-and-play-mattresses",
  },
  openGraph: {
    title: "Best Pack and Play Mattresses 2025 | Safe & Comfortable Travel Sleep for Babies",
    description:
      "Explore top-rated pack and play mattresses — portable, safe, and comfortable options for travel or home use.",
    url: "https://bestbuyersview.com/best-pack-and-play-mattresses",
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
    title: "Best Pack and Play Mattresses 2025",
    description:
      "Compare the best pack and play mattresses — firm, breathable, portable, and safe options for infants at home or on the go.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

// Publisher JSON-LD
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

// Author JSON-LD
function AuthorJsonLD() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Best Buyers View Editorial Team",
    url: "https://bestbuyersview.com",
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}

// Article JSON-LD — Pack and Play Mattress
function WebPageJsonLD() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Best Pack and Play Mattresses 2025",
    description:
      "Compare the best pack and play mattresses — portable, safe, and comfortable options ideal for travel or home use for infants.",
    articleSection: "Pack and Play Mattresses",
    author: { "@type": "Person", name: "Best Buyers View Editorial Team" },
    publisher: {
      "@type": "Organization",
      name: "Best Buyers View",
      logo: { "@type": "ImageObject", url: "https://bestbuyersview.com/logo.png" },
    },
    mainEntityOfPage: "https://bestbuyersview.com/best-pack-and-play-mattresses",
    url: "https://bestbuyersview.com/best-pack-and-play-mattresses",
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}

// Breadcrumb JSON-LD
function BreadcrumbJsonLD() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://bestbuyersview.com/" },
      { "@type": "ListItem", position: 2, name: "Pack and Play Mattresses", item: "https://bestbuyersview.com/best-pack-and-play-mattresses" },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}

export default function Page() {
  return (
    <>
      <PublisherJsonLD />
      <AuthorJsonLD />
      <WebPageJsonLD />
      <BreadcrumbJsonLD />

      {/* PAGE CONTENT */}  
      <PackplayMattresses/>
    </>
  );
}
