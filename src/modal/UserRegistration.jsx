import React, { useState } from "react";
import api from "../Api/API";

export default function UserRegistration({
  isOpen,
  onClose,
  onRegistered,
  onAlreadyHaveAccount,
}) {
  const [role, setRole] = useState("User"); // "User" or "Trainer"
  const [fullName, setFullName] = useState("");
  const [userName, setUserName] = useState(""); // For User registration
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [gender, setGender] = useState("");
  const [experienceYears, setExperienceYears] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      let res;

      if (role === "Trainer") {
        // Trainer payload
        const payload = {
          fullName,
          email,
          password,
          phoneNumber,
          gender,
          experienceYears,
        };
        res = await api.post("/api/Auth/trainerRegistration", payload);
      } else {
        // User payload
        const payload = {
          userName,
          email,
          password,
          joiningDate: new Date().toISOString(), // auto set current date
        };
        res = await api.post("/api/Auth/userRegistration", payload);
      }

      alert(res.data.message || "Registration successful!");

      // Reset form
      setFullName("");
      setUserName("");
      setEmail("");
      setPassword("");
      setPhoneNumber("");
      setGender("");
      setExperienceYears(0);

      onClose();
      if (onRegistered) onRegistered();
    } catch (err) {
      if (err.response) {
        setError(err.response.data.message || "Registration failed");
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
      <div className="relative flex bg-white w-[400px] md:w-[700px] rounded-xl shadow-lg overflow-hidden">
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

          <h2 className="text-2xl font-bold mb-4 text-center">Register</h2>

          {/* Role Selection */}
          <div className="flex justify-center mb-6 gap-4">
            <label
              className={`cursor-pointer px-6 py-2 rounded-full border-2 transition-all ${
                role === "User"
                  ? "bg-orange-500 text-white border-orange-500"
                  : "bg-white text-gray-700 border-gray-300 hover:bg-orange-100"
              }`}
            >
              <input
                type="radio"
                name="role"
                value="User"
                checked={role === "User"}
                onChange={() => setRole("User")}
                className="hidden"
              />
              User
            </label>

            <label
              className={`cursor-pointer px-6 py-2 rounded-full border-2 transition-all ${
                role === "Trainer"
                  ? "bg-orange-500 text-white border-orange-500"
                  : "bg-white text-gray-700 border-gray-300 hover:bg-orange-100"
              }`}
            >
              <input
                type="radio"
                name="role"
                value="Trainer"
                checked={role === "Trainer"}
                onChange={() => setRole("Trainer")}
                className="hidden"
              />
              Trainer
            </label>
          </div>

          {/* Form */}
          <form onSubmit={handleRegister} className="space-y-4">
            {role === "User" ? (
              <>
                <input
                  type="text"
                  placeholder="Username"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
                  required
                />
              </>
            ) : (
              <input
                type="text"
                placeholder="Full Name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
                required
              />
            )}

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

            {role === "Trainer" && (
              <>
                <input
                  type="text"
                  placeholder="Phone Number"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
                  required
                />
                <select
                  value={gender}
                  onChange={(e) => setGender(e.target.value)}
                  className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
                  required
                >
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
                <input
                  type="number"
                  placeholder="Experience Years"
                  value={experienceYears}
                  onChange={(e) => setExperienceYears(e.target.value)}
                  className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
                  min={0}
                  required
                />
              </>
            )}

            <button
              type="submit"
              className="w-full bg-orange-500 text-white py-3 rounded-lg hover:bg-orange-600 transition"
              disabled={loading}
            >
              {loading ? "Registering..." : "Register"}
            </button>
          </form>

          {/* Already have account link */}
          <p className="text-sm text-center mt-4">
            Already have an account?{" "}
            <span
              onClick={() => {
                onClose();
                if (onAlreadyHaveAccount) onAlreadyHaveAccount();
              }}
              className="text-orange-500 font-semibold cursor-pointer hover:underline"
            >
              Login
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
