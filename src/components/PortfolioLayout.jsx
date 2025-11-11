// components/PortfolioLayout.jsx
import React from "react";
import Navbar from "./Navbar";
import DashboardSidebar from "./DashboardSidebar";

export default function PortfolioLayout({ children }) {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Fixed Header */}
      <Navbar />

      {/* Fixed Sidebar (sits below Navbar) */}
      <DashboardSidebar />

      {/* Main content — offset for sidebar width and header height */}
      <main className="ml-58 pt-20 p-6">
        <div className="max-w-7xl mx-auto">{children}</div>
      </main>
    </div>
  );
}
