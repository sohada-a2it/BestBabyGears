"use client";
import React from 'react';
import Image from 'next/image';

function BlogsHome() { 
  const blogCategories = [
    {
      name: "Baby Carrier",
      img: "/images/pro1.jpg",
      link: "/blog/baby-carriers"
    },
    {
      name: "Bassinet",
      img: "/images/basshome1.1.jpg",
      link: "/blog/bassinets"
    },
    {
      name: "Crib",
      img: "/images/Cribs home1.1.jpg",
      link: "/blog/cribs"
    },
    {
      name: "Crib Mattresses",
      img: "/images/crib-mattreess.jpg",
      link: "/blog/crip-mattresses"
    },
    {
      name: "High Chair",
      img: "/images/baby-high-chair1.1.jpg",
      link: "/blog/high-chair"
    },
    {
      name: "Stroller",
      img: "/images/strollerhome1.1.jpg",
      link: "/blog/stroller"
    },
    {
      name: "Baby Swings",
      img: "/images/bshome1.1.jpg",
      link: "/blog/swings"
    },
    {
      name: "Baby Monitor",
      img: "/images/bhome1.1.jpg",
      link: "/blog/monitor"
    },
    {
      name: "Baby Car Seat",
      img: "/images/car1.1.jpg",
      link: "/blog/car-seat"
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-8 md:py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-10 md:mb-12">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Explore Our <span className="text-[#2DAA9E]">Baby Gear</span> Blog
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            Discover expert reviews, guides, and tips for all your baby gear needs
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {blogCategories.map((item, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100"
            >
              {/* Image Container */}
              <div className="relative h-48 md:h-52 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"></div>
                
                {/* Actual Image */}
                <div className="w-full h-full">
                  <Image
                    src={item.img}
                    alt={item.name}
                    fill
                    className="object-contain"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>
                
                <div className="absolute bottom-4 left-4 z-20">
                  <span className="inline-flex items-center px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-bold text-[#2DAA9E]">
                    Blog
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-[#2DAA9E] transition-colors duration-300">
                  {item.name}
                </h3>
                
                <p className="text-gray-600 mb-6 text-sm md:text-base">
                  Explore the best {item.name.toLowerCase()} options for your baby's safety and comfort.
                </p>

                <a
                  href={item.link} 
                  className="inline-flex items-center justify-between w-full px-4 py-3 bg-[#2DAA9E] text-white font-medium rounded-lg hover:bg-[#2DAA9E]/90 transition-all duration-300 group/btn"
                >
                  <span>Explore Blog</span>
                  <svg 
                    className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform duration-300" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div> 
      </div>
    </div>
  );
}

export default BlogsHome;