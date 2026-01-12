// app/stroller/page.jsx
"use client";
import Image from "next/image";
import { useEffect, useState } from "react"; 
import BlogNav from "./BlogNav";

export default function StrollerPage() {
  const [openFAQ, setOpenFAQ] = useState(null);
  const toggleFAQ = (index) => setOpenFAQ(openFAQ === index ? null : index); 
  const [loading, setLoading] = useState(true);

  useEffect(() => setLoading(false), []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4  border-solid"></div>
      </div>
    );
  }

  const faqs = [
    { q: "When should I start using a stroller?", a: "Most newborn strollers are suitable from birth, while standard strollers are generally for babies 6 months and older." },
    { q: "What safety features are essential in a stroller?", a: "Look for a 5-point harness, reliable brakes, sturdy frame, and JPMA/CPSC certifications." },
    { q: "Can strollers be used for twins?", a: "Yes, with double strollers or tandem strollers that are certified for multiple children." },
    { q: "How easy is it to fold and store a stroller?", a: "Many modern strollers are foldable, lightweight, and come with compact storage features." },
    { q: "How long will a stroller last?", a: "High-quality strollers can last several years, especially convertible or travel system strollers." },
  ];

  const rows = [
    { factor: "Safety & Harness", look: "5-point harness, reliable brakes, sturdy frame." },
    { factor: "Seat Comfort", look: "Padded seat, recline options, adjustable footrest." },
    { factor: "Maneuverability", look: "Smooth wheels, easy steering, suspension system." },
    { factor: "Weight & Portability", look: "Lightweight, foldable, easy to carry/store." },
    { factor: "Materials & Cleaning", look: "Non-toxic, easy-to-clean fabrics, removable seat cover." },
    { factor: "Adjustable Features", look: "Height-adjustable handle, recline positions, canopy." },
    { factor: "Storage & Accessories", look: "Under-seat basket, cup holders, rain cover." }, 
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
                  src="/images/strollerhome5.1.jpg"
                  alt="Best Stroller"
                  fill
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-black/25 flex items-end p-6">
                  <h1 className="text-3xl md:text-5xl font-bold text-white drop-shadow-lg">
                    Best Stroller Review 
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
                    Choosing the right stroller ensures safe, comfortable, and convenient outings with your baby. In , strollers come with enhanced safety features, smooth maneuverability, and practical accessories.
                  </p>
                </section>

                {/* Buying Guide Highlights */}
                <section className="space-y-3">
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-800 border-l-4   pl-3">
                    What Makes a Great Stroller? (Buying Guide Highlights)
                  </h2>
                  <ul className="list-disc list-inside text-gray-700 space-y-2 leading-relaxed">
                    <li><strong>Safety:</strong> 5-point harness, strong frame, secure brakes.</li>
                    <li><strong>Comfort:</strong> Adjustable seat, padded cushions.</li>
                    <li><strong>Maneuverability:</strong> Smooth wheels, easy steering.</li>
                    <li><strong>Portability:</strong> Foldable and lightweight design.</li>
                    <li><strong>Cleaning:</strong> Removable and washable seat cover.</li>
                    <li><strong>Accessories:</strong> Basket, canopy, cup holders.</li>
                  </ul>
                </section>

                {/* Quick Summary & Editor Rating */}
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="  rounded-2xl p-6 border  ">
                    <h3 className="text-xl font-semibold mb-3  ">🚼 Quick Summary</h3>
                    <ul className="list-disc list-inside text-gray-700 space-y-1">
                      <li>Safe and stable for babies</li>
                      <li>Adjustable and comfortable seating</li>
                      <li>Foldable and easy to transport</li> 
                    </ul>
                  </div>
                  <div className="  rounded-2xl p-6 flex flex-col justify-center text-center">
                    <h3 className="text-lg font-semibold text-gray-800">Editor’s Rating</h3>
                    <div className="text-4xl font-extrabold  my-2">4.7 / 5 ⭐</div>
                    <p className="text-gray-600 text-sm">Safety, comfort, and maneuverability make it a top choice for .</p>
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
                <div className="  border   rounded-2xl p-6 shadow-inner">
                  <h3 className="text-2xl font-semibold text-gray-800 mb-3">Final Conclusion</h3>
                  <ul className="list-disc list-inside text-gray-700 space-y-2">
                    <li>Prioritize safety features and harness above all.</li>
                    <li>Look for comfortable and adjustable seating for your child.</li>
                    <li>Invest in a stroller that is durable, foldable, and easy to transport.</li>
                    <li>Extra accessories like basket, canopy, and cup holders improve usability.</li>
                    <li>A well-chosen stroller ensures happy and safe outings.</li>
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
                  <a href="https://www.amazon.com/dp/B081262V9H?tag=bestbabygears-20"  >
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
