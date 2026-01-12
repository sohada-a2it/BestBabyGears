"use client";
import Image from "next/image";
import { useState } from "react";
import BlogNav from "@/pages/blogPage/BlogNav";

export default function BabyMonitorPage() {
  const [openFAQ, setOpenFAQ] = useState(null);
  const toggleFAQ = (index) => setOpenFAQ(openFAQ === index ? null : index);

  const faqs = [
    {
      q: "When should I start using a baby monitor?",
      a: "Most parents start using a monitor from newborn stage to keep an eye on their baby while sleeping or playing.",
    },
    {
      q: "Do baby monitors work with smartphones?",
      a: "Many modern monitors connect via Wi-Fi and apps, letting you watch and hear your baby remotely.",
    },
    {
      q: "Are audio-only monitors safe?",
      a: "Yes, audio monitors are safe. Video monitors provide added convenience, but ensure secure connections to protect privacy.",
    },
    {
      q: "Can I use multiple monitors?",
      a: "Yes, some brands allow multiple cameras connected to a single receiver or app, ideal for monitoring multiple rooms.",
    },
    {
      q: "How do I clean and maintain a baby monitor?",
      a: "Use a dry cloth for the camera unit, avoid water. Check battery or charging regularly and follow manufacturer instructions.",
    },
  ];

  const rows = [
    { factor: "Safety & Range", look: "Long-range connection, secure transmission, reliable signal." },
    { factor: "Audio & Video Quality", look: "Clear audio, HD video, night vision capability." },
    { factor: "Connectivity", look: "Wi-Fi, smartphone app support, multi-camera options." },
    { factor: "Ease of Use", look: "Simple setup, easy app interface, portable design." },
    { factor: "Battery & Power", look: "Rechargeable or long-lasting batteries, backup power options." },
    { factor: "Alerts & Notifications", look: "Motion, sound, or temperature alerts for safety." },
    { factor: "Durability", look: "Sturdy construction, safe materials, long lifespan." },
    { factor: "Price & Value", look: "Balance features, reliability, and cost. Typical range $50–$200." },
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
          <div className="min-h-screen ">
            <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden">
              {/* Header Image */}
              <div className="relative w-full h-80 md:h-[450px]">
                <Image
                  src="/images/monitor.jpg"
                  alt="Best Baby Monitor"
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
                />
                <div className="absolute inset-0 bg-black/25 flex items-end p-6">
                  <h1 className="text-3xl md:text-5xl font-bold text-white drop-shadow-lg">
                    Best Baby Monitor Review 
                  </h1>
                </div>
              </div>

              {/* Content */}
              <div className="p-4 sm:p-6 md:p-8 lg:p-10 space-y-10"> 

                {/* Introduction */}
                <section className="space-y-3">
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-800 border-l-4 pl-3">
                    Introduction
                  </h2>
                  <p className="text-gray-700 leading-relaxed">
                    Baby monitors help parents keep their baby safe and monitored at all times. In , monitors provide high-quality video, audio, night vision, and mobile app integration.
                  </p>
                </section>

                {/* Buying Guide Highlights */}
                <section className="space-y-3">
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-800 border-l-4 pl-3">
                    What Makes a Great Baby Monitor? (Buying Guide Highlights)
                  </h2>
                  <ul className="list-disc list-inside text-gray-700 space-y-2 leading-relaxed">
                    <li><strong>Safety:</strong> Secure and reliable connection, long range.</li>
                    <li><strong>Audio/Video Quality:</strong> Clear video, night vision, and crisp audio.</li>
                    <li><strong>Connectivity:</strong> Smartphone apps and multi-camera support.</li>
                    <li><strong>Battery Life:</strong> Long-lasting or rechargeable batteries.</li>
                    <li><strong>Alerts:</strong> Motion, sound, or temperature alerts for safety.</li>
                  </ul>
                </section>

                {/* Quick Summary & Editor Rating */}
                <div className="grid md:grid-cols-2 gap-6 md:gap-8">
                  <div className="rounded-2xl p-4 md:p-6">
                    <h3 className="text-xl font-semibold mb-3">Quick Summary</h3>
                    <ul className="list-disc list-inside text-gray-700 space-y-1">
                      <li>High-quality audio and HD video</li>
                      <li>Night vision and app connectivity</li>
                      <li>Secure, durable, and easy to use</li>
                    </ul>
                  </div>
                  <div className="rounded-2xl p-4 md:p-6 flex flex-col justify-center text-center">
                    <h3 className="text-lg font-semibold text-gray-800">Editor’s Rating</h3>
                    <div className="text-4xl font-extrabold my-2">4.6 / 5 ⭐</div>
                    <p className="text-gray-600 text-sm">Reliable, feature-rich, and easy-to-use monitors for parents in .</p>
                  </div>
                </div>

                {/* Factors Table */}
                <section className="my-6 md:my-8">
                  <div className="w-full bg-white rounded-3xl shadow-lg overflow-hidden">
                    <div className="p-4 sm:p-6 md:p-8 lg:p-10">
                      <h2 className="text-2xl md:text-3xl font-bold text-gray-800 border-l-4 pl-3 mb-4 md:mb-6">
                        Baby Monitor — Factors & What to Look For 
                      </h2>
                      <div className="overflow-x-auto -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8">
                        <table className="w-full min-w-full border border-gray-200 rounded-lg text-left">
                          <thead>
                            <tr>
                              <th className="p-3 md:p-4 text-gray-800 font-semibold border-b text-nowrap">Factor</th>
                              <th className="p-3 md:p-4 text-gray-800 font-semibold border-b">What to Look For</th>
                            </tr>
                          </thead>
                          <tbody>
                            {rows.map((row, index) => (
                              <tr key={index} className="transition">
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
                <div className="mt-6 md:mt-10 rounded-2xl p-4 md:p-6 shadow-inner">
                  <h3 className="text-2xl font-semibold text-gray-800 mb-3">Final Conclusion</h3>
                  <ul className="list-disc list-inside text-gray-700 leading-relaxed space-y-2">
                    <li>Prioritize secure connection and clear monitoring.</li>
                    <li>Choose a monitor with night vision and reliable battery life.</li>
                    <li>Smartphone integration adds convenience and remote monitoring.</li>
                    <li>Multiple cameras enhance coverage for larger spaces.</li>
                    <li>Invest in quality to ensure baby’s safety and peace of mind.</li>
                  </ul>
                </div>

                {/* FAQ Accordion */}
                <section className="space-y-3">
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-800 border-l-4 pl-3">FAQs</h2>
                  <div className="space-y-3">
                    {faqs.map((faq, index) => (
                      <div key={index} onClick={() => toggleFAQ(index)} className="border border-gray-200 rounded-lg p-4 cursor-pointer">
                        <h3 className="font-semibold text-gray-800 flex justify-between items-center">
                          {faq.q} <span className="text-xl">{openFAQ === index ? "−" : "+"}</span>
                        </h3>
                        {openFAQ === index && <p className="mt-2 text-gray-700">{faq.a}</p>}
                      </div>
                    ))}
                  </div>
                </section>

                {/* Amazon Button */}
                <div className="w-full max-w-[200px] mx-auto mt-8">
                  <a 
                    href= "https://www.amazon.com/dp/B09GM8JZM9?tag=bestbabygears-20" 
                    rel="noopener noreferrer"
                    className="block no-underline"
                  >
                    <div className="w-full flex items-center justify-center bg-yellow-500 text-white py-3 px-4 rounded-lg text-lg font-semibold hover:bg-yellow-600 shadow-md transition-all duration-300">
                      Visit Amazon
                    </div>
                    <div className="w-full flex items-center justify-center border border-yellow-500 rounded-b-md py-2 bg-white">
                      <div className="relative w-[140px] h-[40px]">
                        <Image
                          src="/images/amazon.png"
                          alt="Amazon"
                          fill
                          className="object-contain"
                          sizes="140px"
                        />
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
