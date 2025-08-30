import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import PropTypes from 'prop-types';

// Workout type icons mapping
const workoutIcons = {
  "Cardio": "🏃‍♂️",
  "Strength": "💪",
  "Yoga": "🧘‍♀️",
  "HIIT": "⚡",
  "Pilates": "🤸‍♀️",
  "Running": "🏃‍♀️",
  "Cycling": "🚴‍♂️",
  "Swimming": "🏊‍♂️",
  "Boxing": "🥊",
  "Dance": "💃",
  "CrossFit": "🏋️‍♂️",
  "Stretching": "🤸‍♂️",
  "Balance": "🧘‍♀️",
  "Flexibility": "🤸‍♂️",
  "default": "🏋️‍♀️"
};

// Get icon for workout type
const getWorkoutIcon = (workoutType) => {
  return workoutIcons[workoutType] || workoutIcons.default;
};

function AllWorkouts({ token }) {
  const [workouts, setWorkouts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedWorkouts, setSelectedWorkouts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all");
  const navigate = useNavigate();

  useEffect(() => {
    if (!token) {
      navigate('/');
      return;
    }
    fetchWorkouts();
  }, [token, navigate]);

  const fetchWorkouts = async () => {
    try {
      const res = await fetch("http://localhost:8081/api/workout", {
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json"
        }
      });

      if (res.ok) {
        const data = await res.json();
        setWorkouts(data);
      } else {
        setError("Failed to fetch workouts");
      }
    } catch (err) {
      setError("Error loading workouts");
    } finally {
      setIsLoading(false);
    }
  };

  const handleWorkoutSelect = (workoutId, event) => {
    event?.stopPropagation();
    setSelectedWorkouts(prev => {
      if (prev.includes(workoutId)) {
        return prev.filter(id => id !== workoutId);
      }
      return [...prev, workoutId];
    });
  };

  const handleCreatePlan = async () => {
    if (selectedWorkouts.length === 0) {
      setError("Please select at least one workout");
      return;
    }

    try {
      const res = await fetch("http://localhost:8081/api/workout/my-workout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
        },
        body: JSON.stringify({
          workoutIds: selectedWorkouts
        }),
      });

      if (res.ok) {
        navigate("/workouts/my-plan");
      } else {
        setError("Failed to create workout plan");
      }
    } catch (err) {
      setError("Error creating workout plan");
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    window.location.reload();
  };

  // Filter workouts based on search and filter
  const filteredWorkouts = workouts.filter(workout => {
    const matchesSearch = workout.workoutType.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (workout.notes && workout.notes.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesFilter = filterType === "all" || workout.workoutType.toLowerCase() === filterType.toLowerCase();
    return matchesSearch && matchesFilter;
  });

  if (isLoading) {
    return (
      <div className="dashboard-container">
        <header className="dashboard-header">
          <h1 className="dashboard-logo">🏋️ MyFitness</h1>
          <div className="dashboard-nav">
            <Link to="/dashboard" className="dashboard-nav-button">Home</Link>
            <Link to="/workouts/all" className="dashboard-nav-button active">Workouts</Link>
            <Link to="/workouts/my-plan" className="dashboard-nav-button">My Plan</Link>
            <Link to="/workouts/create-plan" className="dashboard-nav-button">Create Plan</Link>
            <button className="dashboard-logout" onClick={logout}>Logout</button>
          </div>
        </header>
                 <main className="dashboard-main" style={{ paddingTop: '100px' }}>
           <div className="flex items-center justify-center min-h-screen">
            <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-emerald-400"></div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      {/* Header */}
      <header className="dashboard-header">
        <h1 className="dashboard-logo">🏋️ MyFitness</h1>
        <div className="dashboard-nav">
          <Link to="/dashboard" className="dashboard-nav-button">Home</Link>
          <Link to="/workouts/all" className="dashboard-nav-button active">Workouts</Link>
          <Link to="/workouts/my-plan" className="dashboard-nav-button">My Plan</Link>
          <Link to="/workouts/create-plan" className="dashboard-nav-button">Create Plan</Link>
          <button className="dashboard-logout" onClick={logout}>Logout</button>
        </div>
      </header>

      {/* Main Content */}
      <main className="dashboard-main" style={{ paddingTop: '100px' }}>
        <div className="max-w-7xl mx-auto px-6 py-12">
          {/* Hero Section */}
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent mb-4">
              Discover Your Perfect Workouts
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Choose from our curated collection of workouts and build your personalized fitness journey
            </p>
          </div>

          {/* Search and Filter Bar */}
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 mb-8 border border-gray-700/50">
            <div className="flex flex-col lg:flex-row gap-4 items-center">
              <div className="flex-1 relative">
                <input
                  type="text"
                  placeholder="Search workouts..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent"
                />
                <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400">🔍</span>
              </div>
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent"
              >
                <option value="all">All Types</option>
                <option value="cardio">Cardio</option>
                <option value="strength">Strength</option>
                <option value="yoga">Yoga</option>
                <option value="hiit">HIIT</option>
                <option value="pilates">Pilates</option>
                <option value="balance">Balance</option>
                <option value="flexibility">Flexibility</option>
              </select>
            </div>
          </div>

          {/* Selection Summary */}
          {selectedWorkouts.length > 0 && (
            <div className="bg-gradient-to-r from-emerald-500/20 to-teal-500/20 backdrop-blur-sm rounded-2xl p-6 mb-8 border border-emerald-400/30">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2 text-emerald-300">
                    <span className="text-2xl">📊</span>
                    <span className="font-semibold text-lg">
                      {selectedWorkouts.length} workout{selectedWorkouts.length !== 1 ? 's' : ''} selected
                    </span>
                  </div>
                  <div className="text-emerald-200 text-sm">
                    Estimated time: {selectedWorkouts.length * 30} minutes
                  </div>
                </div>
                <button
                  onClick={handleCreatePlan}
                  className="bg-gradient-to-r from-emerald-400 to-teal-400 hover:from-emerald-500 hover:to-teal-500 text-white font-bold py-3 px-8 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg shadow-emerald-500/25"
                >
                  <span className="flex items-center gap-2">
                    <span>💾</span>
                    <span>Add to My Plan</span>
                  </span>
                </button>
              </div>
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="bg-red-500/10 border border-red-500/50 text-red-400 p-4 rounded-xl mb-6 backdrop-blur-sm">
              <div className="flex items-center gap-3">
                <span className="text-xl">❌</span>
                <span>{error}</span>
              </div>
            </div>
          )}

          {/* Workouts Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredWorkouts.map(workout => (
              <div
                key={workout.id}
                onClick={(e) => handleWorkoutSelect(workout.id, e)}
                className={`group relative overflow-hidden rounded-2xl transition-all duration-300 cursor-pointer transform hover:scale-105 ${
                  selectedWorkouts.includes(workout.id)
                    ? 'bg-gradient-to-br from-emerald-500/30 to-teal-500/30 border-2 border-emerald-400 shadow-2xl shadow-emerald-500/20'
                    : 'bg-gray-800/50 hover:bg-gray-800/70 border border-gray-700 hover:border-emerald-400/50 backdrop-blur-sm'
                }`}
              >
                {/* Selection Indicator */}
                <div className={`absolute top-4 right-4 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-200 z-10 ${
                  selectedWorkouts.includes(workout.id)
                    ? 'bg-emerald-400 border-emerald-400'
                    : 'border-gray-400 group-hover:border-emerald-400'
                }`}>
                  {selectedWorkouts.includes(workout.id) && (
                    <span className="text-white text-sm">✓</span>
                  )}
                </div>

                {/* Checkbox */}
                <div className="absolute top-4 right-4 z-20" onClick={(e) => e.stopPropagation()}>
                  <input
                    type="checkbox"
                    id={`workout-${workout.id}`}
                    checked={selectedWorkouts.includes(workout.id)}
                    onChange={(e) => handleWorkoutSelect(workout.id, e)}
                    className="w-6 h-6 rounded border-2 border-emerald-400 text-emerald-400 focus:ring-2 focus:ring-emerald-300 focus:ring-offset-2 focus:ring-offset-gray-900 bg-gray-800/50 cursor-pointer transition-all duration-200 checked:bg-emerald-400 checked:border-emerald-400"
                  />
                  <label 
                    htmlFor={`workout-${workout.id}`}
                    className="absolute inset-0 cursor-pointer"
                  ></label>
                </div>

                {/* Workout Content */}
                <div className="p-6">
                  {/* Icon and Title */}
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="text-2xl">{getWorkoutIcon(workout.workoutType)}</div>
                    <h3 className={`font-bold text-xl ${
                      selectedWorkouts.includes(workout.id) ? 'text-emerald-300' : 'text-white'
                    }`}>
                      {workout.workoutType}
                    </h3>
                  </div>

                  {/* Workout Details */}
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2 text-sm text-gray-300">
                      <span className="text-sm">⏱️</span>
                      <span>{workout.duration} minutes</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-gray-300">
                      <span className="text-sm">🔥</span>
                      <span>{workout.calories} calories</span>
                    </div>
                    {workout.daysOfWeek?.length > 0 && (
                      <div className="flex items-center space-x-2 text-sm text-gray-300">
                        <span className="text-sm">📅</span>
                        <span>{workout.daysOfWeek.map(d => d.charAt(0) + d.slice(1).toLowerCase()).join(", ")}</span>
                      </div>
                    )}
                    {workout.notes && (
                      <div className="flex items-start space-x-2 text-sm text-gray-300 pt-3 border-t border-gray-700">
                        <span className="text-sm mt-0.5">📝</span>
                        <span className="text-sm">{workout.notes}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Hover Effect */}
                <div className={`absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                  selectedWorkouts.includes(workout.id) ? 'hidden' : ''
                }`}></div>
              </div>
            ))}
          </div>

          {/* Empty State */}
          {filteredWorkouts.length === 0 && !isLoading && (
            <div className="text-center py-16">
              <div className="text-6xl mb-4">🏋️‍♀️</div>
              <h3 className="text-2xl font-bold text-gray-300 mb-2">No workouts found</h3>
              <p className="text-gray-400">Try adjusting your search or filter criteria</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

AllWorkouts.propTypes = {
  token: PropTypes.string.isRequired,
};

export default AllWorkouts;
