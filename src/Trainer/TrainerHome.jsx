import React from "react";
import { Outlet, NavLink } from "react-router-dom";
import {
  Home, Users, Calendar, Activity, TrendingUp,
  MessageSquare, User, Settings, LogOut
} from "lucide-react";

function TrainerHome() {
  const sidebarItems = [
    { icon: Home, label: "Dashboard", path: "" },
    { icon: Users, label: "Clients", path: "Clients" },
    { icon: Calendar, label: "Schedule", path: "Schedule" },
    { icon: Activity, label: "Sessions", path: "Sessions" },
    { icon: TrendingUp, label: "Analytics", path: "Analytics" },
    { icon: MessageSquare, label: "Messages", path: "trainermessage" },
    { icon: User, label: "Profile", path: "Profile" },
    { icon: Settings, label: "Settings", path: "Settings" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex">
      
      <div className="fixed top-0 left-0 h-full w-64 bg-white shadow-lg z-50 flex flex-col">
        <div className="p-6 border-b border-gray-200">
          <h1 className="text-2xl font-bold text-orange-500">FlexFit</h1>
        </div>

        <nav className="flex-1 p-6 overflow-y-auto space-y-2">
          {sidebarItems.map((item, idx) => (
            <NavLink
              key={idx}
              to={item.path}
              relative="path"
              className={({ isActive }) =>
                `flex items-center space-x-3 px-4 py-3 rounded-lg text-left ${
                  isActive
                    ? "bg-orange-50 text-orange-600"
                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                }`
              }
            >
              <item.icon size={20} />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="p-6 border-t border-gray-200">
          <button className="w-full flex items-center space-x-3 px-4 py-3 text-red-600 hover:bg-red-50 rounded-lg">
            <LogOut size={20} />
            <span>Logout</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="ml-64 flex-1 flex flex-col">
        {/* Topbar */}
        <header className="fixed top-0 left-64 right-0 h-16 bg-white shadow-sm border-b border-gray-200 z-40 flex items-center px-6">
          <h2 className="text-2xl font-bold text-gray-900">Trainer Dashboard</h2>
        </header>

        {/* Dashboard Content */}
        <main className="pt-16 p-6 overflow-y-auto h-screen">
          <Outlet /> {/* renders Messages, Clients, Schedule etc. */}
        </main>
      </div>
    </div>
  );
}

export default TrainerHome;
