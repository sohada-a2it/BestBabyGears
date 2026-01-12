// app/best-baby-car-seat/page.jsx
"use client";
import Image from "next/image";
import { useEffect, useState } from "react"; 
import BlogNav from "./BlogNav";

export default function CarSeatPage() {
  const [openFAQ, setOpenFAQ] = useState(null);
  const toggleFAQ = (index) => setOpenFAQ(openFAQ === index ? null : index); 

  const faqs = [
    { q: "When should I switch my baby from an infant car seat to a convertible one?", a: "Switch once your baby exceeds height/weight limit (usually 30–35 lbs or 30–32 inches). Check manufacturer guidelines." },
    { q: "Are all car seats safe if they meet US or EU standards?", a: "Yes, if they meet FMVSS 213 or ECE R44/04 / R129. Differences are mostly design and regional testing." },
    { q: "Is rear-facing safer than forward-facing?", a: "Absolutely. Rear-facing is safest for babies under 2 years — protects head, neck, spine." },
    { q: "Can I use a second-hand car seat?", a: "Not recommended unless you know its history, no recalls, and it hasn’t been in an accident." },
    { q: "Do expensive car seats mean safer protection?", a: "Not always. Price often reflects comfort/features, not necessarily safety. Certifications matter most." },
  ];

  const rows = [
    { factor: "Safety Standards", look: "FMVSS 213 (US) or ECE R129 (EU). Side-impact protection and anti-rebound bars." },
    { factor: "Installation Type", look: "LATCH system or seat belt — easy-to-read indicators help proper installation." },
    { factor: "Age & Weight Range", look: "Infant (0–12 mo), convertible (0–4 yrs), booster (4+ yrs). Choose one that grows with baby." },
    { factor: "Rear vs Forward Facing", look: "Rear-facing safest up to age 2. Convertible seats transition when height/weight allows." },
    { factor: "Comfort & Padding", look: "Memory foam, breathable covers, adjustable head support for longer rides." },
    { factor: "Ease of Cleaning", look: "Removable, machine-washable cover; avoid seats requiring tools to remove." },
    { factor: "Size & Fit", look: "Check vehicle fit — compact for small cars, wider for SUVs." },
    { factor: "Durability & Expiration", look: "Lifespan 6–10 yrs; materials degrade over time." },
    { factor: "Extra Features", look: "Recline, sun canopy, sensor alerts add convenience but not mandatory." }, 
  ];

  return (
    <div className="w-full overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-2">
        <div className="flex flex-col items-center gap-10">

          {/* Top Nav */}
          <div className="w-full gap-3 bg-gray-50 p-4 rounded-xl shadow-md">
            <BlogNav/>
          </div>

          {/* Main Section */}
          <div className="bg-gradient-to-b from-blue-50 to-white min-h-screen ">
            <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden border border-blue-100">

              {/* Header Image */}
              <div className="relative w-full h-80 md:h-[450px]">
                <Image
                  src="/images/babyseat.jpg"
                  alt="Best Baby Car Seat "
                  fill
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-black/25 flex items-end p-6">
                  <h1 className="text-3xl md:text-5xl font-bold text-white drop-shadow-lg">
                    Best Baby Car Seat Review 
                  </h1>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 md:p-10 space-y-10"> 

                {/* Introduction */}
                <section className="space-y-3">
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-800 border-l-4 border-blue-400 pl-3">Introduction</h2>
                  <p className="text-gray-700 leading-relaxed">
                    Baby car seats are essential for safety. Modern  models feature improved side-impact protection, adjustable headrests, and breathable fabrics. Choosing the right seat ensures safe and comfortable rides for your little one.
                  </p>
                </section>

                {/* Buying Guide */}
                <section className="space-y-3">
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-800 border-l-4 border-blue-400 pl-3">Buying Guide Highlights</h2>
                  <ul className="list-disc list-inside text-gray-700 space-y-2 leading-relaxed">
                    <li><strong>Certified Safety:</strong> Meets FMVSS 213 / i-Size standards.</li>
                    <li><strong>Easy Installation:</strong> LATCH or seat belt, clear indicators.</li>
                    <li><strong>Comfortable Design:</strong> Padded, recline, breathable covers.</li>
                    <li><strong>Convertible Flexibility:</strong> Infant to toddler stages.</li>
                    <li><strong>Lightweight & Durable:</strong> Move between cars easily.</li>
                  </ul>
                </section>

                {/* Table */}
                <section className="my-6">
                  <div className="overflow-x-auto">
                    <table className="w-full border border-gray-200 rounded-lg text-left">
                      <thead className="bg-blue-100">
                        <tr>
                          <th className="p-3 md:p-4 font-semibold text-gray-800 border-b">Factor</th>
                          <th className="p-3 md:p-4 font-semibold text-gray-800 border-b">What to Look For</th>
                        </tr>
                      </thead>
                      <tbody>
                        {rows.map((row, i) => (
                          <tr key={i} className="odd:bg-white even:bg-blue-50 hover:bg-blue-100 transition">
                            <td className="p-3 md:p-4 font-medium text-gray-700 border-b">{row.factor}</td>
                            <td className="p-3 md:p-4 text-gray-700 border-b">{row.look}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>

                {/* Conclusion */}
                <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6 shadow-inner">
                  <h3 className="text-2xl font-semibold text-gray-800 mb-3">Final Conclusion</h3>
                  <ul className="list-disc list-inside text-gray-700 space-y-2">
                    <li>Prioritize certified safety and side-impact protection.</li>
                    <li>Convertible seats give long-term use and value.</li>
                    <li>Comfortable design keeps baby relaxed on rides.</li>
                    <li>Check fit for your vehicle and ease of installation.</li>
                    <li>Investing in a reliable car seat ensures years of safe travel. 💙</li>
                  </ul>
                </div>

                {/* FAQ */}
                <section className="space-y-3">
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-800 border-l-4 border-blue-400 pl-3">FAQs</h2>
                  <div className="space-y-3">
                    {faqs.map((faq, i) => (
                      <div
                        key={i}
                        onClick={() => toggleFAQ(i)}
                        className="border border-gray-200 rounded-lg p-4 cursor-pointer hover:bg-blue-50 transition"
                      >
                        <h3 className="font-semibold text-gray-800 flex justify-between items-center">
                          {faq.q} <span className="text-blue-600 text-xl">{openFAQ === i ? "−" : "+"}</span>
                        </h3>
                        {openFAQ === i && <p className="mt-2 text-gray-700">{faq.a}</p>}
                      </div>
                    ))}
                  </div>
                </section>

                {/* Amazon Button */}
                <div className="w-[200px] mx-auto">
                  <a href="https://www.amazon.com/dp/B01N3MYVZM?tag=bestbabygears-20">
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
