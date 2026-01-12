import Terms from "@/pages/footerPage/Terms";
import React from "react"; 
export const metadata = {
  title: "Terms & Conditions | Best Baby Gear",
  description:
    "Read the Terms & Conditions of Best Baby Gear to understand the rules and guidelines for using our website and services.",
  keywords: [
    "terms and conditions",
    "website rules",
    "Best Baby Gear",
    "user agreement",
    "author",
    "publisher",
  ],
  alternates: {
    canonical: "https://bestbabygear.com/terms-conditions",
  },
  openGraph: {
    title: "Terms & Conditions | Best Baby Gear",
    description:
      "Learn the rules and guidelines for using Best Baby Gear website and services in our Terms & Conditions page.",
    url: "https://bestbabygear.com/terms-conditions",
    siteName: "Best Baby Gear",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Terms & Conditions | Best Baby Gear",
    description:
      "Understand the rules, guidelines, and responsibilities of using Best Baby Gear through our Terms & Conditions.",
  },
  robots: {
    index: true,
    follow: true,
  },
  authors: [
    {
      name: "Best Baby Gear Editorial Team",
      url: "https://bestbabygear.com/about",
    },
  ],
  publisher: {
    name: "Best Baby Gear",
    logo: "https://bestbabygear.com/logo.png",
  },
};

// ORGANIZATION SCHEMA
function OrganizationJsonLD() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Best Baby Gear",
    url: "https://bestbabygear.com",
    logo: "https://bestbabygear.com/logo.png",
    sameAs: [
      "https://www.facebook.com/bestbabygear",
      "https://www.linkedin.com/company/bestbabygear",
      "https://www.youtube.com/@bestbabygear",
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

// WEBPAGE SCHEMA
function WebPageJsonLD() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Terms & Conditions | Best Baby Gear",
    description:
      "Read the terms and conditions for using Best Baby Gear website and services.",
    url: "https://bestbabygear.com/terms-conditions",
    author: {
      "@type": "Person",
      name: "Best Baby Gear Editorial Team",
    },
    publisher: {
      "@type": "Organization",
      name: "Best Baby Gear",
      logo: {
        "@type": "ImageObject",
        url: "https://bestbabygear.com/logo.png",
      },
    },
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

// BREADCRUMB SCHEMA
function BreadcrumbJsonLD() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://bestbabygear.com/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Terms & Conditions",
        item: "https://bestbabygear.com/terms-conditions",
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
// EXPORT DEFAULT PAGE
export default function Page() {
  return (
    <>
      {/* JSON-LD SCHEMAS */}
      <OrganizationJsonLD />
      <WebPageJsonLD />
      <BreadcrumbJsonLD />

      {/* PAGE CONTENT */}
      <Terms/>
    </>
  );
}
