import React from "react";
import { NavLink } from "react-router-dom";

function TopNavbar() {
  const navItems = [
    { label: "Trainers", path: "/userhome/book-trainer" },
    { label: "Subscription", path: "/userhome/subscription" },
    { label: "Workouts", path: "/userhome/workouts" },
    { label: "Message", path: "/userhome/usermessage" },
    { label: "Profile", path: "/userhome/profile" },
  ];

  return (
    <nav className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex space-x-6 h-16 items-center">
          {navItems.map((item, index) => (
            <NavLink
              key={index}
              to={item.path}
              className={({ isActive }) =>
                `px-4 py-2 rounded-lg font-medium transition-colors ${
                  isActive
                    ? "bg-blue-600 text-white"
                    : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
}

export default TopNavbar;
