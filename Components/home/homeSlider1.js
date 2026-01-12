"use client";
import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { CiCircleChevLeft, CiCircleChevRight } from "react-icons/ci";

export default function HomeSlider1() {
  // Custom Next Arrow
  const NextArrow = ({ onClick }) => (
    <div
      onClick={onClick}
      className="
        absolute
        top-1/2
        right-1
        sm:right-3
        transform -translate-y-1/2
        z-40
        cursor-pointer
        w-6 h-6
        sm:w-10 sm:h-10
        bg-[#2DAA9E]/70
        hover:bg-[#2DAA9E]
        flex items-center justify-center
        rounded-full
        text-lg sm:text-2xl
        text-white
        transition
      "
    >
      <CiCircleChevRight />
    </div>
  );

  // Custom Prev Arrow
  const PrevArrow = ({ onClick }) => (
    <div
      onClick={onClick}
      className="
        absolute
        top-1/2
        left-1
        sm:left-3
        transform -translate-y-1/2
        z-40
        cursor-pointer
        w-6 h-6
        sm:w-10 sm:h-10
        bg-[#2DAA9E]/70
        hover:bg-[#2DAA9E]
        flex items-center justify-center
        rounded-full
        text-lg sm:text-2xl
        text-white
        transition
      "
    >
      <CiCircleChevLeft />
    </div>
  );

  const settings = {
    dots: false,
    infinite: true,
    speed: 1200,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    autoplay: true,
    autoplaySpeed: 3000,
    adaptiveHeight: true,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    appendDots: (dots) => (
      <div className="mt-3 sm:mt-5">
        <ul>{dots}</ul>
      </div>
    ),
    customPaging: (i) => (
      <div className="w-2 h-2 sm:w-3 sm:h-3 bg-gray-300 rounded-full hover:bg-yellow-500 transition"></div>
    ),
  };

  const slides = [
    { img: "/images/banner1.jpg" },
    { img: "/images/banner2.jpg" },
    { img: "/images/banner3.jpg" },
  ];

  return (
    <div className="w-full sm:w-[70%] md:w-[80%] lg:w-[85%] max-w-7xl mx-auto px-2 sm:px-0 z-40 mt-4">
      <Slider {...settings}>
        {slides.map((slide, idx) => (
          <div key={idx} className="relative w-full">
            <div className="relative w-full h-[150px] sm:h-[250px] md:h-[350px] lg:h-[450px] xl:h-[550px] rounded-lg overflow-hidden">
              <img
                src={slide.img}
                alt={`Banner ${idx + 1}`}
                className="w-full h-full object-cover transition-transform"
              />
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
}
