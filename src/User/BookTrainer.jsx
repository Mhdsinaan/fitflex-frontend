import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../Api/API";

function BookTrainer() {
  const navigate = useNavigate();
  const [trainers, setTrainers] = useState([]);
  const [selectedTrainer, setSelectedTrainer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchTrainers = async () => {
      try {
        setLoading(true);
        const response = await api.get("/api/Auth/GetAllTrainers");
        if (response.data.statusCode === "200") {
          setTrainers(response.data.data);
        } else {
          setError("Failed to fetch trainers");
        }
      } catch (err) {
        setError("Something went wrong while fetching trainers");
      } finally {
        setLoading(false);
      }
    };
    fetchTrainers();
  }, []);

  const handleSelectTrainer = (trainer) => {
    setSelectedTrainer(trainer);
  };

  const handleNext = () => {
    if (!selectedTrainer) return;
    navigate("/userhome/subscription", { state: { trainer: selectedTrainer } });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <p className="text-lg font-semibold">Loading trainers...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100 p-4">
        <div className="bg-red-100 p-8 rounded-xl shadow text-center max-w-md w-full">
          <p className="text-red-600 font-semibold text-lg mb-4">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-6 py-2 rounded bg-red-600 text-white hover:bg-red-700"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto text-center mb-16">
        <h1 className="text-4xl font-bold mb-4">
          Choose Your <span className="text-blue-600">Trainer</span>
        </h1>
        <p className="text-gray-600 text-lg">
          Select an expert coach to guide your fitness transformation
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
        {trainers.map((trainer) => (
          <div
            key={trainer.id}
            onClick={() => handleSelectTrainer(trainer)}
            className={`cursor-pointer p-6 rounded-xl shadow transition-transform duration-300 ${
              selectedTrainer?.id === trainer.id
                ? "ring-4 ring-blue-500 scale-105"
                : "hover:scale-105 hover:shadow-lg"
            }`}
          >
            <div className="w-24 h-24 mx-auto mb-4 flex items-center justify-center rounded-2xl bg-gray-200 text-3xl font-bold">
              {trainer.fullName.charAt(0)}
            </div>
            <h3 className="text-xl font-semibold mb-2">{trainer.fullName}</h3>
            <p className="text-gray-500 text-sm mb-1">
              Experience: {trainer.experienceYears} Years
            </p>
            <p className="text-gray-500 text-sm">Shift: {trainer.shift}</p>
          </div>
        ))}
      </div>

      <div className="flex justify-center">
        <button
          onClick={handleNext}
          disabled={!selectedTrainer}
          className={`px-12 py-4 text-lg font-bold rounded-2xl transition-all duration-300 ${
            selectedTrainer
              ? "bg-blue-600 text-white hover:bg-blue-700 hover:scale-105"
              : "bg-gray-400 text-gray-200 cursor-not-allowed"
          }`}
        >
          Continue to Subscription
        </button>
      </div>
    </div>
  );
}

export default BookTrainer;
