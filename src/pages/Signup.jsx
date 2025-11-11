import React from "react";
import { Link } from "react-router-dom";

export default function Signup() {
  return (
    <div
      className="min-h-screen bg-cover bg-center bg-no-repeat relative flex items-center justify-center"
      style={{
        backgroundImage:
          "url('/ebbd478f-2005-4292-bc73-fd0d90ada233.png')", // ✅ your uploaded image
      }}
    >
      {/* Overlay for subtle darkening */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>

      {/* Signup Card */}
      <div className="relative z-10 w-[90%] max-w-md bg-white/10 backdrop-blur-lg border border-white/20 shadow-2xl rounded-2xl p-10 text-white">
        <h2 className="text-3xl font-extrabold text-center mb-6 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
          Create Your Account
        </h2>

        <form className="space-y-5">
          <div>
            <input
              type="text"
              placeholder="Full Name"
              className="w-full px-4 py-3 rounded-xl bg-white/10 text-white placeholder-gray-300 border border-white/20 focus:ring-2 focus:ring-purple-400 focus:border-transparent outline-none transition-all"
            />
          </div>

          <div>
            <input
              type="email"
              placeholder="Email Address"
              className="w-full px-4 py-3 rounded-xl bg-white/10 text-white placeholder-gray-300 border border-white/20 focus:ring-2 focus:ring-purple-400 focus:border-transparent outline-none transition-all"
            />
          </div>

          <div>
            <input
              type="password"
              placeholder="Password"
              className="w-full px-4 py-3 rounded-xl bg-white/10 text-white placeholder-gray-300 border border-white/20 focus:ring-2 focus:ring-purple-400 focus:border-transparent outline-none transition-all"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-500 to-purple-600 py-3 rounded-xl text-lg font-semibold shadow-lg hover:shadow-purple-500/30 transform hover:-translate-y-1 transition-all duration-300"
          >
            Sign Up
          </button>
        </form>

        <p className="text-sm text-gray-300 text-center mt-6">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-purple-400 hover:text-purple-300 font-medium transition-colors"
          >
            Log In
          </Link>
        </p>
      </div>
    </div>
  );
}
