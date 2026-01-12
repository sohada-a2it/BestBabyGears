"use client";
import React, { useEffect, useState } from "react";
import {
  FaGavel,
  FaFileContract,
  FaBalanceScale,
  FaShieldAlt,
  FaExclamationTriangle,
  FaLink,
  FaSyncAlt,
  FaBook,
  FaHammer,
  FaGlobeAmericas,
  FaEnvelope,
  FaArrowRight
} from 'react-icons/fa';

export default function Terms() {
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
            <FaGavel className="w-10 h-10 text-[#2DAA9E]" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Terms & <span className="text-[#2DAA9E]">Conditions</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Please read these terms carefully before using our website
          </p>
        </div>



        {/* Agreement Warning */}
        <div className="mb-12">
          <div className="bg-gradient-to-r from-[#2DAA9E]/5 to-[#2DAA9E]/10 rounded-2xl p-6 border border-[#2DAA9E]/20">
            <div className="flex items-start">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-[#2DAA9E] rounded-xl flex items-center justify-center">
                  <FaExclamationTriangle className="w-6 h-6 text-white" />
                </div>
              </div>
              <div className="ml-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  Important Legal Notice
                </h3>
                <p className="text-lg text-gray-700">
                  By accessing this website, you are agreeing to be bound by these Terms and Conditions of Use,
                  all applicable laws and regulations, and agree that you are responsible for compliance with
                  any applicable local laws. These Terms constitute a legally binding contract with Best Baby Gear.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 mb-12 border border-gray-100">
          {/* Definitions Section */}
          <section className="mb-12">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-[#2DAA9E]/10 rounded-xl flex items-center justify-center mr-4">
                <FaBook className="w-6 h-6 text-[#2DAA9E]" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">
                1. Definitions
              </h2>
            </div>
            <div className="bg-gray-50 rounded-xl p-6 border-l-4 border-[#2DAA9E]">
              <div className="space-y-4">
                <div>
                  <span className="font-bold text-[#2DAA9E]">"You" and "your"</span>
                  <p className="text-gray-700 ml-2">refer to you, as a user of the Site.</p>
                </div>
                <div>
                  <span className="font-bold text-[#2DAA9E]">"User"</span>
                  <p className="text-gray-700 ml-2">is someone who accesses, browses, or in any way uses the Site.</p>
                </div>
                <div>
                  <span className="font-bold text-[#2DAA9E]">"We", "us", and "our"</span>
                  <p className="text-gray-700 ml-2">refer to Best Baby Gear.</p>
                </div>
                <div>
                  <span className="font-bold text-[#2DAA9E]">"Content"</span>
                  <p className="text-gray-700 ml-2">means text, images, audio, video, and all other forms of data or communication.</p>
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

          {/* Changes to Terms */}
          <section className="mb-12">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-[#2DAA9E]/10 rounded-xl flex items-center justify-center mr-4">
                <FaSyncAlt className="w-6 h-6 text-[#2DAA9E]" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">
                2. Changes to Terms of Service
              </h2>
            </div>
            <div className="bg-gradient-to-r from-white to-[#2DAA9E]/5 rounded-xl p-6">
              <p className="text-gray-700 leading-relaxed">
                We may modify the Terms from time to time by posting updates on this site or notifying you directly.
                You should revisit these Terms regularly, as revised versions are binding. Your continued use of
                the Site constitutes acceptance of any modifications.
              </p>
            </div>
          </section>

          {/* Grid of Key Sections */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {/* Use License */}
            <div className="bg-white rounded-2xl p-6 border border-gray-200 hover:shadow-lg transition-shadow duration-300">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-[#2DAA9E]/10 rounded-lg flex items-center justify-center mr-3">
                  <FaFileContract className="w-5 h-5 text-[#2DAA9E]" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">
                  3. Use License
                </h3>
              </div>
              <p className="text-gray-700 mb-4">
                Permission is granted to temporarily download one copy of the materials for personal,
                non-commercial viewing only.
              </p>
              <div className="bg-[#2DAA9E]/5 rounded-lg p-4">
                <h4 className="font-bold text-gray-900 mb-2">Prohibited Actions:</h4>
                <ul className="space-y-2 text-sm">
                  {[
                    "Modify or copy the materials",
                    "Use for commercial purposes",
                    "Decompile or reverse engineer",
                    "Remove copyright notices",
                    "Mirror on another server"
                  ].map((item, index) => (
                    <li key={index} className="flex items-center">
                      <div className="w-2 h-2 bg-[#2DAA9E] rounded-full mr-2"></div>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Disclaimer */}
            <div className="bg-white rounded-2xl p-6 border border-gray-200 hover:shadow-lg transition-shadow duration-300">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-[#2DAA9E]/10 rounded-lg flex items-center justify-center mr-3">
                  <FaShieldAlt className="w-5 h-5 text-[#2DAA9E]" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">
                  4. Disclaimer
                </h3>
              </div>
              <p className="text-gray-700 mb-4">
                The materials are provided "as is" without warranties of merchantability,
                fitness for purpose, or non-infringement.
              </p>
              <div className="bg-red-50 rounded-lg p-4 border border-red-100">
                <div className="flex items-center">
                  <FaExclamationTriangle className="w-5 h-5 text-red-500 mr-2" />
                  <span className="font-medium text-gray-900">Important:</span>
                </div>
                <p className="text-gray-700 text-sm mt-2">
                  You agree to indemnify and hold Best Baby Gear harmless from any claims
                  arising from your use of the Site.
                </p>
              </div>
            </div>
          </div>

          {/* Limitations */}
          <section className="mb-12">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-[#2DAA9E]/10 rounded-xl flex items-center justify-center mr-4">
                <FaBalanceScale className="w-6 h-6 text-[#2DAA9E]" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">
                5. Limitations
              </h2>
            </div>
            <div className="bg-gray-50 rounded-xl p-6">
              <p className="text-gray-700 leading-relaxed">
                In no event shall Best Baby Gear or its suppliers be liable for any damages
                (including loss of data, profits, or business interruption) arising out
                of the use or inability to use the materials, even if an authorized
                representative has been notified of the possibility of such damage.
              </p>
            </div>
          </section>

          {/* Revisions & Errata */}
          <section className="mb-12">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-[#2DAA9E]/10 rounded-xl flex items-center justify-center mr-4">
                <FaHammer className="w-6 h-6 text-[#2DAA9E]" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">
                6. Revisions and Errata
              </h2>
            </div>
            <div className="bg-gradient-to-r from-white to-[#2DAA9E]/5 rounded-xl p-6">
              <p className="text-gray-700 leading-relaxed">
                The materials appearing on Best Baby Gear's site could include technical, typographical,
                or photographic errors. Best Baby Gear may make changes to the materials at any time
                without notice but does not commit to updating them.
              </p>
            </div>
          </section>

          {/* Grid for Links & Restrictions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {/* Links */}
            <div className="bg-white rounded-2xl p-6 border border-gray-200">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-[#2DAA9E]/10 rounded-lg flex items-center justify-center mr-3">
                  <FaLink className="w-5 h-5 text-[#2DAA9E]" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">
                  7. Links
                </h3>
              </div>
              <p className="text-gray-700">
                Best Baby Gear has not reviewed all linked sites and is not responsible for their content.
                The inclusion of any link does not imply endorsement. Use of linked websites is at your own risk.
              </p>
            </div>

            {/* Restrictions */}
            <div className="bg-white rounded-2xl p-6 border border-gray-200">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-[#2DAA9E]/10 rounded-lg flex items-center justify-center mr-3">
                  <FaExclamationTriangle className="w-5 h-5 text-[#2DAA9E]" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">
                  8. Restrictions
                </h3>
              </div>
              <p className="text-gray-700 mb-4">
                You agree not to engage in any activity that violates laws or infringes rights.
              </p>
              <div className="bg-[#2DAA9E]/5 rounded-lg p-3">
                <p className="text-sm text-gray-700">
                  Including but not limited to: harassment, spamming, data scraping, hacking,
                  or spreading malicious software.
                </p>
              </div>
            </div>
          </div>

          {/* Governing Law */}
          <section className="mb-8">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-[#2DAA9E]/10 rounded-xl flex items-center justify-center mr-4">
                <FaGlobeAmericas className="w-6 h-6 text-[#2DAA9E]" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">
                9. Governing Law
              </h2>
            </div>
            <div className="bg-gradient-to-r from-[#2DAA9E]/5 to-[#2DAA9E]/10 rounded-2xl p-6 border border-[#2DAA9E]/20">
              <div className="flex items-center">
                <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center mr-4">
                  <span className="text-2xl font-bold text-[#2DAA9E]">TX</span>
                </div>
                <div>
                  <p className="text-lg text-gray-700 font-medium">
                    State of Texas Jurisdiction
                  </p>
                  <p className="text-gray-600">
                    Any claim relating to Best Baby Gear's website shall be governed by
                    the laws of the State of Texas without regard to conflict of law provisions.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Acceptance Section */}
          <div className="mt-12 pt-8 border-t border-gray-200">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-[#2DAA9E] rounded-2xl mb-4">
                <FaGavel className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Your Acceptance
              </h3>
              <p className="text-gray-700 max-w-2xl mx-auto">
                By accessing and using this website, you acknowledge that you have read,
                understood, and agree to be bound by these Terms and Conditions of Use.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}