"use client";
import React, { useEffect, useState } from "react";
import { 
  FaEnvelope, 
  FaMapMarkerAlt, 
  FaUsers,
  FaLightbulb,
  FaClock,
  FaHeadset,
  FaCheckCircle,
  FaArrowRight,
  FaCopy
} from 'react-icons/fa';

function Contact() {
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setLoading(false);
  }, []);

  const copyToClipboard = () => {
    navigator.clipboard.writeText("suggestions@bestbabygear.org");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-[#2DAA9E] border-solid"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-[#2DAA9E]/10 rounded-2xl mb-6">
            <FaEnvelope className="w-10 h-10 text-[#2DAA9E]" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Get In <span className="text-[#2DAA9E]">Touch</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Have questions, suggestions, or feedback? We're here to help!
          </p>
        </div>

        {/* Main Contact Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Email Contact Card */}
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100 hover:shadow-2xl transition-shadow duration-300">
            <div className="flex items-center mb-6">
              <div className="w-16 h-16 bg-[#2DAA9E]/10 rounded-2xl flex items-center justify-center mr-4">
                <FaEnvelope className="w-8 h-8 text-[#2DAA9E]" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Email Us Directly</h2> 
              </div>
            </div>

            <div className="mb-8">
              <div className="flex items-center justify-between bg-gray-50 rounded-xl p-4 mb-4">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-[#2DAA9E] rounded-lg flex items-center justify-center mr-3">
                    <FaEnvelope className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Primary Email</p>
                    <p className="text-lg font-bold text-[#2DAA9E]">info@bestbabygears.com</p>
                  </div>
                </div>
                <button
                  onClick={copyToClipboard}
                  className="px-4 py-2 bg-[#2DAA9E]/10 text-[#2DAA9E] font-medium rounded-lg hover:bg-[#2DAA9E]/20 transition-colors flex items-center"
                >
                  <FaCopy className="w-4 h-4 mr-2" />
                  {copied ? 'Copied!' : 'Copy'}
                </button>
              </div> 
            </div>

            <div className="border-t border-gray-100 pt-6">
              <h3 className="text-lg font-bold text-gray-900 mb-3">What to Include</h3>
              <ul className="space-y-2">
                <li className="flex items-center text-gray-600">
                  <FaCheckCircle className="w-4 h-4 text-[#2DAA9E] mr-2" />
                  Your name and contact information
                </li>
                <li className="flex items-center text-gray-600">
                  <FaCheckCircle className="w-4 h-4 text-[#2DAA9E] mr-2" />
                  Clear subject line
                </li>
                <li className="flex items-center text-gray-600">
                  <FaCheckCircle className="w-4 h-4 text-[#2DAA9E] mr-2" />
                  Detailed message about your inquiry
                </li>
              </ul>
            </div>
          </div>

          {/* Office Location Card */}
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100 hover:shadow-2xl transition-shadow duration-300">
            <div className="flex items-center mb-6">
              <div className="w-16 h-16 bg-[#2DAA9E]/10 rounded-2xl flex items-center justify-center mr-4">
                <FaMapMarkerAlt className="w-8 h-8 text-[#2DAA9E]" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Our Office</h2>
                <p className="text-gray-600">Where we're located</p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-gradient-to-r from-[#2DAA9E]/5 to-[#2DAA9E]/10 rounded-xl p-6">
                <div className="flex items-start">
                  <div className="w-10 h-10 bg-[#2DAA9E] rounded-lg flex items-center justify-center mr-3 mt-1">
                    <FaMapMarkerAlt className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">Best Baby Gears</h3>
                    <div className="space-y-1 text-gray-700">
                      <p>532 Stone Rd Suite F Benicia</p>
                      <p> CA 94510</p> 
                    </div>
                  </div>
                </div>
              </div> 
            </div>
          </div>
        </div>

        {/* Support Topics */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            How We Can <span className="text-[#2DAA9E]">Help</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: <FaUsers className="w-6 h-6" />,
                title: "Product Suggestions",
                description: "Recommend products you'd like us to review"
              },
              {
                icon: <FaLightbulb className="w-6 h-6" />,
                title: "Content Ideas",
                description: "Suggest topics for our blog and guides"
              },
              {
                icon: <FaHeadset className="w-6 h-6" />,
                title: "Partnerships",
                description: "Business and collaboration inquiries"
              },
              {
                icon: <FaClock className="w-6 h-6" />,
                title: "Quick Support",
                description: "Get answers to your questions"
              }
            ].map((topic, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300">
                <div className="w-12 h-12 bg-[#2DAA9E]/10 rounded-xl flex items-center justify-center mb-4">
                  <div className="text-[#2DAA9E]">{topic.icon}</div>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{topic.title}</h3>
                <p className="text-gray-600">{topic.description}</p>
              </div>
            ))}
          </div>
        </div>  
      </div>
    </div>
  );
}

export default Contact;