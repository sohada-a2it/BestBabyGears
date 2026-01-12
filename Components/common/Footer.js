"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Footer() {
  const pathname = usePathname();

  // Helper function to check if link is active
  const normalizePath = (path) => path.replace(/\/$/, "");

const isActive = (path) => normalizePath(pathname) === normalizePath(path);


  return (
    <footer className="bg-gray-100 py-3">
      <div className="container mx-auto">
        <div className="menu flex flex-wrap gap-8 text-lg justify-center">
          <Link
            href="/footer/advertiser-disclosure"
            className={isActive("/footer/advertiser-disclosure") ? "font-bold text-[#2DAA9E]" : "font-medium text-gray-600 hover:text-[#2DAA9E]"}
          >
            Advertiser Disclosure
          </Link>

          <Link
            href="/footer/privacy-policy"
            className={isActive("/footer/privacy-policy") ? "font-bold text-[#2DAA9E]" : "font-medium text-gray-600 hover:text-[#2DAA9E]"}
          >
            Privacy Policy
          </Link>

          <Link
            href="/footer/terms"
            className={isActive("/footer/terms") ? "font-bold text-[#2DAA9E]" : "font-medium text-gray-600 hover:text-[#2DAA9E]"}
          >
            Terms & Conditions
          </Link>

          <Link
            href="/footer/contact"
            className={isActive("/footer/contact") ? "font-bold text-[#2DAA9E]" : "font-medium text-gray-600 hover:text-[#2DAA9E]"}
          >
            Contact
          </Link>
        </div>

        <p className="text-center text-gray-500 text-sm mt-3">
          ©Best Baby Gear. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
