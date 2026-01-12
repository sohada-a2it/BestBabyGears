import AirMattressesForKid from "@/pages/productComponent/AirMattressesForKid";
import React from "react"; 

export const metadata = {
  title: "Best Air Mattresses for Kids 2025 | Safe & Comfortable Kids’ Air Beds",
  description:
    "Discover the best air mattresses for kids in 2025. Compare inflatable air beds designed for children — with soft surfaces, safety edges, washable covers, and easy setup for home or travel.",
  keywords: [
"best crib mattress"," best infant crib mattress", 'best rated crib mattresses', 'best organic crib mattress', 'best cot mattress',' best crib mattresses 2025',' best crib mattresses 2025',

  ],
  alternates: {
    canonical: "https://bestbuyersview.com/best-air-mattresses-for-kids",
  },
  openGraph: {
    title: "Best Air Mattresses for Kids 2025 | Safe & Comfortable Kids’ Air Beds",
    description:
      "Explore top-rated air mattresses for kids — comfortable, safe, and portable inflatable beds ideal for home or travel.",
    url: "https://bestbuyersview.com/best-air-mattresses-for-kids",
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
    title: "Best Air Mattresses for Kids 2025",
    description:
      "Compare the best inflatable air mattresses for kids — soft, safe and easy to set up for home or travel use.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

// Publisher JSON‑LD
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

// Author JSON‑LD
function AuthorJsonLD() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Best Buyers View Editorial Team",
    url: "https://bestbuyersview.com",
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}

// Article JSON‑LD — Air Mattress for Kids
function WebPageJsonLD() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Best Air Mattresses for Kids 2025",
    description:
      "Compare the best air mattresses for kids — inflatable, safe and comfortable beds ideal for home or travel, with safety features and easy setup.",
    articleSection: "Kids Air Mattresses",
    author: { "@type": "Person", name: "Best Buyers View Editorial Team" },
    publisher: {
      "@type": "Organization",
      name: "Best Buyers View",
      logo: { "@type": "ImageObject", url: "https://bestbuyersview.com/logo.png" },
    },
    mainEntityOfPage: "https://bestbuyersview.com/best-air-mattresses-for-kids",
    url: "https://bestbuyersview.com/best-air-mattresses-for-kids",
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}

// Breadcrumb JSON‑LD
function BreadcrumbJsonLD() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://bestbuyersview.com/" },
      { "@type": "ListItem", position: 2, name: "Kids Air Mattresses", item: "https://bestbuyersview.com/best-air-mattresses-for-kids" },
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
      <AirMattressesForKid/>
    </>
  );
}
