import { Link, useLocation } from "react-router-dom";

function WorkoutNav() {
  const location = useLocation();

  return (
    <nav className="bg-gray-900/50 backdrop-blur-sm border-b border-gray-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-8">
        <div className="flex space-x-1">
          <Link
            to="/workouts/all"
            className={`px-6 py-4 rounded-t-lg transition-all relative group ${
              location.pathname === '/workouts/all'
                ? 'text-teal-400 bg-gray-800'
                : 'text-gray-400 hover:text-teal-300'
            }`}
          >
            <span className="relative z-10">All Workouts</span>
            {location.pathname === '/workouts/all' && (
              <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-teal-400 to-cyan-400"></div>
            )}
          </Link>
          <Link
            to="/workouts/my-plan"
            className={`px-6 py-4 rounded-t-lg transition-all relative group ${
              location.pathname === '/workouts/my-plan'
                ? 'text-teal-400 bg-gray-800'
                : 'text-gray-400 hover:text-teal-300'
            }`}
          >
            <span className="relative z-10">My Plan</span>
            {location.pathname === '/workouts/my-plan' && (
              <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-teal-400 to-cyan-400"></div>
            )}
          </Link>
          <Link
            to="/workouts/create-plan"
            className={`px-6 py-4 rounded-t-lg transition-all relative group ${
              location.pathname === '/workouts/create-plan'
                ? 'text-teal-400 bg-gray-800'
                : 'text-gray-400 hover:text-teal-300'
            }`}
          >
            <span className="relative z-10">Create Plan</span>
            {location.pathname === '/workouts/create-plan' && (
              <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-teal-400 to-cyan-400"></div>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default WorkoutNav;
