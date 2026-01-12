// app/best-crib-mattress/page.jsx
"use client";
import Image from "next/image";
import { useEffect, useState } from "react"; 
import BlogNav from "./BlogNav";

export default function CribMattressesPage() {
  const [openFAQ, setOpenFAQ] = useState(null);
  const toggleFAQ = (index) => setOpenFAQ(openFAQ === index ? null : index); 

  const faqs = [
    { q: "When should I replace a crib mattress?", a: "Replace every 5–7 years or sooner if worn/sagging/damaged." },
    { q: "What firmness should a crib mattress be for newborns?", a: "Firm and flat — baby should not sink. Soft mattresses are unsafe." },
    { q: "Are organic crib mattresses safer?", a: "‘Organic’ only describes materials, not safety. Check certifications." },
    { q: "Can I use a crib mattress in a playard or travel crib?", a: "Only if approved for that product and fits snugly; many playards require own mattress." },
    { q: "What size mattress fits a standard crib?", a: "US standard 52\" × 28\" approx; check fit for <1 inch gaps." },
  ];

  const rows = [
    { factor: "Size & Fit", look: "Snug fit with <1\" gaps; check crib dimensions." },
    { factor: "Firmness & Support", look: "Firm, flat surface; supports safe sleep posture." },
    { factor: "Safety Certifications", look: "CertiPUR-US®, Greenguard Gold, JPMA; compliant with CPSC." },
    { factor: "Breathability & Materials", look: "Ventilated core, mesh sides, waterproof/removable cover." },
    { factor: "Durability & Lifespan", look: "High-density core maintains shape; covers survive washing." },
    { factor: "Ease of Cleaning", look: "Removable/washable cover; wipeable surface preferred." },
    { factor: "Comfort for Caregivers", look: "Lightweight, handles/grips for easy lifting." }, 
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
          <div className="  to-white min-h-screen  ">
            <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden ">

              {/* Header Image */}
              <div className="relative w-full h-80 md:h-[450px]">
                <Image
                  src="/images/crib-mattreess.jpg"
                  alt="Best Crib Mattress "
                  fill
                  className="object-cover object-bottom"
                  priority
                />
                <div className="absolute inset-0 bg-black/25 flex items-end p-6">
                  <h1 className="text-3xl md:text-5xl font-bold text-white drop-shadow-lg">
                    Best Crib Mattress Review 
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
                    Choosing the right crib mattress ensures safe sleep, proper posture, and comfort.  models offer firm support, breathability, and certified safe materials.
                  </p>
                </section>

                {/* Buying Guide Highlights */}
                <section className="space-y-3">
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-800 border-l-4  pl-3">
                    What Makes a Great Crib Mattress? (Buying Guide Highlights)
                  </h2>
                  <ul className="list-disc list-inside text-gray-700 space-y-2 leading-relaxed">
                    <li><strong>Proper Size Fit:</strong> Snug fit with minimal gaps.</li>
                    <li><strong>Firmness:</strong> Flat, firm surface.</li>
                    <li><strong>Safe Materials:</strong> Non-toxic, certified cores.</li>
                    <li><strong>Breathable:</strong> Good airflow.</li>
                    <li><strong>Easy to Clean:</strong> Washable/wipeable cover.</li>
                    <li><strong>Durable:</strong> Maintains shape for years.</li>
                  </ul>
                </section>

                {/* Quick Summary & Rating */}
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="  rounded-2xl p-6 border  ">
                    <h3 className="text-xl font-semibold mb-3  ">🛏 Quick Summary</h3>
                    <ul className="list-disc list-inside text-gray-700 space-y-1">
                      <li>Firm and supportive for newborns and toddlers</li>
                      <li>Breathable and ventilated</li>
                      <li>Waterproof, removable cover</li> 
                    </ul>
                  </div>
                  <div className=" rounded-2xl p-6 flex flex-col justify-center text-center">
                    <h3 className="text-lg font-semibold text-gray-800">Editor’s Rating</h3>
                    <div className="text-4xl font-extrabold   my-2">4.8 / 5 ⭐</div>
                    <p className="text-gray-600 text-sm">Firmness, safety, and breathability make it a top choice for parents in .</p>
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
                          <tr key={i} className="odd:bg-white ">
                            <td className="p-3 md:p-4 font-medium text-gray-700 border-b">{row.factor}</td>
                            <td className="p-3 md:p-4 text-gray-700 border-b">{row.look}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>

                {/* Conclusion */}
                <div className="  border   rounded-2xl p-6 shadow-inner">
                  <h3 className="text-2xl font-semibold text-gray-800 mb-3">Final Conclusion</h3>
                  <ul className="list-disc list-inside text-gray-700 space-y-2">
                    <li>Prioritize firmness, size fit, and certifications.</li>
                    <li>Breathable, washable, and durable materials matter.</li>
                    <li>High-quality mattress ensures safe sleep and peace of mind.</li>
                    <li>Comfort for baby & ease for parents is key.</li>
                    <li>A well-chosen crib mattress supports health & sleep quality. 💤</li>
                  </ul>
                </div>

                {/* FAQ */}
                <section className="space-y-3">
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-800 border-l-4   pl-3">FAQs</h2>
                  <div className="space-y-3">
                    {faqs.map((faq, i) => (
                      <div key={i} onClick={() => toggleFAQ(i)} className="border border-gray-200 rounded-lg p-4 cursor-pointer  transition">
                        <h3 className="font-semibold text-gray-800 flex justify-between items-center">
                          {faq.q} <span className="  text-xl">{openFAQ === i ? "−" : "+"}</span>
                        </h3>
                        {openFAQ === i && <p className="mt-2 text-gray-700">{faq.a}</p>}
                      </div>
                    ))}
                  </div>
                </section>

                {/* Amazon Button */}
                <div className="w-[200px] mx-auto">
                  <a href="https://www.amazon.com/dp/B00Q7FTN14?tag=bestbabygears-20" >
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
