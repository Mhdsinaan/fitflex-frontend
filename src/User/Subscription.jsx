import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

// Mock subscription plans
const plans = [
  { id: 1, name: "Basic Plan", duration: "1 Month", price: 100 },
  { id: 2, name: "Standard Plan", duration: "3 Months", price: 250 },
  { id: 3, name: "Premium Plan", duration: "6 Months", price: 450 },
];

function Subscription() {
  const location = useLocation();
  const navigate = useNavigate();
  const trainer = location.state?.trainer;

  const handleSubscribe = (plan) => {
    alert(
      `You selected ${plan.name} to book sessions with ${trainer.name}. Payment simulated!`
    );
    // After payment simulation, navigate to confirmation page or dashboard
    navigate("/userhome/userdashboard");
  };

  if (!trainer) {
    return <p className="text-red-500">No trainer selected. Please go back.</p>;
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">
        Subscription for {trainer.name}
      </h2>
      <p className="text-gray-600">Select a subscription plan to book sessions</p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((plan) => (
          <div
            key={plan.id}
            className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition cursor-pointer"
            onClick={() => handleSubscribe(plan)}
          >
            <h3 className="text-xl font-semibold">{plan.name}</h3>
            <p className="text-gray-600">{plan.duration}</p>
            <p className="text-orange-500 font-bold">${plan.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Subscription;
