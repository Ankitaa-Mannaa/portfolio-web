import React from "react";
import { motion } from "framer-motion";

export default function SkillsSection({ skills }) {
  if (!skills?.length) return null;

  return (
    <section className="">
      {/* Decorative blurred circles */}
      <div className="absolute -top-10 -left-10 w-60 h-60 bg-purple-200 opacity-30 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-blue-200 opacity-25 rounded-full blur-3xl"></div>

      <div className="relative z-10 text-center mb-10">
        <h2 className="text-5xl font-extrabold bg-gradient-to-r from-blue-500 via-purple-700 to-gray-900 bg-clip-text text-transparent mb-4">
          My Skills
        </h2>
        <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
          Turning ideas into delightful web experiences that blend creativity and precision.
        </p>
      </div>

      {/* Skills Grid */}
      <div className="max-w-6xl mx-auto grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 px-6">
        {skills.map((skill, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.4 }}
            className="relative bg-white/70 backdrop-blur-md border border-purple-100 hover:border-purple-300 p-8 rounded-2xl text-center shadow-lg hover:shadow-purple-200 transition-transform duration-300 hover:-translate-y-1"
          >
            {/* Skill Icon */}
            <div className="relative w-20 h-20 mx-auto mb-4">
              <div className="absolute inset-0 bg-gradient-to-tr from-purple-200 to-blue-100 rounded-full blur-lg opacity-60"></div>
              <img
                src={skill.iconUrl}
                alt={skill.name}
                className="relative w-14 h-14 mx-auto drop-shadow-md"
              />
            </div>

            {/* Skill Name */}
            <h4 className="text-xl font-bold text-gray-800">{skill.name}</h4>

            {/* Animated progress ring */}
            <div className="relative flex justify-center items-center mt-5">
              <div className="relative w-20 h-20">
                <svg className="w-full h-full transform -rotate-90">
                  <circle
                    cx="40"
                    cy="40"
                    r="36"
                    stroke="#e5e7eb"
                    strokeWidth="6"
                    fill="none"
                  />
                  <motion.circle
                    cx="40"
                    cy="40"
                    r="36"
                    stroke="url(#grad)"
                    strokeWidth="6"
                    fill="none"
                    strokeDasharray="226"
                    strokeDashoffset={226 - (226 * skill.percent) / 100}
                    strokeLinecap="round"
                    initial={{ strokeDashoffset: 226 }}
                    whileInView={{
                      strokeDashoffset: 226 - (226 * skill.percent) / 100,
                    }}
                    transition={{ duration: 1, ease: "easeInOut" }}
                  />
                  <defs>
                    <linearGradient id="grad" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#8b5cf6" />
                      <stop offset="100%" stopColor="#3b82f6" />
                    </linearGradient>
                  </defs>
                </svg>
                <span className="absolute inset-0 flex items-center justify-center text-purple-700 font-bold text-lg">
                  {skill.percent}%
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
