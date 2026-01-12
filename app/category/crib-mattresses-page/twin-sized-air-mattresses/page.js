import TwinSizedAirMattresses from "@/pages/productComponent/TwinSizedAirMattresses";
import React from "react"; 

export const metadata = {
  title: "Best Twin Sized Air Mattresses 2025 | Comfortable & Portable Sleep",
  description:
    "Discover the best twin sized air mattresses of 2025. Compare comfortable, portable, and durable inflatable mattresses for home or travel use, with easy setup, firm support, and washable covers.",
  keywords: [
"best crib mattress"," best infant crib mattress", 'best rated crib mattresses', 'best organic crib mattress', 'best cot mattress',' best crib mattresses 2025',' best crib mattresses 2025',
  ],
  alternates: {
    canonical: "https://bestbuyersview.com/best-twin-sized-air-mattresses",
  },
  openGraph: {
    title: "Best Twin Sized Air Mattresses 2025 | Comfortable & Portable Sleep",
    description:
      "Explore top-rated twin sized air mattresses — comfortable, durable, and portable inflatable beds for home or travel.",
    url: "https://bestbuyersview.com/best-twin-sized-air-mattresses",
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
    title: "Best Twin Sized Air Mattresses 2025",
    description:
      "Compare the best twin sized air mattresses — portable, durable, and comfortable inflatable beds for home or travel use.",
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

// Article JSON-LD — Twin Sized Air Mattress
function WebPageJsonLD() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Best Twin Sized Air Mattresses 2025",
    description:
      "Compare the best twin sized air mattresses — portable, comfortable, and durable inflatable beds suitable for home or travel.",
    articleSection: "Twin Sized Air Mattresses",
    author: { "@type": "Person", name: "Best Buyers View Editorial Team" },
    publisher: {
      "@type": "Organization",
      name: "Best Buyers View",
      logo: { "@type": "ImageObject", url: "https://bestbuyersview.com/logo.png" },
    },
    mainEntityOfPage: "https://bestbuyersview.com/best-twin-sized-air-mattresses",
    url: "https://bestbuyersview.com/best-twin-sized-air-mattresses",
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
      { "@type": "ListItem", position: 2, name: "Twin Sized Air Mattresses", item: "https://bestbuyersview.com/best-twin-sized-air-mattresses" },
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
       <TwinSizedAirMattresses/>
    </>
  );
}
