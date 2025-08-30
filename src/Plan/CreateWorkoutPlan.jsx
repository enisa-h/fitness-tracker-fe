import { useState, useEffect } from "react";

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
  "default": "🏋️‍♀️"
};

// Get icon for workout type
const getWorkoutIcon = (workoutType) => {
  return workoutIcons[workoutType] || workoutIcons.default;
};

function CreateWorkoutPlan() {
  const [workouts, setWorkouts] = useState([]);
  const [selectedWorkouts, setSelectedWorkouts] = useState([]);
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const token = localStorage.getItem("token");

  const logout = () => {
    localStorage.removeItem("token");
    window.location.reload();
  };

  // Validate token format
  const validateToken = (token) => {
    if (!token) return false;
    // Check if token looks like a JWT (3 parts separated by dots)
    const parts = token.split('.');
    return parts.length === 3;
  };

  // Fetch all available workouts
  useEffect(() => {
    if (!token) {
      setMessage("Authentication error: No token found. Please log in again. ❌");
      return;
    }
    
    if (!validateToken(token)) {
      setMessage("Authentication error: Invalid token format. Please log in again. ❌");
      return;
    }
    
    console.log("Token validation passed, fetching workouts...");
    fetchWorkouts();
  }, [token]);

  const fetchWorkouts = async () => {
    setIsLoading(true);
    try {
      console.log("Fetching workouts with token:", token ? token.substring(0, 20) + "..." : "No token");
      
      const res = await fetch("http://localhost:8081/api/workout", {
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json"
        }
      });

      console.log("Fetch workouts response status:", res.status);
      console.log("Response headers:", Object.fromEntries(res.headers.entries()));

             if (res.ok) {
         const data = await res.json();
         console.log("Workouts fetched successfully:", data.length, "workouts");
         setWorkouts(data);
       } else {
         const errorText = await res.text();
         console.log("Failed to fetch workouts:", errorText);
         console.log("Full response details:", {
           status: res.status,
           statusText: res.statusText,
           headers: Object.fromEntries(res.headers.entries()),
           url: res.url
         });
         
         if (res.status === 403) {
           setMessage("Access forbidden. Please check your authentication. ❌");
         } else if (res.status === 401) {
           setMessage("Authentication failed. Please log in again. ❌");
         } else if (res.status === 404) {
           setMessage("Workouts endpoint not found. ❌");
         } else if (res.status === 500) {
           setMessage(`Server error: ${errorText}. Please check backend logs. ❌`);
         } else {
           setMessage(`Failed to fetch workouts: ${errorText} ❌`);
         }
       }
    } catch (error) {
      console.error("Error fetching workouts:", error);
      if (error.message.includes('fetch')) {
        setMessage("Network error: Cannot connect to backend server. ❌");
      } else {
        setMessage("Error: " + error.message);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleWorkoutToggle = (workoutId) => {
    setSelectedWorkouts(prev => {
      if (prev.includes(workoutId)) {
        return prev.filter(id => id !== workoutId);
      } else {
        return [...prev, workoutId];
      }
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (selectedWorkouts.length === 0) {
      setMessage("Please select at least one workout");
      return;
    }

    // Check if token exists
    if (!token) {
      setMessage("Authentication error: No token found. Please log in again. ❌");
      return;
    }

    setIsLoading(true);
    try {
      console.log("Submitting workout plan with token:", token.substring(0, 20) + "...");
      console.log("Selected workouts:", selectedWorkouts);
      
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

      console.log("Response status:", res.status);
      
      if (res.ok) {
        setMessage("Workouts added to your plan successfully ✅");
        setSelectedWorkouts([]); // Reset selection
             } else {
         const errorText = await res.text();
         console.log("Error response:", errorText);
         console.log("Response headers:", Object.fromEntries(res.headers.entries()));
         
         if (res.status === 401) {
           setMessage("Authentication failed. Please log in again. ❌");
         } else if (res.status === 404) {
           setMessage("User not found. Please check your account. ❌");
         } else if (res.status === 500) {
           setMessage(`Server error: ${errorText}. Please try again later. ❌`);
         } else {
           setMessage(`Failed to create workout plan: ${errorText} ❌`);
         }
       }
    } catch (error) {
      console.error("Network error:", error);
      setMessage("Network error: " + error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2 bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
            Create Your Workout Plan
          </h1>
          <p className="text-gray-300 text-lg">
            Select workouts to build your personalized fitness routine
          </p>
                     <div className="mt-4 space-x-4">
             <button
               onClick={() => {
                 console.log("Current token:", token);
                 console.log("Token length:", token?.length);
                 console.log("Token validation:", validateToken(token));
               }}
               className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm"
             >
               Debug Token
             </button>
                           <button
                onClick={async () => {
                  try {
                    const res = await fetch("http://localhost:8081/api/user/profile", {
                      headers: {
                        "Authorization": `Bearer ${token}`,
                        "Content-Type": "application/json"
                      }
                    });
                    console.log("Profile response status:", res.status);
                    if (res.ok) {
                      const profile = await res.json();
                      console.log("User profile:", profile);
                    } else {
                      const error = await res.text();
                      console.log("Profile error:", error);
                    }
                  } catch (error) {
                    console.error("Profile fetch error:", error);
                  }
                }}
                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm"
              >
                Test User Profile
              </button>
                             <button
                 onClick={async () => {
                   try {
                     console.log("Testing backend connectivity...");
                     const res = await fetch("http://localhost:8081/api/health", {
                       method: "GET"
                     });
                     console.log("Health check status:", res.status);
                     if (res.ok) {
                       const health = await res.text();
                       console.log("Backend health:", health);
                     } else {
                       const errorText = await res.text();
                       console.log("Backend error:", errorText);
                     }
                   } catch (error) {
                     console.error("Backend connectivity error:", error);
                   }
                 }}
                 className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg text-sm"
               >
                 Test Backend
               </button>
                               <button
                  onClick={async () => {
                    try {
                      console.log("Testing workouts endpoint without auth...");
                      const res = await fetch("http://localhost:8081/api/workout", {
                        method: "GET"
                      });
                      console.log("Workouts endpoint status:", res.status);
                      if (res.ok) {
                        const data = await res.json();
                        console.log("Workouts data:", data);
                      } else {
                        const errorText = await res.text();
                        console.log("Workouts endpoint error:", errorText);
                      }
                    } catch (error) {
                      console.error("Workouts endpoint error:", error);
                    }
                  }}
                  className="bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-lg text-sm"
                >
                  Test Workouts Endpoint
                </button>
                <button
                  onClick={async () => {
                    try {
                      console.log("Testing workouts endpoint with different headers...");
                      const res = await fetch("http://localhost:8081/api/workout", {
                        method: "GET",
                        headers: {
                          "Accept": "application/json",
                          "Content-Type": "application/json"
                        }
                      });
                      console.log("Workouts endpoint with headers status:", res.status);
                      if (res.ok) {
                        const data = await res.json();
                        console.log("Workouts data with headers:", data);
                      } else {
                        const errorText = await res.text();
                        console.log("Workouts endpoint error with headers:", errorText);
                      }
                    } catch (error) {
                      console.error("Workouts endpoint error with headers:", error);
                    }
                  }}
                  className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm"
                >
                  Test with Headers
                </button>
           </div>
        </div>

        {/* Message Display */}
        {message && (
          <div className={`p-4 mb-6 rounded-xl border-l-4 shadow-lg ${
            message.includes('✅') 
              ? 'bg-green-900/50 border-green-400 text-green-100' 
              : 'bg-red-900/50 border-red-400 text-red-100'
          }`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span className="text-xl">{message.includes('✅') ? '✅' : '❌'}</span>
                <span>{message}</span>
              </div>
              {message.includes('Authentication') && (
                <button
                  onClick={logout}
                  className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm"
                >
                  Logout & Relogin
                </button>
              )}
            </div>
          </div>
        )}

        {/* Workouts Grid */}
        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {isLoading ? (
              <div className="col-span-full flex items-center justify-center py-12">
                <div className="flex items-center space-x-3 text-white">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-yellow-400"></div>
                  <span className="text-lg">Loading workouts...</span>
                </div>
              </div>
            ) : workouts.map(workout => (
              <div 
                key={workout.id}
                className={`group relative overflow-hidden rounded-2xl cursor-pointer transition-all duration-300 transform hover:scale-105 ${
                  selectedWorkouts.includes(workout.id)
                    ? 'bg-gradient-to-br from-yellow-400 to-orange-500 text-black shadow-2xl shadow-yellow-500/25'
                    : 'bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 hover:border-white/40'
                }`}
                onClick={() => handleWorkoutToggle(workout.id)}
              >
                {/* Selection Indicator */}
                <div className={`absolute top-3 right-3 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
                  selectedWorkouts.includes(workout.id)
                    ? 'bg-black border-black'
                    : 'border-white/50 group-hover:border-white'
                }`}>
                  {selectedWorkouts.includes(workout.id) && (
                    <span className="text-white text-sm">✓</span>
                  )}
                </div>

                {/* Workout Content */}
                <div className="p-6">
                  {/* Icon and Title */}
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="text-xl">{getWorkoutIcon(workout.workoutType)}</div>
                    <h3 className="font-bold text-lg">{workout.workoutType}</h3>
                  </div>

                  {/* Workout Details */}
                                     <div className="space-y-3">
                     <div className="flex items-center space-x-2 text-sm">
                       <span className="text-sm">⏱️</span>
                       <span>{workout.duration} minutes</span>
                     </div>
                     <div className="flex items-center space-x-2 text-sm">
                       <span className="text-sm">🔥</span>
                       <span>{workout.calories} calories</span>
                     </div>
                    {workout.notes && (
                      <div className="pt-2 border-t border-white/20">
                        <p className="text-sm opacity-80">{workout.notes}</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Hover Effect Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                  selectedWorkouts.includes(workout.id) ? 'hidden' : ''
                }`}></div>
              </div>
            ))}
          </div>

          {/* Footer Actions */}
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
            <div className="flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2 text-white">
                  <span className="text-lg">📊</span>
                  <span className="font-semibold">
                    Selected: {selectedWorkouts.length} workout{selectedWorkouts.length !== 1 ? 's' : ''}
                  </span>
                </div>
                {selectedWorkouts.length > 0 && (
                  <div className="text-yellow-400 text-sm">
                    Estimated total: {selectedWorkouts.length * 30} min
                  </div>
                )}
              </div>
              
              <button
                type="submit"
                disabled={isLoading || selectedWorkouts.length === 0}
                className="bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-black font-bold py-3 px-8 rounded-xl disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                {isLoading ? (
                  <div className="flex items-center space-x-2">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-black"></div>
                    <span>Saving...</span>
                  </div>
                ) : (
                  <div className="flex items-center space-x-2">
                    <span>💾</span>
                    <span>Save to My Plan</span>
                  </div>
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CreateWorkoutPlan;
