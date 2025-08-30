import { Routes, Route, Navigate } from "react-router-dom";
import WorkoutNav from "../components/WorkoutNav";
import CreateWorkoutPlan from "../Plan/CreateWorkoutPlan.jsx";
import MyWorkouts from "../Plan/MyWorkouts.jsx";
import AllWorkouts from "./AllWorkouts";

function WorkoutPages({ token }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <WorkoutNav />
      <div className="backdrop-blur-sm">
        <Routes>
          <Route path="all" element={<AllWorkouts token={token} />} />
          <Route path="my-plan" element={<MyWorkouts token={token} />} />
          <Route path="create-plan" element={<CreateWorkoutPlan token={token} />} />
          <Route path="*" element={<Navigate to="all" />} />
        </Routes>
      </div>
    </div>
  );
}

export default WorkoutPages;
