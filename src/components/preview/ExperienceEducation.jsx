import React from "react";
import { Briefcase, GraduationCap } from "lucide-react";

export default function ExperienceEducation({ experience, education }) {
  return (
    <section className="relative bg-gray-50 py-5 px-2 sm:px-5">
      {/* ===== EXPERIENCE SECTION ===== */}
      <div className="relative mb-16">
        {/* Vertical timeline line */}
        <div className="absolute right-4 top-0 h-full w-[3px] bg-purple-200 rounded-full"></div>

        <div className="flex items-center gap-2 mb-8">
          <Briefcase className="text-purple-600" size={26} />
          <h3 className="text-3xl font-bold bg-gradient-to-r from-blue-500 via-purple-700 to-gray-900 bg-clip-text text-transparent">My Experience</h3>
        </div>

        <div className="space-y-8 relative">
          {experience.map((e, i) => (
            <div
              key={i}
              className="relative bg-white p-6 rounded-2xl shadow hover:shadow-md transition-all"
            >
              {/* Timeline dot */}
              <div className="absolute right-[1px] top-8 w-4 h-4 bg-purple-600 rounded-full border-4 border-purple-100"></div>

              {/* Header row: title + time on right */}
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="text-xl font-extrabold">{e.title}</h4>
                  <p className="text-gray-600">{e.org}</p>
                </div>
                <p className="text-purple-600 font-semibold whitespace-nowrap ml-4">
                  {e.range}
                </p>
              </div>

              {/* Description */}
              {e.description && (
                <p className="text-gray-500 mt-3 leading-relaxed text-[15px]">
                  {e.description}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* ===== EDUCATION SECTION ===== */}
      <div className="relative">
        {/* Vertical timeline line */}
        <div className="absolute right-4 top-0 h-full w-[3px] bg-purple-200 rounded-full"></div>

        <div className="flex items-center gap-2 mb-8">
          <GraduationCap className="text-purple-600" size={26} />
          <h3 className="text-3xl font-bold bg-gradient-to-r from-blue-500 via-purple-700 to-gray-900 bg-clip-text text-transparent">My Education</h3>
        </div>

        <div className="space-y-8 relative">
          {education.map((e, i) => (
            <div
              key={i}
              className="relative bg-white p-6 rounded-2xl shadow hover:shadow-md transition-all"
            >
              {/* Timeline dot */}
              <div className="absolute right-[1px] top-8 w-4 h-4 bg-purple-600 rounded-full border-4 border-purple-100"></div>

              {/* Header row: title + time on right */}
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="text-xl font-extrabold">{e.title}</h4>
                  <p className="text-gray-600">{e.org}</p>
                </div>
                <p className="text-purple-600 font-semibold whitespace-nowrap ml-4">
                  {e.range}
                </p>
              </div>

              {/* Description */}
              {e.description && (
                <p className="text-gray-500 mt-3 leading-relaxed text-[15px]">
                  {e.description}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
