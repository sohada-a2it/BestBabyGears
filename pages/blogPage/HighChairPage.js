// app/high-chair/page.jsx
"use client";
import Image from "next/image";
import { useEffect, useState } from "react"; 
import BlogNav from "./BlogNav";

export default function HighChairPage() {
  const [openFAQ, setOpenFAQ] = useState(null);
  const toggleFAQ = (index) => setOpenFAQ(openFAQ === index ? null : index);  

  const faqs = [
    { q: "When should I start using a high chair?", a: "Babies can start using a high chair around 4-6 months when they can sit up unsupported." },
    { q: "What safety features are essential in a high chair?", a: "Look for a 5-point harness, stable base, non-slip feet, and JPMA/CPSC certifications." },
    { q: "Can high chairs be used for twins?", a: "Yes, if you have separate chairs or a dual high chair that is JPMA certified." },
    { q: "How easy is it to clean a high chair?", a: "Removable trays and washable or wipeable seat covers make cleaning much easier." },
    { q: "How long will a high chair last?", a: "Quality high chairs can last several years, especially convertible models that adapt as your child grows." },
  ];

  const rows = [
    { factor: "Stability", look: "Wide base, non-slip feet, solid construction." },
    { factor: "Harness & Support", look: "5-point harness to secure baby safely." },
    { factor: "Seat Comfort & Angle", look: "Proper footrest and 90° seat angle for posture support." },
    { factor: "Material & Cleaning", look: "Non-toxic materials, removable/washable seat cover." },
    { factor: "Adjustable Features", look: "Height, tray, and recline adjustability." },
    { factor: "Fold & Storage", look: "Folds easily for compact storage if needed." },
    { factor: "Design & Aesthetics", look: "Visually appealing for parents and baby, complements nursery." }, 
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
            <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden border ">

              {/* Header Image */}
              <div className="relative w-full h-80 md:h-[450px]">
                <Image
                  src="/images/chair.jpg"
                  alt="Best High Chair"
                  fill
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-black/25 flex items-end p-6">
                  <h1 className="text-3xl md:text-5xl font-bold text-white drop-shadow-lg">
                    Best High Chair Review 
                  </h1>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 md:p-10 space-y-10"> 

                {/* Introduction */}
                <section className="space-y-3">
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-800 border-l-4   pl-3">
                    Introduction
                  </h2>
                  <p className="text-gray-700 leading-relaxed">
                    Choosing the right high chair is crucial for safe and comfortable feeding. In , high chairs offer improved stability, adjustable features, and easy-to-clean materials for stress-free mealtime.
                  </p>
                </section>

                {/* Buying Guide Highlights */}
                <section className="space-y-3">
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-800 border-l-4   pl-3">
                    What Makes a Great High Chair? (Buying Guide Highlights)
                  </h2>
                  <ul className="list-disc list-inside text-gray-700 space-y-2 leading-relaxed">
                    <li><strong>Stability:</strong> Solid base, non-slip feet for safety.</li>
                    <li><strong>Harness:</strong> 5-point harness for secure seating.</li>
                    <li><strong>Adjustability:</strong> Height, tray, and recline settings.</li>
                    <li><strong>Cleaning:</strong> Removable and washable seat cover.</li>
                    <li><strong>Durability:</strong> High-quality materials for long-term use.</li>
                    <li><strong>Design:</strong> Visually appealing and practical for parents.</li>
                  </ul>
                </section>

                {/* Quick Summary & Editor Rating */}
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="  rounded-2xl p-6 border  ">
                    <h3 className="text-xl font-semibold mb-3  ">Quick Summary</h3>
                    <ul className="list-disc list-inside text-gray-700 space-y-1">
                      <li>Stable and safe for babies</li>
                      <li>5-point harness for security</li>
                      <li>Easy to clean, washable cover</li> 
                    </ul>
                  </div>
                  <div className="  rounded-2xl p-6 flex flex-col justify-center text-center">
                    <h3 className="text-lg font-semibold text-gray-800">Editor’s Rating</h3>
                    <div className="text-4xl font-extrabold   my-2">4.6 / 5 ⭐</div>
                    <p className="text-gray-600 text-sm">Stability, safety, and adjustability make it a top choice for parents in .</p>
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
                <div className="  border  rounded-2xl p-6 shadow-inner">
                  <h3 className="text-2xl font-semibold text-gray-800 mb-3">Final Conclusion</h3>
                  <ul className="list-disc list-inside text-gray-700 space-y-2">
                    <li>Prioritize stability, harness, and safety certifications above all.</li>
                    <li>Look for adjustable and easy-to-clean high chairs for convenience.</li>
                    <li>Investing in a quality high chair ensures safer and more enjoyable mealtime.</li>
                    <li>Extra features like foldability or storage trays improve usability for parents.</li>
                    <li>A well-chosen high chair is foundational for your baby’s comfort and safety. 🍽️</li>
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
                  <a href="https://www.amazon.com/dp/B07CPVPFTD?tag=bestbabygears-20" >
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
