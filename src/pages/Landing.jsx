import React, { useState, useEffect } from "react";
import { Sparkles, Zap, Globe, ArrowRight, Check } from "lucide-react";
import { Link } from "react-router-dom"; // ✅ use router links

export default function Landing() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      {/* ===== NAVBAR ===== */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md border-b border-gray-200 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Portify
            </span>
          </div>

          {/* Nav Links */}
          <div className="flex items-center space-x-8">
            <a
              href="#features"
              className="text-gray-600 hover:text-gray-900 font-medium transition-colors"
            >
              Features
            </a>
            <Link
              to="/login"
              className="text-gray-600 hover:text-gray-900 font-medium transition-colors"
            >
              Log In
            </Link>
            <Link
              to="/signup"
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-5 py-2.5 rounded-lg font-medium hover:shadow-lg transition-all duration-300 transform hover:-translate-y-0.5"
            >
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* ===== HERO SECTION ===== */}
      <div className="p-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Side */}
            <div
              className={`transition-all duration-1000 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
            >
              <h1 className="text-5xl font-bold text-gray-900 mb-6 leading-tight">
                Showcase your work with a{" "}
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  portfolio website
                </span>
              </h1>

              <p className="text-base text-gray-600 mb-8 leading-relaxed">
                From intuitive design features to built-in marketing tools, discover
                the complete solution for building an online portfolio that stands out.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Link
                  to="/signup"
                  className="group bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 rounded-xl font-semibold text-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 flex items-center justify-center space-x-2"
                >
                  <span>Get Started</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <a
                  href="#features"
                  className="bg-white text-gray-700 p-4 rounded-xl font-semibold text-lg border-2 border-gray-200 hover:border-purple-300 hover:shadow-lg transition-all duration-300 text-center"
                >
                  View Examples
                </a>
              </div>

              <div className="flex items-center space-x-8 text-sm text-gray-600">
                <div className="flex items-center space-x-2">
                  <Check className="w-5 h-5 text-green-500" />
                  <span>No credit card required</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Check className="w-5 h-5 text-green-500" />
                  <span>Free forever plan</span>
                </div>
              </div>
            </div>

            {/* Right Side (Cards Grid) */}
            <div
              className={`transition-all duration-1000 delay-300 ${
                isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
              }`}
            >
              <div className="grid grid-cols-2 gap-6 mt-6"> 
                {[
                  { emoji: "🎨", from: "yellow-400", to: "orange-500" },
                  { emoji: "📸", from: "blue-400", to: "purple-500", delay: true },
                  { emoji: "✏️", from: "pink-400", to: "red-500" },
                  { emoji: "💼", from: "green-400", to: "teal-500", delay: true },
                ].map((card, i) => (
                  <div
                    key={i}
                    className={`bg-white rounded-2xl shadow-lg overflow-hidden transform hover:-translate-y-2 transition-all duration-300 hover:shadow-2xl ${
                      card.delay ? "mt-8" : ""
                    }`}
                  >
                    <div
                      className={`h-48 bg-gradient-to-br from-${card.from} to-${card.to} flex items-center justify-center`}
                    >
                      <div className="text-white text-6xl">{card.emoji}</div>
                    </div>
                    <div className="p-4">
                      <div className="h-2 bg-gray-200 rounded mb-2"></div>
                      <div className="h-2 bg-gray-200 rounded w-3/4"></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ===== FEATURES SECTION ===== */}
      <div className="py-10 bg-white" id="features">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Everything you need to shine online
            </h2>
            <p className="text-xl text-gray-600">
              Powerful features to help you create a stunning portfolio
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Sparkles className="w-6 h-6" />,
                title: "Beautiful Templates",
                description:
                  "Choose from dozens of professionally designed templates that make your work stand out",
              },
              {
                icon: <Zap className="w-6 h-6" />,
                title: "Instant Publishing",
                description:
                  "Go live in minutes with our simple setup process and intuitive editor",
              },
              {
                icon: <Globe className="w-6 h-6" />,
                title: "Custom Domain",
                description:
                  "Connect your own domain and build your personal brand with a professional URL",
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-slate-50 to-blue-50 p-8 rounded-2xl hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center text-white mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ===== CTA SECTION ===== */}
      <div className="py-20 px-6">
        <div className="max-w-4xl mx-auto bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-12 text-center text-white shadow-2xl">
          <h2 className="text-4xl font-bold mb-4">
            Ready to build your portfolio?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of creators showcasing their best work
          </p>
          <Link
            to="/signup"
            className="bg-white text-blue-600 px-8 py-4 rounded-xl font-semibold text-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
          >
            Get Started for Free
          </Link>
        </div>
      </div>
    </div>
  );
}
