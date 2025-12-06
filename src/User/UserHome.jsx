import React, { useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import {
  Home,
  User,
  Calendar,
  TrendingUp,
  Settings,
  LogOut,
  Menu,
  X,
  Dumbbell,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

function UserHome() {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [user] = useState({
    fullName: "John Doe",
    email: "john.doe@example.com",
  });

  const sidebarItems = [
  { icon: Home, label: "Dashboard", path: "userdashboard" },
  { icon: Calendar, label: "Book a Trainer", path: "book-trainer" },
  { icon: Dumbbell, label: "My Workouts", path: "workouts" },
  { icon: TrendingUp, label: "Message", path: "usermessage" },
  { icon: User, label: "Profile", path: "profile" },
  { icon: Settings, label: "Settings", path: "settings" },
];


  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
    console.log("User logged out successfully");
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed left-0 top-0 h-full w-64 bg-white shadow-lg transform transition-transform duration-300 z-50 md:translate-x-0 md:static md:z-auto ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <h1 className="text-2xl font-bold text-orange-500">FlexFit</h1>
            <button
              onClick={() => setSidebarOpen(false)}
              className="md:hidden p-1 rounded-md hover:bg-gray-100"
            >
              <X size={20} />
            </button>
          </div>

          {/* User info */}
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                <User className="text-orange-500" size={24} />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">{user.fullName}</h3>
                <p className="text-sm text-gray-500">{user.email}</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-6">
            <ul className="space-y-2">
              {sidebarItems.map((item, index) => (
                <li key={index}>
                  <NavLink
                    to={item.path}
                    end
                    className={({ isActive }) =>
                      `w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
                        isActive
                          ? "bg-orange-100 text-orange-600"
                          : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                      }`
                    }
                  >
                    <item.icon size={20} />
                    <span className="font-medium">{item.label}</span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          {/* Logout */}
          <div className="p-6 border-t border-gray-200">
            <button
              onClick={handleLogout}
              className="w-full flex items-center space-x-3 px-4 py-3 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            >
              <LogOut size={20} />
              <span className="font-medium">Logout</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-h-screen">
        {/* Top Bar */}
        <header className="bg-white shadow-sm border-b border-gray-200 p-4 md:p-6 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="md:hidden p-2 rounded-md hover:bg-gray-100"
            >
              <Menu size={20} />
            </button>
            <div>
              {/* 🔥 Removed Dashboard text here */}
              <h2 className="text-xl font-bold text-gray-900">FlexFit</h2>
            </div>
          </div>
          <div className="hidden md:flex items-center space-x-4">
            <div className="bg-orange-100 p-2 rounded-lg">
              <Dumbbell className="text-orange-500" size={24} />
            </div>
          </div>
        </header>

        {/* Nested pages */}
        <main className="flex-1 p-4 md:p-6">
          <Outlet /> {/* ✅ Loads Dashboard or other pages */}
        </main>
      </div>
    </div>
  );
}

export default UserHome;
