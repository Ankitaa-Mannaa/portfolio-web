import React from "react";
import { ArrowUpRight } from "lucide-react";

export default function BlogsSection({ blogs }) {
  if (!blogs?.length) return null;

  return (
    <section className="">
      <h2 className="text-5xl font-extrabold text-center bg-gradient-to-r from-blue-300 via-purple-700 to-gray-900 bg-clip-text text-transparent mb-3">
        Recent Blogs
      </h2>
      <p className="text-center text-gray-600 mb-10">
        We put your ideas and wishes into unique articles that inspire.
      </p>

      <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto px-6">
        {blogs.map((b, i) => {
          const Wrapper = b.blogLink ? "a" : "div";
          const wrapperProps = b.blogLink
            ? { href: b.blogLink, target: "_blank", rel: "noopener noreferrer" }
            : {};

          return (
            <Wrapper
              key={i}
              {...wrapperProps}
              className="group relative bg-white rounded-2xl shadow overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              {/* Blog Image */}
              {b.imageUrl && (
                <div className="overflow-hidden">
                  <img
                    src={b.imageUrl}
                    alt={b.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              )}

              {/* Blog Content */}
              <div className="p-6">
                <span className="inline-block bg-purple-100 text-purple-700 text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wide">
                  {b.tag}
                </span>

                <h4 className="text-xl font-bold mt-3 text-gray-900 group-hover:text-purple-700 transition-colors">
                  {b.title}
                </h4>

                <p className="text-gray-500 text-sm mt-1">{b.date}</p>
              </div>

              {/* Hover arrow (visible only if link exists) */}
              {b.blogLink && (
                <div className="absolute bottom-4 right-4 bg-purple-600 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300 shadow-lg">
                  <ArrowUpRight size={18} />
                </div>
              )}
            </Wrapper>
          );
        })}
      </div>
    </section>
  );
}
