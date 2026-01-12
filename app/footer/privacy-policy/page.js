import Privacy from "@/pages/footerPage/Privacy";
import React from "react"; 
export const metadata = {
  title: "Privacy Policy | Best Baby Gear",
  description:
    "Read the privacy policy of Best Baby Gear to understand how we collect, use, and protect your personal information.",
  keywords: [
    "privacy policy",
    "data protection",
    "personal information",
    "Best Baby Gear",
    "user privacy",
  ],
  alternates: {
    canonical: "https://bestbabygear.com/privacy-policy",
  },
  openGraph: {
    title: "Privacy Policy | Best Baby Gear",
    description:
      "Learn how Best Baby Gear handles personal information, data protection, and user privacy in our comprehensive privacy policy.",
    url: "https://bestbabygear.com/privacy-policy",
    siteName: "Best Baby Gear",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy | Best Baby Gear",
    description:
      "Understand how Best Baby Gear collects, uses, and protects your personal data through our privacy policy.",
  },
   authors: [{ name: "A2it" }],
  publisher: "A2it",
  robots: {
    index: true,
    follow: true,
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
    name: "Privacy Policy | Best Baby Gear",
    description:
      "Read the privacy policy to understand how Best Baby Gear collects, uses, and protects user data.",
    url: "https://bestbabygear.com/privacy-policy",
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
        name: "Privacy Policy",
        item: "https://bestbabygear.com/privacy-policy",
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
      <Privacy/>
    </>
  );
}
