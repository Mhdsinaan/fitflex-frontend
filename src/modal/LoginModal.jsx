import React, { useState } from "react";
import api from "../Api/API";
import { useNavigate } from "react-router-dom";

export default function LoginModal({ isOpen, onClose, onSignUpClick }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const navigate = useNavigate(); // react-router-dom hook

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await api.post("/api/Auth/login", { email, password });
      const { statusCode, message, data } = res.data;

      if (!data || statusCode !== "200") {
        setError(message || "Invalid email or password");
        return;
      }

      // Save user to localStorage
      localStorage.setItem("user", JSON.stringify(data));

      onClose();
      alert("Login success!");

      // Navigate based on role
      if (data.role === "user") {
        navigate("/UserHome"); // updated route
      } else if (data.role === "Trainer") {
        navigate("/TrainerHome"); // updated route
      }
    } catch (err) {
      if (err.response) {
        setError(err.response.data.message || "Invalid credentials");
      } else {
        setError(err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/30 backdrop-blur-sm">
      <div className="relative flex bg-white w-[400px] md:w-[700px] rounded-xl shadow-lg overflow-hidden h-[450px]">
        {/* Left Image */}
        <div className="hidden md:block md:w-1/2">
          <img
            src="https://t4.ftcdn.net/jpg/03/17/72/47/360_F_317724775_qHtWjnT8YbRdFNIuq5PWsSYypRhOmalS.jpg"
            alt="Fitness"
            className="h-full w-full object-cover"
          />
        </div>

        {/* Right Form */}
        <div className="w-full md:w-1/2 p-6 md:p-10 relative flex flex-col justify-center">
          <button
            onClick={onClose}
            className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 font-bold"
          >
            ×
          </button>

          <h2 className="text-2xl font-bold mb-6 text-center">Login</h2>

          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
              required
            />
            <button
              type="submit"
              className="w-full bg-orange-500 text-white py-3 rounded-lg hover:bg-orange-600 transition"
              disabled={loading}
            >
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>

          <p className="text-sm text-center mt-4">
            Don't have an account?{" "}
            <span
              onClick={() => {
                onClose();
                if (onSignUpClick) onSignUpClick(); // Open registration modal
              }}
              className="text-orange-500 font-semibold cursor-pointer hover:underline"
            >
              Sign Up
            </span>
          </p>

          {error && (
            <p className="text-red-500 text-sm text-center mt-3">{error}</p>
          )}
        </div>
      </div>
    </div>
  );
}
