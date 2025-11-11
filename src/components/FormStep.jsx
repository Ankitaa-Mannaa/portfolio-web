import React from "react";

export default function FormStep({ title, children }) {
  return (
    <div className="bg-white rounded-xl shadow p-8">
      <h2 className="text-2xl font-semibold mb-6 text-gray-800">{title}</h2>
      <div>{children}</div>
    </div>
  );
}
