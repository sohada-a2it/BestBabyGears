"use client";
import Link from "next/link";

/**
 * Shared Sidebar component
 * @param {Array} links - Array of { name, href } objects
 * @param {string} currentPath - Current path passed from parent layout/page
 */
export default function Sidebar({ links, currentPath }) {
  return (
    <aside className="w-full md:w-[25%] flex flex-col gap-6 mt-3">
      <div className="flex flex-col bg-gray-50 shadow-lg rounded-lg py-6 px-6 space-y-4">
        <h2 className="text-xl md:text-2xl font-bold text-gray-800 text-center">
          Related Categories
        </h2>

        {links.map((item) => {
          const isActive = currentPath === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`link ${isActive ? "link-active" : "link-inactive"}`}
            >
              {item.name}
            </Link>
          );
        })}
      </div>
                {/* How We Rank Section */}
          <div className="hidden md:block bg-gray-50 py-6 px-6 shadow-lg mt-6 rounded-lg">
            <div className="max-w-screen-xl mx-auto text-center">
              <h1 className="text-3xl font-bold text-gray-800 mb-8">How We Rank</h1>
              <div className="mb-6">
                <h2 className="text-xl font-semibold text-gray-800 mb-2">Expert Analysis</h2>
                <p className="text-lg text-gray-600 leading-relaxed">
                  Our team of experts highlights useful information so you can easily compare products to find the one that's right for you.
                </p>
              </div>
              <div className="mb-6">
                <h2 className="text-xl font-semibold text-gray-800 mb-4">Award-Winning Tech</h2>
                <p className="text-lg text-gray-600 leading-relaxed">
                  Our technology analyzes thousands of purchase trends to bring you the top product recommendations.
                </p>
              </div>
              <div className="mt-6 flex justify-center">
                <img
                  src="/images/rank.jfif"
                  alt="How We Rank"
                  className="max-w-[50px] h-[50px] rounded-lg shadow-lg"
                />
              </div>
            </div>
          </div>

          {/* Why Trust Section */}
          <div className="bg-white p-6 shadow-xl rounded-lg max-w-4xl mx-auto mt-6 hidden md:block">
            <h1 className="text-xl font-semibold text-gray-800 mb-6">Why Trust Our Reviews?</h1>
            <p className="text-lg text-gray-600 mb-4">
              1,000,000+ shoppers use Buyer's Guide every week to find the best products and services online.
            </p>
            <p className="text-lg text-gray-600 mb-6">
              Learn more about{" "}
              <span className="text-blue-600 hover:text-blue-800">
                <a href="#">our rankings</a>
              </span>.
            </p>
            <div className="flex justify-center mt-6">
              <img
                src="/images/reviews.jfif"
                alt="Reviews"
                className="w-[50px] h-[50px] rounded-lg shadow-lg"
              />
            </div>
          </div>

          {/* Reliable, Safe & Secure */}
          <div className="bg-white p-6 shadow-lg mt-6 hidden md:block">
            <div className="max-w-screen-xl mx-auto text-center flex flex-col md:flex-row items-center justify-center gap-6">
              <div>
                <h1 className="text-3xl font-semibold text-gray-800 mb-4">Reliable, Safe & Secure</h1>
                <p className="text-lg text-gray-600 mb-4">Helping millions of users make smarter purchases online.</p>
              </div>
              <div className=" ">
                <img
                  src="/images/safe1.png"
                  alt="Safe and Secure 1"
                  className="w-30 h-auto rounded-lg shadow-lg transition-transform transform hover:scale-105"
                />
                <img
                  src="/images/safe2.png"
                  alt="Safe and Secure 2"
                  className="w-30 h-auto rounded-lg shadow-lg transition-transform transform hover:scale-105"
                />
              </div>
            </div>
          </div>
    </aside>
  );
}
