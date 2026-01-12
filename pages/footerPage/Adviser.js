"use client";
import React, { useEffect, useState } from 'react';
import { 
  FaExclamationCircle, 
  FaShieldAlt, 
  FaBalanceScale, 
  FaHandshake, 
  FaSearch, 
  FaStar,
  FaFileContract,
  FaInfoCircle
} from 'react-icons/fa';

function Adviser() {  
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(false);
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-[#2DAA9E] border-solid"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-[#2DAA9E]/10 rounded-2xl mb-6">
            <FaExclamationCircle className="w-10 h-10 text-[#2DAA9E]" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Advertiser <span className="text-[#2DAA9E]">Disclosure</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Transparency and integrity in every recommendation
          </p>
        </div>

        {/* Main Content Card */}
        <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 mb-12 border border-gray-100">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-10">
            {/* Key Disclosure Points */}
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <FaInfoCircle className="w-6 h-6 text-[#2DAA9E] mr-3" />
                Our Disclosure Statement
              </h2>
              
              <div className="space-y-6">
                <div className="bg-gray-50 rounded-xl p-6 border-l-4 border-[#2DAA9E]">
                  <p className="text-lg leading-relaxed text-gray-700">
                    <span className="font-bold text-[#2DAA9E]">Best Baby Gear</span> is an independent, 
                    advertising-supported comparison website. Products and services featured on this site 
                    may be from companies that provide compensation to us.
                  </p>
                </div>

                <div className="bg-gray-50 rounded-xl p-6 border-l-4 border-[#2DAA9E]">
                  <p className="text-lg leading-relaxed text-gray-700">
                    This compensation can influence the placement and order of products that appear on the website. 
                    However, our editorial independence remains paramount in all content creation.
                  </p>
                </div>

                <div className="bg-gray-50 rounded-xl p-6 border-l-4 border-[#2DAA9E]">
                  <p className="text-lg leading-relaxed text-gray-700">
                    As an <span className="font-bold text-[#2DAA9E]">Amazon Associate</span>, we earn from qualifying 
                    purchases. Our editorial content, product evaluations, and recommendations are based on 
                    independent research and analysis.
                  </p>
                </div>

                <div className="bg-gray-50 rounded-xl p-6 border-l-4 border-[#2DAA9E]">
                  <p className="text-lg leading-relaxed text-gray-700">
                    We strive to maintain transparency and integrity in all our reviews and product comparisons 
                    so you can make confident purchasing decisions with complete trust.
                  </p>
                </div>
              </div>
            </div>

            {/* Sidebar - Key Principles */}
            <div className="lg:col-span-1">
              <div className="bg-gradient-to-b from-[#2DAA9E]/5 to-white rounded-2xl p-6 border border-[#2DAA9E]/20">
                <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                  <FaShieldAlt className="w-5 h-5 text-[#2DAA9E] mr-2" />
                  Our Principles
                </h3>
                
                <div className="space-y-4">
                  {[
                    { icon: <FaBalanceScale className="w-4 h-4" />, text: "Editorial Independence" },
                    { icon: <FaHandshake className="w-4 h-4" />, text: "Transparent Partnerships" },
                    { icon: <FaSearch className="w-4 h-4" />, text: "Independent Research" },
                    { icon: <FaStar className="w-4 h-4" />, text: "Unbiased Reviews" },
                    { icon: <FaFileContract className="w-4 h-4" />, text: "Full Disclosure" }
                  ].map((principle, index) => (
                    <div key={index} className="flex items-center bg-white rounded-lg p-3 shadow-sm">
                      <div className="w-8 h-8 bg-[#2DAA9E]/10 rounded-lg flex items-center justify-center mr-3">
                        <div className="text-[#2DAA9E]">{principle.icon}</div>
                      </div>
                      <span className="font-medium text-gray-700">{principle.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Important Notice */}
          <div className="bg-gradient-to-r from-[#2DAA9E]/5 to-[#2DAA9E]/10 rounded-2xl p-8 border border-[#2DAA9E]/20">
            <div className="flex items-start">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-[#2DAA9E] rounded-xl flex items-center justify-center">
                  <FaExclamationCircle className="w-6 h-6 text-white" />
                </div>
              </div>
              <div className="ml-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  Important Notice
                </h3>
                <p className="text-lg text-gray-700">
                  Please note that <span className="font-bold text-[#2DAA9E]">Best Baby Gear</span> does not include 
                  every available product or offer in the marketplace. Our selections are based on thorough 
                  research, testing, and analysis to bring you the most reliable and helpful recommendations.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Frequently Asked <span className="text-[#2DAA9E]">Questions</span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                question: "How does compensation affect your reviews?",
                answer: "While we receive compensation, our editorial team maintains complete independence. All reviews are based on objective testing and analysis."
              },
              {
                question: "Are your Amazon links affiliate links?",
                answer: "Yes, as an Amazon Associate, we earn from qualifying purchases. This helps support our research while keeping our content free."
              },
              {
                question: "How do you choose which products to feature?",
                answer: "Products are selected based on extensive research, safety standards, user reviews, and expert testing."
              },
              {
                question: "Can I trust your recommendations?",
                answer: "Absolutely. We prioritize transparency and integrity, ensuring all recommendations are honest and well-researched."
              }
            ].map((faq, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300">
                <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center">
                  <div className="w-6 h-6 bg-[#2DAA9E]/10 rounded-lg flex items-center justify-center mr-3">
                    <span className="text-[#2DAA9E] font-bold">Q</span>
                  </div>
                  {faq.question}
                </h3>
                <p className="text-gray-600">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div> 
      </div> 
    </div>
  );
}

export default Adviser;