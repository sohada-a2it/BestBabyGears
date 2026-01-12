import TreeSwing from "@/pages/productComponent/TreeSwing";
import React from "react"; 

export const metadata = {
  title: "Best Tree Swings 2025 | Safe & Fun Outdoor Swings for Kids",
  description:
    "Discover the best tree swings of 2025. Compare outdoor tree swings for kids with durable ropes, sturdy seats, safe attachment, and smooth swinging motion for fun and safety.",
  keywords: [
  "best baby swing", "best infant swing", 'best rocking bassinet', "best newborn swing", "best swing", "best baby swings", "best baby swings 2025"," best baby swings 2025", "best baby swings 2025",  
  ],
  alternates: {
    canonical: "https://bestbuyersview.com/best-tree-swings",
  },
  openGraph: {
    title: "Best Tree Swings 2025 | Safe & Fun Outdoor Swings for Kids",
    description:
      "Explore top-rated tree swings with durable ropes, sturdy seats, safe attachment, and smooth motion for fun outdoor play.",
    url: "https://bestbuyersview.com/best-tree-swings",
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
    title: "Best Tree Swings 2025",
    description:
      "Compare the best tree swings for kids with safe, durable, and fun outdoor designs.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

// ⭐ PUBLISHER JSON‑LD
function PublisherJsonLD() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Best Buyers View",
    url: "https://bestbuyersview.com",
    logo: "https://bestbuyersview.com/logo.png",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

// ⭐ AUTHOR JSON‑LD
function AuthorJsonLD() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Best Buyers View Editorial Team",
    url: "https://bestbuyersview.com",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

// ⭐ ARTICLE JSON‑LD — Tree Swing
function WebPageJsonLD() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Best Tree Swings 2025",
    description:
      "Explore the best tree swings for kids with durable ropes, sturdy seats, safe attachment, and smooth motion for outdoor fun.",
    articleSection: "Tree Swings",
    author: {
      "@type": "Person",
      name: "Best Buyers View Editorial Team",
    },
    publisher: {
      "@type": "Organization",
      name: "Best Buyers View",
      logo: {
        "@type": "ImageObject",
        url: "https://bestbuyersview.com/logo.png",
      },
    },
    mainEntityOfPage: "https://bestbuyersview.com/best-tree-swings",
    url: "https://bestbuyersview.com/best-tree-swings",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

// ⭐ BREADCRUMB JSON‑LD
function BreadcrumbJsonLD() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://bestbuyersview.com/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Tree Swings",
        item: "https://bestbuyersview.com/best-tree-swings",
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

export default function Page() {
  return (
    <>
      <PublisherJsonLD />
      <AuthorJsonLD />
      <WebPageJsonLD />
      <BreadcrumbJsonLD />

      {/* PAGE CONTENT */}
       <TreeSwing/>
    </>
  );
}
