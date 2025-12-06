import React from "react";
import { Dumbbell } from "lucide-react";

// Mock workout data
const workouts = [
  {
    id: 1,
    name: "Full Body Strength",
    trainer: "John Smith",
    duration: "45 mins",
    difficulty: "Intermediate",
  },
  {
    id: 2,
    name: "Cardio Blast",
    trainer: "Emma Lee",
    duration: "30 mins",
    difficulty: "Beginner",
  },
  {
    id: 3,
    name: "Yoga Flow",
    trainer: "Michael Chen",
    duration: "60 mins",
    difficulty: "Advanced",
  },
  {
    id: 4,
    name: "HIIT Challenge",
    trainer: "Sara Williams",
    duration: "25 mins",
    difficulty: "Advanced",
  },
];

function UserWorkouts() {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">My Workouts</h2>
      <p className="text-gray-600">Workouts assigned by your trainers</p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {workouts.map((workout) => (
          <div
            key={workout.id}
            className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition"
          >
            <div className="flex items-center mb-4">
              <Dumbbell className="text-orange-500 mr-3" size={28} />
              <h3 className="text-xl font-semibold">{workout.name}</h3>
            </div>
            <p>
              <span className="font-medium">Trainer:</span> {workout.trainer}
            </p>
            <p>
              <span className="font-medium">Duration:</span> {workout.duration}
            </p>
            <p>
              <span className="font-medium">Difficulty:</span> {workout.difficulty}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default UserWorkouts;
