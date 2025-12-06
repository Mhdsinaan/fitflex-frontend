import React, { useState } from "react";
import { Dumbbell, Users, MessageSquare } from "lucide-react";

function UserDashboard() {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [bmi, setBmi] = useState(null);
  const [category, setCategory] = useState("");

  const calculateBMI = () => {
    if (!weight || !height) return;
    const heightInMeters = height / 100;
    const bmiValue = (weight / (heightInMeters * heightInMeters)).toFixed(1);
    setBmi(bmiValue);

    // Determine category
    if (bmiValue < 18.5) setCategory("Underweight");
    else if (bmiValue < 24.9) setCategory("Normal weight");
    else if (bmiValue < 29.9) setCategory("Overweight");
    else setCategory("Obese");
  };

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white p-6 rounded-2xl shadow-md">
        <h2 className="text-3xl font-bold">Welcome to FlexFit</h2>
        <p className="mt-2 text-lg">
          Your personalized fitness journey starts here 🚀
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
          <Dumbbell className="text-orange-500 mb-3" size={28} />
          <h3 className="text-xl font-semibold">My Workouts</h3>
          <p className="text-gray-600">Track your daily progress</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
          <Users className="text-orange-500 mb-3" size={28} />
          <h3 className="text-xl font-semibold">Book Trainers</h3>
          <p className="text-gray-600">Find the right trainer for you</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
          <MessageSquare className="text-orange-500 mb-3" size={28} />
          <h3 className="text-xl font-semibold">Messages</h3>
          <p className="text-gray-600">Stay connected with trainers</p>
        </div>
      </div>

      {/* BMI Calculator */}
      <div className="bg-white p-6 rounded-xl shadow-md space-y-4">
        <h3 className="text-2xl font-semibold text-gray-900">BMI Calculator</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="number"
            placeholder="Weight (kg)"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            className="border p-3 rounded-lg w-full"
          />
          <input
            type="number"
            placeholder="Height (cm)"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            className="border p-3 rounded-lg w-full"
          />
        </div>
        <button
          onClick={calculateBMI}
          className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-medium shadow-md transition"
        >
          Calculate BMI
        </button>
        {bmi && (
          <p className="text-gray-700 mt-2">
            Your BMI is <span className="font-bold">{bmi}</span> ({category})
          </p>
        )}
      </div>

      {/* Call to Action */}
      <div className="text-center">
        <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-medium shadow-md transition">
          Start Your Next Workout
        </button>
      </div>
    </div>
  );
}

export default UserDashboard;
