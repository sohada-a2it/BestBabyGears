"use client";
import Image from "next/image";
import { useState } from "react";
import BlogNav from "./BlogNav";

export default function BassinetPage() {
  const [openFAQ, setOpenFAQ] = useState(null);
  const toggleFAQ = (index) => setOpenFAQ(openFAQ === index ? null : index);

  const faqs = [
    {
      q: "How long should a baby use a bassinet?",
      a: "Most bassinets are designed for use until your baby starts rolling or pushing up, or exceeds weight limits — usually around 4–6 months.",
    },
    {
      q: "Is it safe to use a second-hand bassinet?",
      a: "Buying new is safer. Used bassinets may lack current safety certifications or have hidden damage.",
    },
    {
      q: "What safety features should I prioritize?",
      a: "Look for ASTM/CPSC certification, breathable mesh sides, firm snug-fitting mattress, and a stable base.",
    },
    {
      q: "Can a bassinet have rocking or automatic motion?",
      a: "Yes. Smart bassinets can include motion, vibration or sound — ensure incline is under 10° and safety tested.",
    },
    {
      q: "What size and portability features matter?",
      a: "Choose a size that fits your room, locks on wheels, easy movement between rooms, and height matching bedside use.",
    },
  ];

  const rows = [
    { factor: "Safety & Certifications", look: "ASTM F2194 / CPSC compliant, no >10° incline, stable frame, snug firm mattress." },
    { factor: "Mattress & Fit", look: "Firm, flat, gap-free fit; avoid loose padding or soft bedding for safety." },
    { factor: "Breathability & Visibility", look: "Mesh sides for airflow and monitoring; prevents overheating." },
    { factor: "Construction & Stability", look: "Stable base, locking wheels, no sharp edges, no tipping hazard." },
    { factor: "Portability & Size", look: "Lightweight, easy to move, suitable footprint for bedside alignment." },
    { factor: "Comfort & Convenience", look: "Height adjustment, washable fabrics, optional motion/vibration." },
    { factor: "Longevity & Value", look: "Check weight/age ratings; premium build adds confidence." },
    { factor: "Budget & Features", look: "Middle-range often best value; smart features cost more but not always necessary." },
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
          <div className="w-full max-w-5xl mx-auto bg-gradient-to-b from-purple-50 to-white ">
            <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-purple-100">

              {/* Header Image */}
              <div className="relative w-full h-80 md:h-[450px]">
                <Image
                  src="/images/babybassinet.jpg"
                  alt="Best Baby Bassinet"
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
                />
                <div className="absolute inset-0 bg-black/25 flex items-end p-6">
                  <h1 className="text-3xl md:text-5xl font-bold text-white drop-shadow-lg">
                    Best Baby Bassinet Review 
                  </h1>
                </div>
              </div>

              {/* Content */}
              <div className="p-4 sm:p-6 md:p-8 lg:p-10 space-y-10"> 

                {/* Introduction */}
                <section className="space-y-3">
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-800 border-l-4 border-purple-400 pl-3">
                    Introduction
                  </h2>
                  <p className="text-gray-700 leading-relaxed">
                    A well-designed bassinet provides safe, breathable, and convenient sleep 
                    for your newborn during the earliest months. In , bassinets offer 
                    better airflow, stability, and comfort features to support both baby 
                    and parents through the night.
                  </p>
                </section>

                {/* Buying Guide Highlights */}
                <section className="space-y-3">
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-800 border-l-4 border-purple-400 pl-3">
                    What Makes a Great Bassinet?
                  </h2>
                  <ul className="list-disc list-inside text-gray-700 space-y-2 leading-relaxed">
                    <li><strong>Safety first:</strong> Certified, stable, no incline, firm mattress.</li>
                    <li><strong>Breathable design:</strong> Mesh sides improve airflow and visibility.</li>
                    <li><strong>Comfort:</strong> Washable fabrics, easy height alignment.</li>
                    <li><strong>Space-friendly:</strong> Ideal bedside fit or compact footprint.</li>
                    <li><strong>Portable or stationary:</strong> Choose based on your routine.</li>
                  </ul>
                </section>

                {/* Summary Cards */}
                <div className="grid md:grid-cols-2 gap-6 md:gap-8">
                  <div className="bg-purple-50 rounded-2xl p-4 md:p-6 border border-purple-100">
                    <h3 className="text-xl font-semibold mb-3 text-purple-700">👶 Quick Summary</h3>
                    <ul className="list-disc list-inside text-gray-700 space-y-1">
                      <li>Certified safe (ASTM/CPSC)</li>
                      <li>Breathable mesh for airflow</li>
                      <li>Firm, snug mattress fit</li> 
                    </ul>
                  </div>

                  <div className="bg-purple-100 rounded-2xl p-4 md:p-6 text-center">
                    <h3 className="text-lg font-semibold text-gray-800">Editor's Rating</h3>
                    <div className="text-4xl font-extrabold text-purple-600 my-2">4.8 / 5 ⭐</div>
                    <p className="text-gray-600 text-sm">
                      Safety, airflow, and practical features make top picks stand out.
                    </p>
                  </div>
                </div>

                {/* Table */}
                <section className="my-6 md:my-8">
                  <div className="w-full bg-white rounded-3xl shadow-lg overflow-hidden border border-purple-100">
                    <div className="p-4 sm:p-6 md:p-8 lg:p-10">
                      <h2 className="text-2xl md:text-3xl font-bold text-gray-800 border-l-4 border-purple-400 pl-3 mb-6">
                        Bassinet — Factors & What to Look For
                      </h2>
                      <div className="overflow-x-auto -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8">
                        <table className="w-full min-w-full border border-gray-200 text-left">
                          <thead className="bg-purple-100">
                            <tr>
                              <th className="p-3 md:p-4 font-semibold text-gray-800 border-b text-nowrap">Factor</th>
                              <th className="p-3 md:p-4 font-semibold text-gray-800 border-b">What to Look For</th>
                            </tr>
                          </thead>
                          <tbody>
                            {rows.map((row, i) => (
                              <tr key={i} className="odd:bg-white even:bg-purple-50 hover:bg-purple-100 transition">
                                <td className="p-3 md:p-4 font-medium text-gray-700 border-b min-w-[150px]">{row.factor}</td>
                                <td className="p-3 md:p-4 text-gray-700 border-b">{row.look}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                </section>

                {/* Conclusion */}
                <div className="bg-purple-50 border border-purple-100 rounded-2xl p-4 md:p-6 shadow-inner">
                  <h3 className="text-2xl font-semibold text-gray-800 mb-3">Final Conclusion</h3>
                  <ul className="list-disc list-inside text-gray-700 leading-relaxed space-y-2">
                    <li>Choose safety-certified, breathable, and stable designs.</li>
                    <li>Firm, snug mattress is essential for safe newborn sleep.</li>
                    <li>Pick a model that fits your room and nighttime routine.</li>
                    <li>Even short-term use benefits from good build quality.</li>
                    <li>A well-selected bassinet brings peace of mind during early months.</li>
                  </ul>
                </div>

                {/* FAQ */}
                <section className="space-y-3">
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-800 border-l-4 border-purple-400 pl-3">FAQs</h2>
                  <div className="space-y-3">
                    {faqs.map((faq, index) => (
                      <div key={index} onClick={() => toggleFAQ(index)} className="border border-gray-200 rounded-lg p-4 cursor-pointer hover:bg-purple-50 transition">
                        <h3 className="font-semibold text-gray-800 flex justify-between items-center">
                          {faq.q} <span className="text-purple-600 text-xl">{openFAQ === index ? "−" : "+"}</span>
                        </h3>
                        {openFAQ === index && <p className="mt-2 text-gray-700">{faq.a}</p>}
                      </div>
                    ))}
                  </div>
                </section>

                {/* Amazon Button */}
                <div className="w-full max-w-[200px] mx-auto mt-8">
                  <a href="https://www.amazon.com/dp/B082XLTDJN?tag=bestbabygears-20" rel="noopener noreferrer" className="block no-underline">
                    <div className="w-full flex items-center justify-center bg-yellow-500 text-white py-3 px-4 rounded-lg text-lg font-semibold hover:bg-yellow-600 shadow-md transition">
                      Visit Amazon
                    </div>
                    <div className="w-full flex items-center justify-center border border-yellow-500 rounded-b-md py-2 bg-white">
                      <div className="relative w-[140px] h-[40px]">
                        <Image src="/images/amazon.png" alt="Amazon" fill className="object-contain" />
                      </div>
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
