"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";

export default function Loading() {
  const [isLoading, setIsLoading] = useState(false);
  const [loadingPath, setLoadingPath] = useState("");
  const pathname = usePathname();

  useEffect(() => {
    const handleClick = (e) => {
      const link = e.target.closest("a");
      if (!link) return;
      
      const href = link.getAttribute("href");
      
      // Skip conditions
      if (!href || 
          href.startsWith("#") || 
          (href.startsWith("http") && !href.includes(window.location.origin)) ||
          link.closest("nav") || 
          link.closest("[data-no-loading]")) {
        return;
      }
      
      // Only show for heavy content pages
      if (href.includes("/category/") || href.includes("/product/")) {
        // Set the BASE path, not full path
        const basePath = href.split("/").slice(0, 4).join("/"); // "/category/baby-monitor-page"
        setLoadingPath(basePath);
        setIsLoading(true);
      }
    };

    window.addEventListener("click", handleClick);
    return () => window.removeEventListener("click", handleClick);
  }, []);

  useEffect(() => {
    // Stop loading when we reach the target page OR its subpages
    if (loadingPath && pathname.startsWith(loadingPath)) {
      setIsLoading(false);
      setLoadingPath("");
    }
  }, [pathname, loadingPath]);

  // Safety timeout
  useEffect(() => {
    if (!isLoading) return;
    
    const timer = setTimeout(() => {
      setIsLoading(false);
      setLoadingPath("");
    }, 5000);
    
    return () => clearTimeout(timer);
  }, [isLoading]);

  if (!isLoading) return null;

  return (
    <div className="fixed inset-0 flex justify-center items-center z-50 bg-black/10">
      <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-blue-500 border-solid"></div>
    </div>
  );
}