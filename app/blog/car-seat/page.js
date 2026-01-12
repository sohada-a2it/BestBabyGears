// app/blog/baby-car-seat/page.jsx
import CarSeatPage from "@/pages/blogPage/CarSeatPage"; 
import React from "react"; 

// PAGE METADATA
export const metadata = {
  title: "Best Baby Car Seat Products | Baby Gear Blog",
  description:
    "Discover the best baby car seats for comfort and safety. Read our expert reviews and guides to choose the perfect car seat for your baby.",
  keywords: [
    "baby car seat",
    "infant car seat",
    "baby gear",
    "best baby car seat",
    "child safety",
    "car seat reviews",
  ],
  alternates: {
    canonical: "https://yourwebsite.com/baby-car-seat",
  },
  openGraph: {
    title: "Best Baby Car Seat Products | Baby Gear Blog",
    description:
      "Discover the best baby car seats for comfort and safety. Read our expert reviews and guides to choose the perfect car seat for your baby.",
    url: "https://yourwebsite.com/baby-car-seat",
    siteName: "Baby Gear Blog",
    type: "website",
    images: [
      {
        url: "/images/a2itBabyCarSeat.png",
        width: 800,
        height: 600,
        alt: "Best Baby Car Seat Products",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Baby Car Seat Products | Baby Gear Blog",
    description:
      "Discover the best baby car seats for comfort and safety. Read our expert reviews and guides to choose the perfect car seat for your baby.",
    images: ["/images/a2itBabyCarSeat.png"],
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
    name: "Best Baby Car Seat Products | Baby Gear Blog",
    description:
      "Discover the best baby car seats for comfort and safety. Read our expert reviews and guides to choose the perfect car seat for your baby.",
    url: "https://yourwebsite.com/baby-car-seat",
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
        name: "Baby Car Seat",
        item: "https://yourwebsite.com/baby-car-seat",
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
      <CarSeatPage/>
    </>
  );
}
