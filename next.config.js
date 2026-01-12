/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export", // For static export (cPanel/Hostinger)
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;