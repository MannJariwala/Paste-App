import React, { useState, useEffect } from "react";
import { NavLink } from "react-router";

function NavBar() {
  return (
    <div className="flex items-center justify-between bg-white shadow-md px-6 py-4 rounded-xl">
      {/* Brand Name */}
      <div className="text-2xl font-bold text-indigo-700 tracking-wide">
        Paste<span className="text-pink-600">Vault</span>
      </div>

      {/* Navigation Links */}
      <div className="flex gap-4">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `text-sm font-medium px-4 py-2 rounded-lg transition duration-200 ${
              isActive
                ? "bg-indigo-600 text-white shadow"
                : "text-indigo-700 hover:bg-indigo-100"
            }`
          }
        >
          Home
        </NavLink>
        <NavLink
          to="/pastes"
          className={({ isActive }) =>
            `text-sm font-medium px-4 py-2 rounded-lg transition duration-200 ${
              isActive
                ? "bg-indigo-600 text-white shadow"
                : "text-indigo-700 hover:bg-indigo-100"
            }`
          }
        >
          All Pastes
        </NavLink>
      </div>
    </div>
  );
}

export default NavBar;
