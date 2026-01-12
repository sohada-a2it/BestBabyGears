"use client"
import React, { useState } from 'react';
import { FaStar, FaChevronDown, FaChevronUp } from "react-icons/fa";

const faqData = [
  {
      "question": "What age and weight range is the Tushbaby Hip Seat Carrier suitable for?",
      "answer": "It supports babies from newborn (or small baby) up to 45 lbs, making it suitable from infancy to toddlerhood."
    },
    {
      "question": "Can I carry my baby in multiple positions with this carrier?",
      "answer": "Yes, the Tushbaby Hip Seat allows front, hip, and sometimes back carrying positions depending on the model."
    },
    {
      "question": "Is the carrier comfortable for parents to wear for long periods?",
      "answer": "The padded shoulder straps and ergonomic hip seat distribute weight evenly, reducing strain on the back and shoulders."
    },
    {
      "question": "How easy is it to clean the Tushbaby carrier?",
      "answer": "Most parts can be wiped clean; some versions have removable pads that are machine washable on a delicate cycle."
    },
    {
      "question": "Is the carrier safe for my baby’s hip development?",
      "answer": "Yes, the hip seat promotes the “M-position,” which is recommended for healthy hip development."
    }
];

function TushBabyReview() {
  const [openFAQ, setOpenFAQ] = useState(null);

  const toggleFAQ = (index) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  return (
    <div className="container mx-auto py-16 px-4 space-y-12">

      {/* Product Overview */}
   {/* Product Overview - Redesigned */}
  <a target='blank' href="https://www.amazon.com/dp/B07R4C4VFX?tag=bestbabygears-20">
    <div className="tushbayTop flex w-[70%] mx-auto justify-around gap-8 p-8 bg-white rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-500 items-center">
  
  {/* Image & Brand */}
  <div className="flex flex-col items-center text-center">
    <div className="relative">
      <img
        src="/images/tushbay1.jpg"
        alt="Tushbaby Hip Seat Baby Carrier"
        className="w-48 h-auto rounded-2xl shadow-lg"
      /> 
    </div>
    <h3 className="mt-4 text-2xl font-bold text-gray-800 tracking-wide">TUSHBABY</h3>
  </div>

  {/* Product Info */}
  <div className="tushbay-text flex-1 space-y-4 text-center lg:text-left">
    {/* Rating */}
    <div className="flex text-center items-center justify-center space-x-3">
      <p className="text-2xl font-bold text-yellow-500">9.6</p>
      <div className="flex space-x-1 text-yellow-400">
        <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
      </div> 
    </div>
    <h1 className="text-3xl text-center font-extrabold text-yellow-600">
      Tushbaby Hip Seat Baby Carrier
    </h1>


    {/* Features List */}
    <ul className="list-disc list-inside text-gray-700 font-medium text-left text-center">
      <li>Style: Belt strap</li>
      <li>For Babies: 8 - 45 lbs</li>
      <li>Positions: Front & Hip carry</li>
      <li>Hip Healthy: Yes</li>
      <li>Material: Polyester</li>
    </ul>
  </div>

  {/* Price & Amazon Link */}
  <div className="flex flex-col items-center lg:items-end space-y-2 mt-4 lg:mt-0">
    <p className=" text-center w-48 bg-gradient-to-r from-yellow-400 to-yellow-500 text-white py-3 px-6 rounded-2xl font-bold text-lg shadow-xl hover:scale-105 transform transition-all duration-300"
    >
      Check Price
    </p>
    <div className="w-48 flex items-center justify-center border border-yellow-500 bg-white rounded-2xl py-2 shadow-inner">
      <img
        src="/images/amazon.png"
        alt="Amazon"
        className="w-24 h-10 object-contain"
      />
    </div>
  </div>
</div>
  </a>


      {/* Review Section */}
      <div className="bg-white p-8 shadow-lg rounded-xl space-y-8 mt-6">
        <h1 className="text-3xl font-bold text-gray-900 text-center">Tushbaby Hip Seat Baby Carrier Review</h1>

        {/* Introduction */}
        <section className="space-y-2">
          <h2 className="text-2xl font-bold border-b pb-2 text-gray-800">Introduction</h2>
          <p className="text-gray-700">
        The Tushbaby Hip Seat Baby Carrier is designed for parents who want a comfortable, ergonomic way to carry their baby. It accommodates babies weighing 8–45 lbs, making it suitable from infancy through toddlerhood. With a built-in hip seat, padded straps, and durable polyester fabric, this carrier aims to balance ease-of-use, support, and safety. In this review, we will cover its features, design, usability, pros and cons, and whether it's worth buying — so you can decide if it's right for you and your baby.
          </p>
        </section>

        {/* Design and comfort  */}
        <h1 className="text-2xl font-bold mb-4 border-b pb-2 text-gray-800">Design & Comfort</h1>
        <ul className="list-disc list-inside text-gray-700 space-y-2">
          <li>
            <strong className='text-yellow-600'>Hip Seat:</strong> The rigid (or semi-rigid) seat allows the baby to sit comfortably, helping reduce strain on the parent’s spine and shoulders.
          </li>
          <li>
            <strong className='text-yellow-600'>Straps:</strong> Padded shoulder straps distribute weight evenly, making it comfortable even for heavier babies.
          </li>
          <li>
            <strong className='text-yellow-600'>Adjustability:</strong> The belt strap can be adjusted to fit different waist sizes. Parents can tighten or loosen it easily, even while wearing.
          </li>
          <li>
            <strong className='text-yellow-600'>Breathability:</strong> Polyester fabric is fairly breathable, though not as airy as mesh. It may feel a bit warm in hot weather, but it is more durable than lightweight wraps.
          </li>
          <li>
            <strong className='text-yellow-600'>Putting On / Taking Off:</strong> Reasonably easy once you get used to adjusting the belt. First-time users may need a couple of tries, but after that it becomes quick.
          </li>
        </ul>

        {/* Safety & Durability */}
        <h1 className="text-2xl font-bold mb-4">Safety & Durability</h1>
        <ul className="list-disc list-inside text-gray-700 space-y-2">
          <li>
            <strong className='text-yellow-600'>Safety Standards:</strong> The carrier uses strong buckles and reinforced stitching to ensure safety. The hip seat is stable and supports the baby's weight well.
          </li>
          <li>
            <strong className='text-yellow-600'>Hip-Healthy Design:</strong> The seat supports the “M-position” for the baby’s legs, which is better for hip development.
          </li>
          <li>
            <strong className='text-yellow-600'>Material Strength:</strong> Polyester is strong and resists rapid wear, making the carrier suitable for long-term use.
          </li>
          <li>
            <strong className='text-yellow-600'>Maintenance:</strong> Polyester is easier to clean — many versions of the Tushbaby carrier have removable pockets or padded parts that can be spot-washed or wiped clean.
          </li>
        </ul>

        {/* Usability */}
     <h1 className="text-2xl font-bold mb-4">Usability</h1>
    <ul className="list-disc list-inside text-gray-700 space-y-2">
      <li>
        <strong className='text-yellow-600'>Adjusting for Different Ages:</strong> Since the carrier supports up to 45 lbs, it works from newborns (or small babies) all the way to toddlers. You’ll likely use different carrying positions depending on the baby’s size.
      </li>
      <li>
        <strong className='text-yellow-600'>Day-to-Day Use:</strong> Great for errands, walking, or short hikes. The hip seat allows you to set the baby down more easily compared to a pure strap carrier.
      </li>
      <li>
        <strong className='text-yellow-600'>Storage:</strong> Many Tushbaby versions provide storage pockets on the belt or seat — useful for keys, phone, diapers, and more.
      </li>
      <li>
        <strong className='text-yellow-600'>Cleaning:</strong> Not typically machine washable (unless specified), but you can wipe down the seat and polyester parts. Some detachable components can go into a delicate wash.
      </li>
    </ul>

    {/* Customer Feedback */}
  <h1 className="text-2xl font-bold mb-4">Customer Feedback</h1>
  <ul className="list-disc list-inside text-gray-700 space-y-2">
    <li>
      <strong className='text-yellow-600'>Positive Feedback:</strong> Many parents praise the comfort of the hip seat, saying it significantly reduces back strain compared to traditional carriers. They also like how it supports toddler weight.
    </li>
    <li>
      <strong className='text-yellow-600'>Criticism:</strong> Some users mention that adjusting the carrier for the first time can be tricky. A few find the polyester fabric a little warm in summer.
    </li>
    <li>
      <strong className='text-yellow-600'>Overall Rating:</strong> On most retail platforms, the Tushbaby Hip Seat Carrier tends to have very good ratings, often around 4.5 out of 5, especially for durability and comfort.
    </li>
  </ul> 
     
        {/* Factors to Consider */}
    <h1 className="text-2xl font-bold mb-4">Factors to Consider</h1>
<ul className="list-disc list-inside text-gray-700 space-y-2">
  <li>
    <strong className='text-yellow-600'>Baby’s Age & Weight:</strong> Ensure the carrier can support your baby’s current weight and growth — Tushbaby supports up to 45 lbs.
  </li>
  <li>
    <strong className='text-yellow-600'>Carrying Positions:</strong> Decide if you need multiple carrying positions (front, hip, back) for different ages and activities.
  </li>
  <li>
    <strong className='text-yellow-600'>Comfort for Parent:</strong> Padded shoulder straps, hip seat design, and adjustable belt are key for reducing strain on back and shoulders.
  </li>
  <li>
    <strong className='text-yellow-600'>Fabric & Breathability:</strong> Polyester is durable, but may be warmer in summer; consider climate and your preference for breathability.
  </li>
  <li>
    <strong className='text-yellow-600'>Ease of Use:</strong> Check how simple it is to put on, adjust, and take off, especially for first-time users.
  </li>
  <li>
    <strong className='text-yellow-600'>Maintenance:</strong> Look for wipe-clean surfaces, removable pads, or machine-washable parts for easier cleaning.
  </li>
  <li>
    <strong className='text-yellow-600'>Storage Options:</strong> Pockets on the belt or seat can be handy for small items like phone, keys, or diaper essentials.
  </li>
  <li>
    <strong className='text-yellow-600'>Budget:</strong> Compare price against features, durability, and comfort to ensure it’s worth your investment.
  </li>
</ul>

        {/* Conclusion */}
        <h1 className="text-2xl font-bold mb-4">Conclusion</h1>
    <ul className="list-disc list-inside text-gray-700 space-y-2">
      <li>
        <strong className='text-yellow-600'>Overall Impression:</strong> The Tushbaby Hip Seat Carrier is a highly ergonomic and practical choice for parents, offering excellent support for both baby and caregiver.
      </li>
      <li>
        <strong className='text-yellow-600'>Pros:</strong> Comfortable hip seat, adjustable straps, durable polyester material, and good weight distribution reduce strain on the back and shoulders.
      </li>
      <li>
        <strong className='text-yellow-600'>Cons:</strong> May feel a bit warm in hot weather; initial adjustments can be tricky for first-time users.
      </li>
      <li>
        <strong className='text-yellow-600'>Final Verdict:</strong> Ideal for daily use, short walks, and errands, the Tushbaby Hip Seat Carrier is worth considering for parents looking for comfort, durability, and ease of use.
      </li>
    </ul>

        {/* FAQ Section */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold border-b pb-2 text-gray-800">Common Questions</h2>
          {faqData.map((item, index) => (
            <div key={index} className="border rounded-lg overflow-hidden">
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full text-left px-4 py-3 bg-gray-100 hover:bg-gray-200 flex justify-between items-center font-semibold text-gray-800"
              >
                {item.question}
                {openFAQ === index ? <FaChevronUp /> : <FaChevronDown />}
              </button>
              {openFAQ === index && (
                <div className="px-4 py-3 text-gray-700 bg-white">
                  {item.answer}
                </div>
              )}
            </div>
          ))}
            <div className="mt-4 px-4 py-3 bg-yellow-50 border-l-4 border-yellow-400 rounded-lg text-gray-800">
  The Tushbaby Hip Seat Baby Carrier is a versatile and ergonomic option for parents looking for comfort, safety, and ease of use. Its padded hip seat reduces strain on the back and shoulders, while adjustable straps make it suitable for a wide range of baby sizes, from newborns to toddlers up to 45 lbs. The durable polyester material ensures long-term use, and its hip-healthy design supports proper leg positioning. While the fabric may feel slightly warm in hot weather and initial adjustments can take a little practice, most parents find it highly practical for daily use, errands, and short walks. Overall, it is a reliable carrier with excellent parent and baby comfort, backed by strong customer ratings.
  </div>
        </section>
        {/* Image */}
        <div className="flex justify-center mt-4">
          <img
            src="/images/tushbaby2.jpg"
            alt="Tushbaby Features"
            className="w-[400px] h-[300px] rounded-xl shadow-md"
          />
        </div>
      </div>
    {/* Product Overview - Redesigned */}
     <h1 className="text-2xl font-bold mt-8 mb-4">Where to Buy</h1>
     <a target='blank' href="https://www.amazon.com/dp/B07R4C4VFX?tag=bestbabygears-20 block">
            <div className="tushbayTop flex w-[50%] items-center gap-4 p-6 bg-white shadow-lg rounded-xl transition-transform transform hover:-translate-y-1 duration-300 mx-auto">
        
        {/* Image & Brand */} 
      <div>
            <img
            src="/images/tushbay1.jpg"
            alt="Tushbaby Hip Seat Baby Carrier"
            className="rounded-xl shadow-md mb-2"
          />
          <h3 className="text-xl font-bold mt-2 text-gray-800 text-center">TUSHBABY</h3> 
      </div>

        {/* Product Info */}
         <div className="tushbay-text flex-1 space-y-3">
          <h1 className="text-2xl font-bold text-gray-900">Tushbaby Hip Seat Baby Carrier</h1>

          {/* Rating */}
          <p className="flex items-center text-yellow-500 font-semibold text-lg">
            9.6
            <span className="flex ml-2 space-x-1">
              <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
            </span>
          </p> 
        </div>

        {/* Price & Amazon Link */}
        <div className="w-full lg:w-[180px] flex flex-col items-center mt-4 lg:mt-0 space-y-1">
          <div
            href="https://www.amazon.com/dp/B07R4C4VFX?tag=bestbabygears-20"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center bg-gradient-to-r from-yellow-400 to-yellow-500 text-white py-3 px-4 rounded-t-xl text-lg font-semibold hover:scale-105 shadow-xl transition-transform duration-300"
          >
            Check Price
          </div>
          <div className="w-full flex items-center justify-center border border-yellow-500 rounded-b-xl py-3 bg-white rounded-lg">
            <img
              src="/images/amazon.png"
              alt="Amazon"
              className="w-full h-10 object-contain"
            />
          </div>
        </div>
     </div> 
     </a>
<div className=" mt-6 p-5 border border-gray-300 rounded-xl bg-gray-50 shadow-sm">
  <strong className="text-yellow-600 text-lg">Amazon</strong>

  <p className="mt-2 text-gray-700 leading-relaxed">
    The Tushbaby Hip Seat Baby Carrier is available on Amazon with fast shipping, multiple color options, and verified customer reviews. 
    It’s the most reliable place to purchase the authentic, safety-certified Tushbaby carrier.
  </p>

  <a 
    href="https://www.amazon.com/dp/B07R4C4VFX?tag=bestbabygears-20" 
    target="_blank" 
    className="inline-flex items-center gap-2 mt-4 bg-yellow-500 text-white font-semibold px-5 py-3 rounded-md hover:bg-yellow-600 transition mx-auto"
  >
    Buy on Amazon
    <img src="/images/amazon.png" className="w-20 h-6 object-contain" alt="Amazon" />
  </a>
</div>

    </div>
  )
}

export default TushBabyReview;
