// components/Navbar.jsx
import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className=" absolute flex justify-between items-center px-8 py-4 bg-white/80 backdrop-blur-md shadow-sm border-b border-gray-100 fixed w-full top-0 left-0">
      <Link to="/" className="flex items-center gap-2">
        <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-indigo-700 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/25">
          <span className="text-white font-bold text-lg">P</span>
        </div>
        <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-indigo-700 bg-clip-text text-transparent">
          Portify
        </h1>
      </Link>
      <div className="flex items-center gap-3">
        <Link
          to="/login"
          className="text-gray-600 hover:text-indigo-600 px-4 py-2 rounded-xl font-medium transition-all hover:bg-gray-50"
        >
          Login
        </Link>
        <Link
          to="/signup"
          className="bg-gradient-to-r from-indigo-600 to-indigo-700 text-white px-5 py-2.5 rounded-xl hover:from-indigo-700 hover:to-indigo-800 font-medium shadow-lg shadow-indigo-500/25 hover:shadow-xl hover:shadow-indigo-500/30 transition-all hover:-translate-y-0.5"
        >
          Get Started
        </Link>
      </div>
    </nav>
  );
}