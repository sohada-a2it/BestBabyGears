"use client";
import Image from "next/image";
import { useEffect, useState } from "react"; 
import BlogNav from "./BlogNav";

export default function BabySwingPage() {
  const [openFAQ, setOpenFAQ] = useState(null);
  const toggleFAQ = (index) => setOpenFAQ(openFAQ === index ? null : index); 

  const faqs = [
    {
      q: "What age or weight is safe to use a baby swing?",
      a: "Most baby swings are designed for newborns up to about 6–9 months or until the baby can sit up unassisted. Always check the manufacturer’s maximum weight and age recommendation.",
    },
    {
      q: "Can baby swings help my baby nap better?",
      a: "Gentle rocking or swinging motions can soothe babies and encourage napping, but they should always be used under supervision and not as a full substitute for crib sleep.",
    },
    {
      q: "Is battery-powered swing okay or should I choose plug-in?",
      a: "Both types have merits: battery/USB gives portability; plug-in ensures continuous operation. Choose based on your home setup and monitoring needs.",
    },
    {
      q: "Are automated swings safe to leave unattended?",
      a: "No — always stay nearby while the baby is in a swing, even if it has automatic features. Ensure proper harness and meets safety standards.",
    },
    {
      q: "How often should I clean the swing seat cover?",
      a: "Remove and wash the seat cover every 1-2 weeks or sooner if there are spills. Choose models with machine-washable fabric for convenience.",
    },
  ];

  const rows = [
    { factor: "Motion & Swing Pattern", look: "Multiple swing motions (side-to-side, front-to-back) and speed settings to match your baby’s preference." },
    { factor: "Safety & Harness", look: "Ensure a 5-point harness, sturdy base, and ASTM or EN safety standard compliance." },
    { factor: "Comfort & Fit", look: "Padded seat, head support, recline options, machine-washable fabrics." },
    { factor: "Power Options", look: "Battery/USB for portability; plug-in for continuous use." },
    { factor: "Weight & Portability", look: "Lightweight for room-to-room movement; foldable for storage." },
    { factor: "Entertainment Features", look: "Built-in music, nature sounds, mobiles or toys for stimulation." },
    { factor: "Ease of Cleaning", look: "Removable covers, spill-resistant materials, easy wipe-down." },
    { factor: "Durability & Build Quality", look: "Strong frame, solid joints, clean finish for long-term use." },
    { factor: "Price & Value", look: "$100–$250 for premium models; consider features vs cost." },
    { factor: "Brand Reputation & Reviews", look: "Trusted brands with safety records and good user reviews." },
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
          <div className="w-full max-w-5xl mx-auto bg-gradient-to-b from-green-50 to-white ">
            <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-green-100">

              {/* Header Image */}
              <div className="relative w-full h-80 md:h-[450px]">
                <Image
                  src="/images/swing.jpg"
                  alt="Best Baby Swing "
                  fill
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-black/25 flex items-end p-6">
                  <h1 className="text-3xl md:text-5xl font-bold text-white drop-shadow-lg">
                    Best Baby Swing Review 
                  </h1>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 md:p-10 space-y-10"> 

                {/* Introduction */}
                <section className="space-y-3">
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-800 border-l-4 border-green-400 pl-3">
                    Introduction
                  </h2>
                  <p className="text-gray-700 leading-relaxed">
                    Baby swings offer gentle motion to soothe babies, encourage naps, or entertain safely. In , the best swings combine smart features with strong safety standards, ensuring comfort and peace of mind.
                  </p>
                </section>

                {/* Buying Guide */}
                <section className="space-y-3">
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-800 border-l-4 border-green-400 pl-3">
                    What Makes a Great Baby Swing?
                  </h2>
                  <ul className="list-disc list-inside text-gray-700 space-y-2">
                    <li><strong>Motion Variety:</strong> Multiple swing patterns and speeds.</li>
                    <li><strong>Secure Harness & Base:</strong> Stable frame and 5-point harness.</li>
                    <li><strong>Comfortable Seat:</strong> Padding, head support, washable fabrics.</li>
                    <li><strong>Flexible Power Options:</strong> Plug-in or battery/USB.</li>
                    <li><strong>Smart Features:</strong> Music, mobiles, timer settings.</li>
                    <li><strong>Easy Cleaning:</strong> Removable covers, wipeable frame.</li>
                  </ul>
                </section>

                {/* Factors Table */}
                <section className="my-6 md:my-8">
                  <div className="overflow-x-auto">
                    <table className="w-full border border-gray-200 rounded-lg text-left">
                      <thead className="bg-green-100">
                        <tr>
                          <th className="p-3 md:p-4 text-gray-800 font-semibold border-b">Factor</th>
                          <th className="p-3 md:p-4 text-gray-800 font-semibold border-b">What to Look For</th>
                        </tr>
                      </thead>
                      <tbody>
                        {rows.map((row, i) => (
                          <tr key={i} className="odd:bg-white even:bg-green-50 hover:bg-green-100 transition">
                            <td className="p-3 md:p-4 font-medium text-gray-700 border-b w-1/3">{row.factor}</td>
                            <td className="p-3 md:p-4 text-gray-700 border-b">{row.look}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>

                {/* Conclusion */}
                <div className="bg-green-50 border border-green-100 rounded-2xl p-6 shadow-inner">
                  <h3 className="text-2xl font-semibold text-gray-800 mb-3">Final Conclusion</h3>
                  <ul className="list-disc list-inside text-gray-700 space-y-2">
                    <li>Choose swings with motion variety and strong safety features.</li>
                    <li>Top  models combine build quality, harness security, and easy cleaning.</li>
                    <li>Ensure specs match your home layout and your baby’s stage.</li>
                    <li>Plug-in or long-life battery options provide peace of mind.</li>
                    <li>A dependable swing = more restful baby + less stress for parents.</li>
                  </ul>
                </div>

                {/* FAQs */}
                <section className="space-y-3">
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-800 border-l-4 border-green-400 pl-3">FAQs</h2>
                  <div className="space-y-3">
                    {faqs.map((faq, i) => (
                      <div
                        key={i}
                        onClick={() => toggleFAQ(i)}
                        className="border border-gray-200 rounded-lg p-4 cursor-pointer hover:bg-green-50 transition"
                      >
                        <h3 className="font-semibold text-gray-800 flex justify-between items-center">
                          {faq.q}
                          <span className="text-green-600 text-xl">{openFAQ === i ? "−" : "+"}</span>
                        </h3>
                        {openFAQ === i && <p className="mt-2 text-gray-700">{faq.a}</p>}
                      </div>
                    ))}
                  </div>
                </section>

                {/* Amazon Button */}
                <div className="w-full max-w-[200px] mx-auto mt-8">
                  <a href="https://www.amazon.com/dp/B0759JYWK9?tag=bestbabygears-20"  className="block no-underline">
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
