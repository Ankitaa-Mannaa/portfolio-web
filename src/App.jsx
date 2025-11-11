// App.jsx
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Template from "./pages/template";

// New/updated imports
import PortfolioLayout from "./components/PortfolioLayout";
import Dashboard from "./pages/Dashboard";
import PortfolioBuild from "./pages/PortfolioBuild";
import Preview from "./pages/Preview";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public pages (no sidebar layout) */}
        <Route path="/" element={<Landing />} />
        <Route path="/preview" element={<Preview />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Dashboard area (with fixed Navbar + Sidebar) */}
        <Route
          path="/dashboard"
          element={
            <PortfolioLayout>
              <Dashboard />
            </PortfolioLayout>
          }
        />
        <Route
          path="/portfolio-build"
          element={
            <PortfolioLayout>
              <PortfolioBuild />
            </PortfolioLayout>
          }
        />
        <Route
          path="/template"
          element={
            <PortfolioLayout>
              <Template />
            </PortfolioLayout>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
