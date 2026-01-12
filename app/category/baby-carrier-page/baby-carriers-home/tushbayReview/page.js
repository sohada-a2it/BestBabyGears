import TushBabyReview from "@/pages/productComponent/TushBabyReview";  

export const metadata = {
  title: "Tushbaby Hip Seat Carrier 2025 | Reviews, Safety & Buying Guide",
  description:
    "Comprehensive review of the Tushbaby Hip Seat Carrier. Learn about comfort, design, safety, usability, and whether it’s the right choice for your baby.",
  keywords: [
    "Tushbaby Hip Seat",
    "Tushbaby carrier review",
    "best baby carrier",
    "ergonomic baby carrier",
    "hip seat carrier",
    "Tushbaby 2025",
  ],
  alternates: {
    canonical: "https://bestbuyersview.com/tushbaby-hip-seat-carrier",
  },
  openGraph: {
    title: "Tushbaby Hip Seat Carrier 2025 | Reviews & Guide",
    description:
      "Check out our expert review of the Tushbaby Hip Seat Carrier with safety, comfort, and usability insights for parents.",
    url: "https://bestbuyersview.com/tushbaby-hip-seat-carrier",
    siteName: "Best Buyers View",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tushbaby Hip Seat Carrier 2025",
    description:
      "Detailed review of Tushbaby Hip Seat Carrier covering design, safety, usability, and customer feedback.",
  },
  robots: {
    index: true,
    follow: true,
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
};

// JSON-LD SCHEMAS
const PublisherJsonLD = () => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Best Buyers View",
    url: "https://bestbuyersview.com",
    logo: "https://bestbuyersview.com/logo.png",
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
};

const AuthorJsonLD = () => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Best Buyers View Editorial Team",
    url: "https://bestbuyersview.com",
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
};

const WebPageJsonLD = () => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Tushbaby Hip Seat Carrier 2025",
    description:
      "Explore the Tushbaby Hip Seat Carrier with full review, safety analysis, and buying guide for parents.",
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
    url: "https://bestbuyersview.com/tushbaby-hip-seat-carrier",
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
};

const BreadcrumbJsonLD = () => {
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
        name: "Baby Carriers",
        item: "https://bestbuyersview.com/baby-carriers",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "Tushbaby Hip Seat Carrier",
        item: "https://bestbuyersview.com/tushbaby-hip-seat-carrier",
      },
    ],
  };
   return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
};

export default function Page() {
  return (
    <>
      {/* JSON-LD SCHEMAS */}
      <PublisherJsonLD />
      <AuthorJsonLD />
      <WebPageJsonLD />
      <BreadcrumbJsonLD />

      {/* PAGE CONTENT */} 
      <TushBabyReview/>
    </>
  );
}
