// app/best-cribs/page.jsx
"use client";
import Image from "next/image";
import { useEffect, useState } from "react"; 
import BlogNav from "./BlogNav";

export default function CribsPage() {
  const [openFAQ, setOpenFAQ] = useState(null);
  const toggleFAQ = (index) => setOpenFAQ(openFAQ === index ? null : index); 

  const faqs = [
    { q: "What size crib should I choose for my baby?", a: 'Standard cribs are usually 52" × 28". Convertible cribs grow with your child and may last longer.' },
    { q: "Are convertible cribs safe?", a: "Yes, if they meet JPMA/CPSC certifications. Ensure correct assembly and follow manufacturer instructions." },
    { q: "Can I use a crib for twins?", a: "Use a double crib or two standard cribs placed safely apart. Never place two babies in one crib." },
    { q: "How long can a baby use a crib?", a: "Typically until 3–4 years or when child can climb out. Convertible cribs extend usage." },
    { q: "What safety features should I check?", a: "Check slat spacing <2.375\", non-toxic finishes, sturdy construction, and JPMA/CPSC certification." },
  ];

  const rows = [
    { factor: "Size & Fit", look: 'Ensure crib dimensions match your room; slat spacing <2.375".' },
    { factor: "Safety & Certification", look: "JPMA, CPSC compliant; non-toxic finishes; sturdy construction." },
    { factor: "Convertible Options", look: "Convertible cribs adapt to toddler/daybed stages." },
    { factor: "Materials & Durability", look: "Solid/engineered wood; durable finish; smooth edges." },
    { factor: "Ease of Assembly", look: "Clear instructions, minimal tools, stable construction." },
    { factor: "Mobility & Storage", look: "Optional wheels; some include storage drawers." },
    { factor: "Design & Aesthetics", look: "Neutral colors, modern/classic design; matches nursery." }, 
  ];

  return (
    <div className="w-full overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-2">
        <div className="flex flex-col items-center gap-10">

          {/* Top Nav */}
          <div className="w-full gap-3 bg-gray-50 p-4 rounded-xl shadow-md">
            <BlogNav />
          </div>

          {/* Main Section */}
          <div className="  to-white min-h-screen ">
            <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden  ">

              {/* Header Image */}
              <div className="relative w-full h-80 md:h-[450px]">
                <Image
                  src="/images/babycrib.jpg"
                  alt="Best Baby Cribs"
                  fill
                  className="object-cover object-bottom"
                  priority
                />
                <div className="absolute inset-0 bg-black/25 flex items-end p-6">
                  <h1 className="text-3xl md:text-5xl font-bold text-white drop-shadow-lg">
                    Best Baby Cribs Review 
                  </h1>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 md:p-10 space-y-10"> 

                {/* Introduction */}
                <section className="space-y-3">
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-800 border-l-4  pl-3">
                    Introduction
                  </h2>
                  <p className="text-gray-700 leading-relaxed">
                    Selecting the right crib is crucial for your baby’s safety, comfort, and long-term use. In , cribs come with improved safety standards, versatile designs, and features that help both babies and parents.
                  </p>
                </section>

                {/* Buying Guide Highlights */}
                <section className="space-y-3">
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-800 border-l-4   pl-3">
                    What Makes a Great Crib? (Buying Guide Highlights)
                  </h2>
                  <ul className="list-disc list-inside text-gray-700 space-y-2 leading-relaxed">
                    <li><strong>Proper Size Fit:</strong> Safe slat spacing and proper dimensions.</li>
                    <li><strong>Safety:</strong> JPMA/CPSC certifications; non-toxic finishes.</li>
                    <li><strong>Convertible Design:</strong> Adapts to toddler bed or daybed.</li>
                    <li><strong>Durability:</strong> Solid construction with quality materials.</li>
                    <li><strong>Ease of Assembly:</strong> Minimal tools, clear instructions.</li>
                    <li><strong>Additional Features:</strong> Storage drawers, wheels, aesthetic appeal.</li>
                  </ul>
                </section>

                {/* Quick Summary & Editor Rating */}
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="  rounded-2xl p-6 border ">
                    <h3 className="text-xl font-semibold mb-3 ">🛏 Quick Summary</h3>
                    <ul className="list-disc list-inside text-gray-700 space-y-1">
                      <li>Safe, sturdy, and JPMA-certified</li>
                      <li>Non-toxic finishes</li>
                      <li>Convertible for long-term use</li> 
                    </ul>
                  </div>
                  <div className="  rounded-2xl p-6 flex flex-col justify-center text-center">
                    <h3 className="text-lg font-semibold text-gray-800">Editor’s Rating</h3>
                    <div className="text-4xl font-extrabold   my-2">4.7 / 5 ⭐</div>
                    <p className="text-gray-600 text-sm">Safety, durability, and versatility make it a top choice for .</p>
                  </div>
                </div>

                {/* Factors Table */}
                <section className="my-8">
                  <div className="overflow-x-auto">
                    <table className="w-full border border-gray-200 rounded-lg text-left">
                      <thead className=" ">
                        <tr>
                          <th className="p-3 md:p-4 font-semibold text-gray-800 border-b">Factor</th>
                          <th className="p-3 md:p-4 font-semibold text-gray-800 border-b">What to Look For</th>
                        </tr>
                      </thead>
                      <tbody>
                        {rows.map((row, i) => (
                          <tr key={i} className=" ">
                            <td className="p-3 md:p-4 font-medium text-gray-700 border-b">{row.factor}</td>
                            <td className="p-3 md:p-4 text-gray-700 border-b">{row.look}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>

                {/* Conclusion */}
                <div className=" border   rounded-2xl p-6 shadow-inner">
                  <h3 className="text-2xl font-semibold text-gray-800 mb-3">Final Conclusion</h3>
                  <ul className="list-disc list-inside text-gray-700 space-y-2">
                    <li>Prioritize safety, size fit, and certifications above all.</li>
                    <li>Look for durable, non-toxic materials and convertible designs.</li>
                    <li>Investing in a quality crib ensures peace of mind and baby comfort.</li>
                    <li>Extra features like storage or mobility improve usability for parents.</li>
                    <li>A well-chosen crib is the foundation of safe and happy sleep for your child. 💤</li>
                  </ul>
                </div>

                {/* FAQ Accordion */}
                <section className="space-y-3">
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-800 border-l-4 border-yellow-400 pl-3">FAQs</h2>
                  <div className="space-y-3">
                    {faqs.map((faq, i) => (
                      <div key={i} onClick={() => toggleFAQ(i)} className="border border-gray-200 rounded-lg p-4 cursor-pointer hover:bg-yellow-50 transition">
                        <h3 className="font-semibold text-gray-800 flex justify-between items-center">
                          {faq.q} <span className="text-yellow-600 text-xl">{openFAQ === i ? "−" : "+"}</span>
                        </h3>
                        {openFAQ === i && <p className="mt-2 text-gray-700">{faq.a}</p>}
                      </div>
                    ))}
                  </div>
                </section>

                {/* Amazon Button */}
                <div className="w-[200px] mx-auto">
                  <a href="https://www.amazon.com/dp/B0B5Z89FZW?tag=bestbabygears-20" >
                    <div className="w-full flex items-center justify-center bg-yellow-500 text-white py-3 px-4 rounded-lg text-lg font-semibold hover:bg-yellow-600 shadow-md transition">
                      Visit Amazon
                    </div>
                    <div className="w-full flex items-center justify-center border border-yellow-500 rounded-b-md py-2 bg-white mt-1">
                      <Image
                        src="/images/amazon.png"
                        alt="Amazon"
                        width={140}
                        height={40}
                        className="object-contain"
                      />
                    </div>
                  </a>
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
