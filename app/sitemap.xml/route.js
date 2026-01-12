export const dynamic = 'force-static';

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

// Escape XML characters
const escapeXml = (unsafe) =>
  unsafe
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");

// Manually define all pages & categories
const staticPages = [
  { loc: `${baseUrl}/`, title: "Home" },
  { loc: `${baseUrl}/about`, title: "About Us" },
  { loc: `${baseUrl}/footer/contact`, title: "Contact" },
  { loc: `${baseUrl}/footer/advertiser-disclosure`, title: "Advertiser Disclosure" },
  { loc: `${baseUrl}/category`, title: "Category" },
  { loc: `${baseUrl}/footer/privacy-policy`, title: "Privacy Policy" },
  { loc: `${baseUrl}/footer/terms`, title: "Terms" },
  { loc: `${baseUrl}/category/baby-carrier-home/tushbayReview`, title: "Tushbay Review" },
];


// Define all category pages manually to avoid scanning thousands of folders
const categories = [
  { prefix: "category/baby-carrier-page", pages: [
      "baby-carriers-home",
      "baby-sling-page",
      "child-carrier-backpack-page",
      "hands-free-baby-carrier-page",
      "hip-carrier-page",
      "newborn-carrier-page",
      "toddler-carrier-page"
  ]},
  { prefix: "category/baby-monitor-page", pages: [
      "baby-monitor-home",
      "camera-baby-monitor",
      "cheap-baby-monitor",
      "long-range-baby-monitor",
      "sound-only-baby-monitor",
      "video-baby-monitor",
      "vtech-baby-monitor"
  ]},
  { prefix: "category/baby-swing-page", pages: [
      "affordable-baby-swing",
      "baby-swing-home",
      "baby-swing-infants",
      "baby-swing-newborn",
      "sensory-swing-chair",
      "toddler-swing",
      "tree-swing"
  ]},
  { prefix: "category/bassinet-page", pages: [
      "bassinet-home",
      "bedside-bassinet",
      "newborn-bassinet",
      "travel-bassinet"
  ]},
  { prefix: "category/car-seat-page", pages: [
      "baby-car-seat",
      "car-seat-home",
      "convertible-car-seat",
      "graco-car-seat",
      "narrow-car-seat",
      "safest-car-seat",
      "slim-fit-car-seat"
  ]},
  { prefix: "category/crib-mattresses-page", pages: [
      "air-mattresses-for-kids",
      "baby-crib-mattresses",
      "crib-mattresses-home",
      "packplay-mattresses",
      "portable-toddler-bed",
      "toddler-beds",
      "twin-sized-air-mattresses"
  ]},
  { prefix: "category/cribs-page", pages: [
      "convertible-crib",
      "cribs-home",
      "mini-crib",
      "non-toxic-crib"
  ]},
  { prefix: "category/high-chair-page", pages: [
      "baby-high-chair",
      "folding-high-chair",
      "graco-high-chair",
      "high-chair-home",
      "hook-on-high-chair",
      "portable-high-chair"
  ]},
  { prefix: "category/stroller-page", pages: [
      "airplane-stroller",
      "compact-stroller",
      "lightweight-stroller",
      "newborn-stroller",
      "stroller-home",
      "umbrella-stroller"
  ]},
  { prefix: "blog", pages: [
      "baby-carriers",
      "bassinets",
      "car-seat",
      "cribs",
      "crib-mattresses",
      "high-chair",
      "monitor",
      "stroller"
  ]},
];

// Build sitemap URLs
const urls = [...staticPages];

categories.forEach(({ prefix, pages }) => {
  pages.forEach((page) => {
    urls.push({
      loc: `${baseUrl}/${prefix}/${page}`,
      title: page.replace(/[-_]/g, " ")
    });
  });
});

// Generate XML
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="https://www.sitemaps.org/schemas/sitemap/0.9">
  ${urls.map(({ loc }) => `
  <url>
    <loc>${escapeXml(loc)}</loc>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`).join("")}
</urlset>`;

export async function GET() {
  return new Response(sitemap, {
    headers: { "Content-Type": "application/xml" }
  });
}
