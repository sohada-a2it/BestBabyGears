"use client";
import React, { useEffect, useState } from "react";
import { 
  FaShieldAlt, 
  FaFileContract, 
  FaLock, 
  FaCookieBite, 
  FaLink, 
  FaBalanceScale,
  FaGlobeAmericas,
  FaUserCheck,
  FaSyncAlt,
  FaEnvelope,
  FaExclamationTriangle
} from 'react-icons/fa';

export default function Privacy() {  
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
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-[#2DAA9E]/10 rounded-2xl mb-6">
            <FaShieldAlt className="w-10 h-10 text-[#2DAA9E]" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Privacy <span className="text-[#2DAA9E]">Policy</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Your privacy and data security are our top priorities
          </p>
        </div> 

        {/* Main Content */}
        <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 mb-12 border border-gray-100">
          {/* Definitions Section */}
          <section className="mb-12">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-[#2DAA9E]/10 rounded-xl flex items-center justify-center mr-4">
                <FaFileContract className="w-6 h-6 text-[#2DAA9E]" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">
                Definitions
              </h2>
            </div>
            <div className="bg-gray-50 rounded-xl p-6 border-l-4 border-[#2DAA9E]">
              <div className="space-y-4">
                <div>
                  <span className="font-bold text-[#2DAA9E]">"You" and "your"</span>
                  <p className="text-gray-700 ml-2">refer to you, as a user of the Site.</p>
                </div>
                <div>
                  <span className="font-bold text-[#2DAA9E]">"We", "us", and "our"</span>
                  <p className="text-gray-700 ml-2">refer to Best Baby Gear.</p>
                </div>
                <div>
                  <span className="font-bold text-[#2DAA9E]">"Content"</span>
                  <p className="text-gray-700 ml-2">means text, images, photos, audio, video, location data, and all other forms of data or communication.</p>
                </div>
                <div>
                  <span className="font-bold text-[#2DAA9E]">"User Content"</span>
                  <p className="text-gray-700 ml-2">means Content that users submit or transmit to, through, or in connection with the Site.</p>
                </div>
                <div>
                  <span className="font-bold text-[#2DAA9E]">"Site Content"</span>
                  <p className="text-gray-700 ml-2">means all of the Content that is made available in connection with the Site.</p>
                </div>
              </div>
            </div>
          </section>

          {/* Information Collection */}
          <section className="mb-12">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-[#2DAA9E]/10 rounded-xl flex items-center justify-center mr-4">
                <FaUserCheck className="w-6 h-6 text-[#2DAA9E]" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">
                What information do we collect?
              </h2>
            </div>
            <div className="bg-gray-50 rounded-xl p-6">
              <p className="text-gray-700 leading-relaxed mb-4">
                We collect information from you when you visit or register on our site. Among other things, that information may include:
              </p>
              <ul className="list-disc list-inside ml-4 space-y-2 text-gray-700">
                <li>What pages you visit</li>
                <li>The page that referred you to our site</li>
                <li>Whether you clicked on an advertisement</li>
                <li>Information about your internet connection</li>
                <li>Other, non-personally identifying information</li>
              </ul>
              <p className="text-gray-700 leading-relaxed mt-4">
                If you choose to provide it, we may also collect your email address and purchase information after clicking one of our links.
              </p>
            </div>
          </section>

          {/* Grid of Key Sections */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {/* Use of Information */}
            <div className="bg-gradient-to-br from-white to-[#2DAA9E]/5 rounded-2xl p-6 border border-gray-100">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-[#2DAA9E]/10 rounded-lg flex items-center justify-center mr-3">
                  <FaFileContract className="w-5 h-5 text-[#2DAA9E]" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">
                  Use of Your Information
                </h3>
              </div>
              <ul className="space-y-3">
                {[
                  "To improve our website and advertising products",
                  "To send periodic emails or newsletters",
                  "To provide partners with analysis of deal performance and ad campaigns",
                  "To track sales referred by our advertisements"
                ].map((item, index) => (
                  <li key={index} className="flex items-start">
                    <div className="w-5 h-5 bg-[#2DAA9E]/10 rounded-full flex items-center justify-center mr-3 mt-1">
                      <div className="w-2 h-2 bg-[#2DAA9E] rounded-full"></div>
                    </div>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul> 
            </div>

            {/* Information Protection */}
            <div className="bg-gradient-to-br from-white to-[#2DAA9E]/5 rounded-2xl p-6 border border-gray-100">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-[#2DAA9E]/10 rounded-lg flex items-center justify-center mr-3">
                  <FaLock className="w-5 h-5 text-[#2DAA9E]" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">
                  Information Protection
                </h3>
              </div>
              <p className="text-gray-700 mb-4">
                We implement a variety of security measures to maintain the safety of your personal information. We do not maintain any sensitive personal data.
              </p>
              <div className="bg-[#2DAA9E]/5 rounded-lg p-4">
                <div className="flex items-center">
                  <FaShieldAlt className="w-5 h-5 text-[#2DAA9E] mr-2" />
                  <span className="font-medium text-gray-700">Advanced Security Protocols</span>
                </div>
              </div>
            </div>
          </div>

          {/* Cookie Usage */}
          <section className="mb-12">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-[#2DAA9E]/10 rounded-xl flex items-center justify-center mr-4">
                <FaCookieBite className="w-6 h-6 text-[#2DAA9E]" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">
                Cookie Usage
              </h2>
            </div>
            <div className="bg-gray-50 rounded-xl p-6">
              <p className="text-gray-700 leading-relaxed">
                Yes. Cookies are small files stored by your browser to help us remember preferences, track ads, and analyze site traffic. We may use third-party services like Google Analytics to better understand our visitors. These providers cannot use collected data except to help us operate and improve our services.
              </p>
            </div>
          </section>

          {/* Information Disclosure */}
          <section className="mb-12">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-[#2DAA9E]/10 rounded-xl flex items-center justify-center mr-4">
                <FaExclamationTriangle className="w-6 h-6 text-[#2DAA9E]" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">
                Information Disclosure
              </h2>
            </div>
            <div className="bg-gray-50 rounded-xl p-6">
              <p className="text-gray-700 leading-relaxed">
                Visitor information may be shared with trusted third parties who help us operate our website or conduct business. We may also release information to comply with law, enforce site policies, or protect rights and safety.
              </p>
            </div>
          </section>

          {/* Third Party Links */}
          <section className="mb-12">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-[#2DAA9E]/10 rounded-xl flex items-center justify-center mr-4">
                <FaLink className="w-6 h-6 text-[#2DAA9E]" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">
                Third Party Links
              </h2>
            </div>
            <div className="bg-gray-50 rounded-xl p-6">
              <p className="text-gray-700 leading-relaxed">
                Occasionally, we may include or offer third-party products or services. These sites have independent privacy policies, and we are not responsible for their content. We appreciate feedback about any third-party links.
              </p>
            </div>
          </section>

          {/* Compliance Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {/* California Compliance */}
            <div className="bg-white rounded-2xl p-6 border border-gray-200">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-[#2DAA9E]/10 rounded-lg flex items-center justify-center mr-3">
                  <FaBalanceScale className="w-5 h-5 text-[#2DAA9E]" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">
                  California Compliance
                </h3>
              </div>
              <p className="text-gray-700">
                We comply with the California Online Privacy Protection Act and do not distribute personal information without consent. Our site and services are directed to users aged 13 or older.
              </p>
            </div>

            {/* Global Privacy */}
            <div className="bg-white rounded-2xl p-6 border border-gray-200">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-[#2DAA9E]/10 rounded-lg flex items-center justify-center mr-3">
                  <FaGlobeAmericas className="w-5 h-5 text-[#2DAA9E]" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">
                  Global Privacy
                </h3>
              </div>
              <p className="text-gray-700 mb-4">
                We comply with all applicable global privacy regulations.
              </p> 
            </div>
          </div>

          {/* Terms & Conditions */}
          <section className="mb-12">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-[#2DAA9E]/10 rounded-xl flex items-center justify-center mr-4">
                <FaFileContract className="w-6 h-6 text-[#2DAA9E]" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">
                Terms and Conditions
              </h2>
            </div>
            <div className="bg-gray-50 rounded-xl p-6">
              <p className="text-gray-700 leading-relaxed">
                Please also review our{" "}
                <a
                  href="/footer/terms"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#2DAA9E] font-bold hover:underline"
                >
                  Terms & Conditions
                </a>{" "}
                to understand the disclaimers and limitations of liability governing your use of our website.
              </p>
            </div>
          </section>

          {/* Consent & Changes */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-r from-[#2DAA9E]/5 to-[#2DAA9E]/10 rounded-2xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Your Consent
              </h3>
              <p className="text-gray-700">
                By using our site, you consent to our online privacy policy.
              </p>
            </div>
            <div className="bg-gradient-to-r from-[#2DAA9E]/5 to-[#2DAA9E]/10 rounded-2xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Policy Changes
              </h3>
              <p className="text-gray-700">
                If we decide to change our privacy policy, we will post updates on this page.
              </p>
            </div>
          </div>
        </div> 
      </div>
    </div>
  );
}