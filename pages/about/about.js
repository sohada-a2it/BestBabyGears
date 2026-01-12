"use client";
import { useEffect, useState } from "react";
import { 
  FaBaby, 
  FaHeart, 
  FaShieldAlt, 
  FaStar, 
  FaUsers, 
  FaHandHoldingHeart,
  FaChartLine,
  FaCheckCircle,
  FaGift,
  FaSeedling,
  FaLightbulb,
  FaTrophy,
  FaSmile,
  FaArrowRight,
  FaRocket,
  FaAward,
  FaGem
} from "react-icons/fa";

export default function About() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(false);
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen bg-gradient-to-b from-gray-50 to-white">
        <div className="text-center">
          <div className="relative">
            <div className="w-20 h-20 border-4 border-gray-100 rounded-full"></div>
            <div className="absolute top-0 left-0 w-20 h-20 border-4 border-[#2DAA9E] border-t-transparent rounded-full animate-spin"></div>
          </div>
          <p className="mt-4 text-gray-600 font-medium">Loading precious moments...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 via-white to-gray-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-12 md:py-20">
        {/* Subtle Pattern Background */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%232DAA9E' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            backgroundSize: '30px 30px'
          }}></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            {/* Animated Icon */}
            <div className="relative inline-block mb-8">
              <div className="w-24 h-24 bg-gradient-to-br from-[#2DAA9E] to-[#2DAA9E]/80 rounded-3xl flex items-center justify-center shadow-xl animate-float">
                <FaBaby className="w-12 h-12 text-white" />
              </div>
              <div className="absolute -top-2 -right-2 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg border border-gray-100">
                <FaStar className="w-5 h-5 text-[#2DAA9E]" />
              </div>
            </div>

            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4">
              About <span className="text-[#2DAA9E]">Best Baby Gear</span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
              Where <span className="font-semibold text-[#2DAA9E]">expert insights</span> meet{" "}
              <span className="font-semibold text-[#2DAA9E]">parent wisdom</span> for smarter baby product choices
            </p>

            {/* Stats Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
              {[
                { value: "50K+", label: "Parents Helped", icon: <FaUsers className="w-5 h-5" /> },
                { value: "2K+", label: "Products Tested", icon: <FaCheckCircle className="w-5 h-5" /> },
                { value: "10K+", label: "Expert Hours", icon: <FaChartLine className="w-5 h-5" /> },
                { value: "99.8%", label: "Satisfaction", icon: <FaSmile className="w-5 h-5" /> },
              ].map((stat, idx) => (
                <div key={idx} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300 hover:-translate-y-1 group">
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-10 h-10 bg-[#2DAA9E]/10 rounded-xl flex items-center justify-center group-hover:bg-[#2DAA9E]/20 transition-colors">
                      <div className="text-[#2DAA9E]">{stat.icon}</div>
                    </div>
                    <div className="text-3xl font-bold text-gray-900">{stat.value}</div>
                  </div>
                  <div className="text-sm text-gray-600 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        {/* Introduction Card */}
        <div className="mb-20">
          <div className="bg-white rounded-3xl shadow-lg p-8 md:p-12 border border-gray-100">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="md:w-1/3">
                <div className="relative h-64 md:h-80 rounded-2xl overflow-hidden shadow-xl">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#2DAA9E] to-[#2DAA9E]/80"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center p-6">
                      <FaLightbulb className="w-16 h-16 text-white mx-auto mb-4" />
                      <p className="text-white text-xl font-semibold">Smart Choices Made Simple</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="md:w-2/3">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                  Welcome to Your <span className="text-[#2DAA9E]">Parenting Journey</span>
                </h2>
                <p className="text-gray-700 text-lg leading-relaxed mb-6">
                  At <strong className="text-[#2DAA9E]">Best Baby Gear</strong>, we transform overwhelming choices into confident decisions. We blend data-driven analysis with real parent experiences to guide you to products that truly matter for your little one's safety and comfort.
                </p>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-[#2DAA9E] rounded-full"></div>
                  <div className="w-2 h-2 bg-[#2DAA9E] rounded-full"></div>
                  <div className="w-2 h-2 bg-[#2DAA9E] rounded-full"></div>
                  <span className="ml-2 font-semibold text-[#2DAA9E]">Trusted by Parents Nationwide</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Feature Sections Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
          {/* What We Do */}
          <div className="group">
            <div className="bg-white rounded-3xl p-8 h-full border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-500">
              <div className="w-16 h-16 bg-[#2DAA9E]/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-[#2DAA9E]/20 transition-colors">
                <FaShieldAlt className="w-8 h-8 text-[#2DAA9E]" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">What We Do</h3>
              <p className="text-gray-600 mb-6">
                We meticulously analyze baby products through expert testing and real-world usage. From strollers to sleepers, we uncover what works and what doesn't.
              </p>
              <ul className="space-y-3">
                {["Safety First Approach", "Real Parent Testing", "Long-term Value Analysis", "Feature Comparison"].map((item, idx) => (
                  <li key={idx} className="flex items-center text-gray-700">
                    <FaCheckCircle className="w-5 h-5 text-[#2DAA9E] mr-3" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* How We Do It */}
          <div className="group">
            <div className="bg-white rounded-3xl p-8 h-full border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-500">
              <div className="w-16 h-16 bg-[#2DAA9E]/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-[#2DAA9E]/20 transition-colors">
                <FaChartLine className="w-8 h-8 text-[#2DAA9E]" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">How We Do It</h3>
              <p className="text-gray-600 mb-6">
                Our process combines advanced analytics with hands-on testing. Thousands of data points meet real baby experiences.
              </p>
              <div className="space-y-4">
                {[
                  { step: "01", title: "Data Collection", desc: "Aggregate reviews & ratings" },
                  { step: "02", title: "Expert Testing", desc: "Lab & real-world trials" },
                  { step: "03", title: "Parent Feedback", desc: "Real family experiences" },
                  { step: "04", title: "Final Scoring", desc: "Comprehensive rating system" },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center">
                    <div className="w-10 h-10 bg-[#2DAA9E]/10 rounded-lg flex items-center justify-center mr-3 group-hover:bg-[#2DAA9E]/20 transition-colors">
                      <span className="font-bold text-[#2DAA9E]">{item.step}</span>
                    </div>
                    <div>
                      <div className="font-semibold text-gray-800">{item.title}</div>
                      <div className="text-sm text-gray-500">{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Why It Matters */}
          <div className="group">
            <div className="bg-white rounded-3xl p-8 h-full border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-500">
              <div className="w-16 h-16 bg-[#2DAA9E]/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-[#2DAA9E]/20 transition-colors">
                <FaHeart className="w-8 h-8 text-[#2DAA9E]" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Why It Matters</h3>
              <p className="text-gray-600 mb-6">
                We believe every parent deserves clarity and confidence. Your time is precious, your baby's safety is paramount.
              </p>
              <div className="bg-[#2DAA9E]/5 rounded-2xl p-6 border border-[#2DAA9E]/10">
                <h4 className="font-bold text-gray-900 mb-3 flex items-center">
                  <FaGem className="w-4 h-4 text-[#2DAA9E] mr-2" />
                  Giving Back
                </h4>
                <p className="text-gray-600 text-sm mb-4">
                  A portion of every purchase supports families in need through various initiatives.
                </p>
                <div className="grid grid-cols-2 gap-3">
                  {["Food Banks", "Child Aid", "Animal Rescue", "Disaster Relief"].map((cause, idx) => (
                    <div key={idx} className="bg-white rounded-lg p-3 text-center border border-gray-100">
                      <div className="text-xs font-semibold text-gray-700">{cause}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mission & Values */}
        <div className="mb-20">
          <div className="bg-gradient-to-r from-[#2DAA9E] to-[#2DAA9E]/90 rounded-3xl shadow-xl overflow-hidden">
            <div className="p-8 md:p-12">
              <div className="flex flex-col md:flex-row items-center justify-between">
                <div className="md:w-2/3 mb-8 md:mb-0">
                  <div className="flex items-center mb-4">
                    <FaRocket className="w-8 h-8 text-white mr-3" />
                    <h2 className="text-3xl md:text-4xl font-bold text-white">
                      Our Mission & Values
                    </h2>
                  </div>
                  <p className="text-white/90 text-lg mb-6">
                    We're committed to transparency, trust, and giving back. Every recommendation we make is backed by thorough research and a genuine desire to help families thrive.
                  </p> 
                </div>
                <div className="md:w-1/3">
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { value: "100%", label: "Transparent" },
                      { value: "24/7", label: "Support" },
                      { value: "500+", label: "Experts" },
                      { value: "5⭐", label: "Rating" }
                    ].map((stat, idx) => (
                      <div key={idx} className="bg-white/20 backdrop-blur-sm rounded-xl p-4 text-center border border-white/30">
                        <div className="text-2xl font-bold text-white">{stat.value}</div>
                        <div className="text-sm text-white/90">{stat.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Final CTA */}
        <div className="text-center">
          <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl shadow-2xl p-12 relative overflow-hidden">
            <div className="absolute inset-0 opacity-5">
              <div className="absolute inset-0" style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%232DAA9E' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                backgroundSize: '30px 30px'
              }}></div>
            </div>
            
            <div className="relative">
              <FaAward className="w-16 h-16 text-[#2DAA9E] mx-auto mb-6" />
              <h2 className="text-4xl font-bold text-white mb-6">
                Ready to Make <span className="text-[#2DAA9E]">Confident Choices</span>?
              </h2>
              <p className="text-gray-300 text-xl mb-8 max-w-2xl mx-auto">
                Join thousands of parents who've found their perfect baby gear through our trusted recommendations.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
<a 
  href="/#top-products" // এখানে তোমার লিংক দাও
  className="inline-block px-8 py-4 bg-[#2DAA9E] text-white font-bold rounded-xl hover:bg-[#2DAA9E]/90 hover:shadow-2xl transition-all duration-300 group"
>
  <span className="flex items-center justify-center">
    Explore Top Products
    <FaArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
  </span>
</a>

              </div>
              <div className="flex items-center justify-center mt-8 space-x-4 text-gray-400">
                <div className="flex items-center">
                  <FaStar className="w-4 h-4 text-yellow-400 mr-1" />
                  <span className="text-sm">4.9/5 Rating</span>
                </div>
                <div className="w-1 h-1 bg-gray-600 rounded-full"></div>
                <div className="flex items-center">
                  <FaShieldAlt className="w-4 h-4 text-[#2DAA9E] mr-1" />
                  <span className="text-sm">Trusted & Safe</span>
                </div>
                <div className="w-1 h-1 bg-gray-600 rounded-full"></div>
                <div className="flex items-center">
                  <FaUsers className="w-4 h-4 text-[#2DAA9E] mr-1" />
                  <span className="text-sm">Parent Approved</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Animation Styles */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}