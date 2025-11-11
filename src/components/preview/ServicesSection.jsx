import React from "react";
import { ArrowUpRight } from "lucide-react";

export default function ServicesSection({ services }) {
  if (!services?.length) return null;

  return (
    <section className="mt-20">
      {/* ===== Section Title ===== */}
      <div className="text-center mb-14">
        <h2 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-blue-300         via-purple-700 to-gray-900 bg-clip-text text-transparent leading-tight">
          My Quality Services
        </h2>
        <p className="text-gray-600 mt-3">
          We put your ideas and thus your wishes in the form of a unique web project that
          inspires you and your customers.
        </p>
      </div>

      {/* ===== Services List ===== */}
      <div className="max-w-5xl mx-auto px-4 md:px-8 space-y-4">
        {services.map((svc, i) => (
          <div
            key={i}
            className="group flex items-center justify-between w-full py-6 px-8 rounded-xl border-b border-purple-200 bg-transparent text-purple-800 transition-all duration-300 hover:bg-gradient-to-r hover:from-purple-400 hover:to-purple-800 hover:text-white cursor-pointer"
          >
            {/* === Left: Index + Title === */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-6">
              <span className="text-lg font-bold text-purple-500 group-hover:text-white/80 transition-colors duration-300">
                {String(i + 1).padStart(2, "0")}
              </span>

              <div>
                <h3 className="text-2xl font-bold group-hover:text-white transition-colors duration-300">
                  {svc.title}
                </h3>
                <p className="text-sm md:text-base mt-1 max-w-2xl text-gray-600 group-hover:text-white/80 transition-colors duration-300">
                  {svc.description ||
                    "Conducting qualitative and quantitative research to understand user needs, behaviors, and pain points. Utilizing methods such as interviews, surveys, and usability testing to gather insights and inform design decisions."}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
