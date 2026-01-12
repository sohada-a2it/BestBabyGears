"use client";
import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CiFacebook, CiInstagram, CiLinkedin, CiTwitter, CiYoutube } from "react-icons/ci";
import { FaBars, FaTimes } from "react-icons/fa"; 

export default function Navbar() {
  const [dropdownOpen, setDropdownOpen] = useState(null); 
  const [dropdownClicked, setDropdownClicked] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const hoverTimeout = useRef(null);

  // Optimized category paths array
  const categoryPaths = [
    "/category/baby-carrier-page",
    "/category/baby-monitor-page", 
    "/category/baby-swing-page",
    "/category/bassinet-page",
    "/category/car-seat-page",
    "/category/crib-mattresses-page",
    "/category/cribs-page",
    "/category/high-chair-page",
    "/category/stroller-page"
  ];

const normalizePath = (path) => path.replace(/\/$/, ""); // remove trailing slash
const isActive = (path) => normalizePath(pathname) === normalizePath(path);

  
  const handleMouseEnter = (menu) => {
    if (!dropdownClicked) {
      clearTimeout(hoverTimeout.current);
      setDropdownOpen(menu);
    }
  };
  
  const handleMouseLeave = () => {
    if (!dropdownClicked) {
      hoverTimeout.current = setTimeout(() => setDropdownOpen(null), 200);
    }
  }; 

  // Close mobile menu on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (mobileMenuOpen) {
        setMobileMenuOpen(false);
        setDropdownOpen(null);
      }
    };
    
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [mobileMenuOpen]);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(event.target)) {
        setMobileMenuOpen(false);
        setDropdownOpen(null);
      }
    };
    
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
  
  const mobileMenuRef = useRef(null);

  // Close menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setDropdownOpen(null);
  }, [pathname]);
  
  const handleLinkClick = () => {
    setMobileMenuOpen(false);
    setDropdownOpen(null);
  };

  const categories = [
    { name: "Baby Carriers", href: "/category/baby-carrier-page/baby-carriers-home" }, 
    { name: "Baby Monitors", href: "/category/baby-monitor-page/baby-monitor-home" }, 
    { name: "Baby Swings", href: "/category/baby-swing-page/baby-swing-home" },
    { name: "Bassinets", href: "/category/bassinet-page/bassinets-home" },
    { name: "Car Seats", href: "/category/car-seat-page/car-seat-home" },
    { name: "Crib Mattresses", href: "/category/crib-mattresses-page/crib-mattresses-home" },
    { name: "Cribs", href: "/category/cribs-page/cribs-home" },
    { name: "High Chairs", href: "/category/high-chair-page/high-chair-home" },
    { name: "Strollers", href: "/category/stroller-page/stroller-home" },
  ];

  // Check if current path is within any category
  const isCategoryActive = categoryPaths.some(path => pathname.startsWith(path));
  
  // Check if specific category is active
  const isSingleCategoryActive = (href) => {
    // Extract base path from href
    const basePath = href.split('/').slice(0, -1).join('/');
    return pathname.startsWith(basePath);
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white shadow-md " ref={mobileMenuRef}>
      <div className="container mx-auto flex items-center justify-between px-10">

        {/* Logo */}
        <Link href="/">
          <img 
            src="/images/A2ITLogo.png" 
            alt="logo" 
            className="w-[150px] h-[70px] object-contain" 
          />
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6">

          {/* Home */}
          <Link
            href="/"
            className={`${isActive("/") ? "font-bold text-[#2DAA9E]" : "font-medium text-gray-700 hover:text-[#2DAA9E]"} transition-colors duration-300`}
          >
            Home
          </Link>

          {/* Categories */}
          <div
            className="relative"
            onMouseEnter={() => handleMouseEnter("categories")}
            onMouseLeave={handleMouseLeave}
          >
            {/* ---------- BUTTON ---------- */}
            <button
              onClick={() => {
                setDropdownClicked(!dropdownClicked);
                setDropdownOpen(dropdownOpen === "categories" ? null : "categories");
              }}
              className={`transition-colors duration-300 font-medium
                ${isCategoryActive
                  ? "text-[#2DAA9E] font-bold"
                  : "text-gray-700 hover:text-[#2DAA9E]"
                }`}
            >
              Categories ▾
            </button>

            {/* ---------- DROPDOWN MENU ---------- */}
            <div
              className={`absolute left-1/2 -translate-x-1/2 top-full mt-3 w-[420px] 
                bg-white shadow-xl rounded-2xl overflow-hidden z-50 border border-gray-100
                transition-all duration-300
                ${dropdownOpen === "categories"
                  ? "opacity-100 translate-y-0 visible"
                  : "opacity-0 -translate-y-5 invisible"
                }`}
            >
              <div className="grid grid-cols-2 gap-3 p-5">
                {categories.map((cat) => {
                  const active = isSingleCategoryActive(cat.href);
                  return (
                    <Link
                      key={cat.name}
                      href={cat.href}
                      className={`
                        px-4 py-3 rounded-lg font-medium text-sm transition-all border
                        ${active
                          ? "bg-[#2DAA9E] text-white border-[#2DAA9E] shadow-md"
                          : "bg-gray-100 text-gray-800 hover:bg-[#66D2CE] hover:text-white hover:shadow"
                        }`}
                    >
                      {cat.name}
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Blog */}
          <Link
            href="/blog"
            className={`${isActive("/blog") ? "font-bold text-[#2DAA9E]" : "font-medium text-gray-700 hover:text-[#2DAA9E]"} transition-colors duration-300`}
          >
            Blog
          </Link>
          
          {/* About */}
          <Link
            href="/about"
            className={`${isActive("/about") ? "font-bold text-[#2DAA9E]" : "font-medium text-gray-700 hover:text-[#2DAA9E]"} transition-colors duration-300`}
          >
            About Us
          </Link>

        </div>

        {/* Desktop Social Icons */}
        <div className="hidden md:flex gap-5 text-3xl text-gray-700">
          <a href="#" target="_blank" rel="noopener noreferrer">
            <CiFacebook className="hover:text-[#2DAA9E] transition cursor-pointer" />
          </a>
          <a href="#" target="_blank" rel="noopener noreferrer">
            <CiInstagram className="hover:text-[#2DAA9E] transition cursor-pointer" />
          </a>
          <a href="#" target="_blank" rel="noopener noreferrer">
            <CiLinkedin className="hover:text-[#2DAA9E] transition cursor-pointer" />
          </a>
          <a href="#" target="_blank" rel="noopener noreferrer">
            <CiTwitter className="hover:text-[#2DAA9E] transition cursor-pointer" />
          </a>
          <a href="#" target="_blank" rel="noopener noreferrer">
            <CiYoutube className="hover:text-[#2DAA9E] transition cursor-pointer" />
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="font-medium text-gray-700 text-2xl"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

      </div>

      {/* Mobile Menu Content */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white shadow-xl w-full z-50 absolute top-full left-0 rounded-b-2xl border-t border-gray-100">
          <div className="flex flex-col gap-4 p-5">
            {/* Home */}
            <Link
              href="/"
              onClick={handleLinkClick}
              className="font-medium text-gray-700 hover:text-[#2DAA9E] transition-colors duration-300"
            >
              Home
            </Link>

            {/* Mobile Categories */}
            <div className="w-full">
              <button
                onClick={() => setDropdownOpen(dropdownOpen === "categoriesM" ? null : "categoriesM")}
                className="font-medium text-gray-700 hover:text-[#2DAA9E] transition-colors duration-300 flex justify-between items-center w-full py-2"
              >
                Categories
                <span className="text-lg">▾</span>
              </button>

              <div
                className={`transition-all overflow-hidden duration-300 ${
                  dropdownOpen === "categoriesM" ? "max-h-96 mt-2" : "max-h-0"
                }`}
              >
                <div className="grid grid-cols-2 gap-3">
                  {categories.map((cat) => {
                    const active = isSingleCategoryActive(cat.href);
                    return (
                      <Link
                        key={cat.name}
                        href={cat.href}
                        onClick={handleLinkClick}
                        className={`px-4 py-3 rounded-lg text-sm font-medium border transition-all ${
                          active
                            ? "bg-[#2DAA9E] text-white border-[#2DAA9E] shadow-md"
                            : "bg-gray-100 text-gray-800 hover:bg-[#66D2CE] hover:text-white hover:shadow"
                        }`}
                      >
                        {cat.name}
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Blog */}
            <Link
              href="/blog"
              onClick={handleLinkClick}
              className="font-medium text-gray-700 hover:text-[#2DAA9E] transition-colors duration-300"
            >
              Blog
            </Link>

            {/* About */}
            <Link
              href="/about"
              onClick={handleLinkClick}
              className="font-medium text-gray-700 hover:text-[#2DAA9E] transition-colors duration-300"
            >
              About Us
            </Link>

            {/* Mobile Social Icons */}
            <div className="flex gap-5 mt-4 text-3xl text-gray-700">
              <a href="#" target="_blank" rel="noopener noreferrer">
                <CiFacebook className="hover:text-[#2DAA9E] transition cursor-pointer" />
              </a>
              <a href="#" target="_blank" rel="noopener noreferrer">
                <CiInstagram className="hover:text-[#2DAA9E] transition cursor-pointer" />
              </a>
              <a href="#" target="_blank" rel="noopener noreferrer">
                <CiLinkedin className="hover:text-[#2DAA9E] transition cursor-pointer" />
              </a>
              <a href="#" target="_blank" rel="noopener noreferrer">
                <CiTwitter className="hover:text-[#2DAA9E] transition cursor-pointer" />
              </a>
              <a href="#" target="_blank" rel="noopener noreferrer">
                <CiYoutube className="hover:text-[#2DAA9E] transition cursor-pointer" />
              </a>
            </div>
          </div>
        </div>
      )}

    </nav>
  );
}