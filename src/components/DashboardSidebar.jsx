// components/DashboardSidebar.jsx
import React from "react";
import { NavLink } from "react-router-dom";
import { LayoutDashboard, Wrench, FileText, Home, LogIn, UserPlus, LogOut } from "lucide-react";

export default function DashboardSidebar() {
  const linkClass =
    "flex items-center gap-3 px-4 py-3 rounded-xl text-white/80 hover:text-white hover:bg-white/10 transition-all group";
  const activeClass =
    "flex items-center gap-3 px-4 py-3 rounded-xl text-white bg-white/15 font-medium shadow-lg backdrop-blur-sm";

  const menuItems = [
    { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard, end: true },
    { to: "/portfolio-build", label: "Portfolio Builder", icon: Wrench },
    { to: "/template", label: "Template", icon: FileText },
  ];

  const quickLinks = [
    { to: "/", label: "Landing", icon: Home },
    { to: "/login", label: "Login", icon: LogIn },
    { to: "/signup", label: "Signup", icon: UserPlus },
  ];

  return (
    <aside className="w-auto bg-gradient-to-b from-indigo-900 via-indigo-800 to-indigo-900 fixed left-0 top-19 h-[calc(100vh-4rem)] p-6 border-r border-indigo-700/50 overflow-y-auto shadow-2xl">
      <div className="mb-6">
        <h2 className="text-xs font-semibold text-indigo-300 uppercase tracking-wider mb-3 px-4">
          Main Menu
        </h2>
        <nav className="flex flex-col space-y-1">
          {menuItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => (isActive ? activeClass : linkClass)}
            >
              <item.icon size={20} className="flex-shrink-0" />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="h-px bg-white/10 my-6" />

      <div className="mb-6">
        <h2 className="text-xs font-semibold text-indigo-300 uppercase tracking-wider mb-3 px-4">
          Quick Links
        </h2>
        <nav className="flex flex-col space-y-1">
          {quickLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => (isActive ? activeClass : linkClass)}
            >
              <item.icon size={20} className="flex-shrink-0" />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="h-px bg-white/10 my-6" />

      <NavLink
        to="/"
        className="flex items-center gap-3 px-4 py-3 rounded-xl text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-all border border-red-500/20 hover:border-red-500/40"
      >
        <LogOut size={20} className="flex-shrink-0" />
        <span className="font-medium">Logout</span>
      </NavLink>
    </aside>
  );
}