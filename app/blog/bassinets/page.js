import BassinetPage from "@/pages/blogPage/BassinetPage";
import React from "react"; 

// PAGE METADATA
export const metadata = {
  title: "Best Bassinet Products | Baby Gear Blog",
  description:
    "Discover the best bassinets for your baby’s comfort and safety. Read our expert reviews and guides to choose the perfect bassinet.",
  keywords: [
    "bassinet",
    "baby bassinet",
    "baby gear",
    "infant bed",
    "best bassinet",
    "bassinet reviews",
  ],
  alternates: {
    canonical: "https://yourwebsite.com/bassinet",
  },
  openGraph: {
    title: "Best Bassinet Products | Baby Gear Blog",
    description:
      "Discover the best bassinets for your baby’s comfort and safety. Read our expert reviews and guides to choose the perfect bassinet.",
    url: "https://yourwebsite.com/bassinet",
    siteName: "Baby Gear Blog",
    type: "website",
    images: [
      {
        url: "/images/bassinet-banner.png", // public folder থেকে image
        width: 800,
        height: 600,
        alt: "Best Bassinet Products",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Bassinet Products | Baby Gear Blog",
    description:
      "Discover the best bassinets for your baby’s comfort and safety. Read our expert reviews and guides to choose the perfect bassinet.",
    images: ["/images/bassinet-banner.png"],
  },
  authors: [{ name: "A2it" }],
  publisher: "A2it",
  robots: {
    index: true,
    follow: true,
  },
};

// ORGANIZATION JSON-LD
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

// WEBPAGE JSON-LD
function WebPageJsonLD() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Best Bassinet Products | Baby Gear Blog",
    description:
      "Discover the best bassinets for your baby’s comfort and safety. Read our expert reviews and guides to choose the perfect bassinet.",
    url: "https://yourwebsite.com/bassinet",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

// BREADCRUMB JSON-LD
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
        name: "Bassinet",
        item: "https://yourwebsite.com/bassinet",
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

// PAGE COMPONENT
export default function Page() {
  return (
    <>
      {/* JSON-LD SCHEMAS */}
      <OrganizationJsonLD />
      <WebPageJsonLD />
      <BreadcrumbJsonLD />

      {/* PAGE CONTENT */} 
      <BassinetPage/>
    </>
  );
}
