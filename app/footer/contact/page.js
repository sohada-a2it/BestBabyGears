import Contact from "@/pages/footerPage/Contact";
import React from "react"; 
export const metadata = {
  title: "Contact Us | Best Baby Gear",
  description:
    "Get in touch with Best Baby Gear for inquiries, support, or partnerships. Reach out to our team through our contact form or email.",
  keywords: [
    "contact Best Baby Gear",
    "customer support",
    "inquiries",
    "partnerships",
    "author",
    "publisher",
  ],
  alternates: {
    canonical: "https://bestbabygear.com/contact",
  },
  openGraph: {
    title: "Contact Us | Best Baby Gear",
    description:
      "Reach out to Best Baby Gear for questions, support, or partnerships via our contact page.",
    url: "https://bestbabygear.com/contact",
    siteName: "Best Baby Gear",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Us | Best Baby Gear",
    description:
      "Get in touch with Best Baby Gear for inquiries or support through our contact page.",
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
    name: "Contact Us | Best Baby Gear",
    description: "Reach out to Best Baby Gear via email or contact form.",
    url: "https://bestbabygear.com/contact",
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
        name: "Contact",
        item: "https://bestbabygear.com/contact",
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
      <Contact/>
    </>
  );
}
