import React from "react";
import { FaFacebookF, FaLinkedinIn, FaDribbble, FaGithub } from "react-icons/fa";

export default function HeroSection({ data }) {
  return (
    <section className="relative flex flex-col lg:flex-row items-center justify-between rounded-2xl bg-gradient-to-br from-white via-blue-50 to-purple-100 p-10">
      {/* Decorative background text */}
      <h1 className="absolute text-[16rem] font-extrabold text-transparent stroke-purple-200 opacity-10 select-none left-6 top-12">
        HI
      </h1>

      {/* ===== LEFT TEXT SECTION ===== */}
      <div className="max-w-xl relative z-10">
        <p className="text-gray-700 text-4xl mb-2 font-extrabold">
          I am <span className="text-purple-900 font-extrabold">{data.name || "Your Name"}</span>
        </p>

        <h1 className="text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-blue-300         via-purple-700 to-gray-900 bg-clip-text text-transparent leading-tight">
        {data.hero?.headline || "Web Developer + UX Designer"}
        </h1>

        <p className="mt-5 text-gray-600 text-xl font-bold max-w-lg">
          {data.hero?.subheadline ||
            "I break down complex user experience problems to create integrity-focused solutions that connect billions of people."}
        </p>

        {/* ===== CTA + SOCIAL ICONS ===== */}
        <div className="mt-10 flex flex-col sm:flex-row sm:items-center gap-6">
          {/* Download CV Button */}
          <a
            href={data.hero?.cvLink || "#"}
            className="px-8 py-3 border-2 border-purple-500 text-purple-600 rounded-full font-semibold hover:bg-purple-600 hover:text-white transition-all flex items-center justify-center w-max"
          >
            Download CV
            <span className="ml-2 text-lg">↓</span>
          </a>

          {/* Social Icons */}
          <div className="flex gap-4">
            {data.socials?.facebook && (
              <a
                href={data.socials.facebook}
                target="_blank"
                rel="noreferrer"
                className="w-12 h-12 border border-purple-300 text-purple-700 rounded-full flex items-center justify-center hover:bg-purple-700 hover:text-white transition"
              >
                <FaFacebookF size={16} />
              </a>
            )}
            {data.socials?.linkedin && (
              <a
                href={data.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="w-12 h-12 border border-purple-300 text-purple-700 rounded-full flex items-center justify-center hover:bg-purple-700 hover:text-white transition"
              >
                <FaLinkedinIn size={16} />
              </a>
            )}
            {data.socials?.dribbble && (
              <a
                href={data.socials.dribbble}
                target="_blank"
                rel="noreferrer"
                className="w-12 h-12 border border-purple-300 text-purple-700 rounded-full flex items-center justify-center hover:bg-purple-700 hover:text-white transition"
              >
                <FaDribbble size={16} />
              </a>
            )}
            {data.socials?.github && (
              <a
                href={data.socials.github}
                target="_blank"
                rel="noreferrer"
                className="w-12 h-12 border border-purple-300 text-purple-700 rounded-full flex items-center justify-center hover:bg-purple-700 hover:text-white transition"
              >
                <FaGithub size={16} />
              </a>
            )}
          </div>
        </div>
      </div>

      {/* ===== RIGHT IMAGE SECTION ===== */}
      {data.hero?.profileImageUrl && (
        <div className="relative mt-14 lg:mt-0 lg:ml-10">
          <div className="rounded-[2rem] overflow-hidden shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500">
            <img
              src={data.hero.profileImageUrl}
              alt="Profile"
              className="w-80 h-80 object-cover"
            />
          </div>
        </div>
      )}
    </section>
  );
}
