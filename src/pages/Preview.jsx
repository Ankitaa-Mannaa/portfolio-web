import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import PortfolioPreview from "../components/preview/PortfolioPreview";

export default function Preview() {
  const location = useLocation();
  const navigate = useNavigate();

  // Get data from navigation state
  const data = location.state?.portfolioData;

  if (!data)
    return (
      <div className="h-screen flex flex-col items-center justify-center text-center text-gray-600">
        <p className="text-lg mb-4">No portfolio data found.</p>
        <button
          onClick={() => navigate(-1)}
          className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
        >
          Go Back
        </button>
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-50">
      <PortfolioPreview data={data} />
    </div>
  );
}
