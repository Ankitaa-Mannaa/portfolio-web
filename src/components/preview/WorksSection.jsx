import React, { useState } from "react";
import { ArrowUpRight } from "lucide-react";

export default function WorksSection({ works }) {
  if (!works?.items?.length) return null;

  const [selectedCategory, setSelectedCategory] = useState("All");

  // Filter works based on selected category
  const filteredWorks =
    selectedCategory === "All"
      ? works.items
      : works.items.filter((w) => w.category === selectedCategory);

  return (
    <section>
      <h2 className="text-5xl font-extrabold text-center bg-gradient-to-r from-blue-300 via-purple-700 to-gray-900 bg-clip-text text-transparent mb-10">
        My Recent Works
      </h2>

      {/* Category Buttons */}
      <div className="flex justify-center mb-8 flex-wrap gap-3">
        {works.categories.map((cat, i) => (
          <button
            key={i}
            onClick={() => setSelectedCategory(cat)}
            className={`px-5 py-2 rounded-full font-medium transition-all duration-300 ${
              selectedCategory === cat
                ? "bg-purple-700 text-white shadow-lg scale-105"
                : "bg-purple-100 text-purple-600 hover:bg-purple-200"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Works Grid */}
      <div className="grid md:grid-cols-2 gap-6 transition-all duration-300">
        {filteredWorks.map((w, i) => (
          <a
            key={i}
            href={w.projectLink}
            target="_blank"
            rel="noopener noreferrer"
            className="relative group rounded-2xl overflow-hidden shadow-lg hover:scale-[1.02] transition-transform duration-300"
          >
            {/* Image */}
            <img
              src={w.imageUrl}
              alt={w.title}
              className="w-full h-56 object-cover"
            />

            {/* Black Container with more space */}
            <div className="bg-black/90 p-6 min-h-[160px] flex flex-col justify-between text-white">
              <div>
                <h4 className="text-lg font-bold mb-2">{w.title}</h4>
                {w.description ? (
                  <p className="text-sm text-gray-300 leading-relaxed line-clamp-3">
                    {w.description}
                  </p>
                ) : (
                  <p className="text-sm text-gray-400 italic opacity-70">
                    No description added yet.
                  </p>
                )}
              </div>
            </div>

            {/* Up-right arrow icon */}
            <div className="absolute bottom-5 right-5 bg-white/10 p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <ArrowUpRight className="w-5 h-5 text-white" />
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
