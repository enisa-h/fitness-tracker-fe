import { useEffect, useState } from "react";
import PropTypes from 'prop-types';

function Progress({ token }) {
  const [completedWorkouts, setCompletedWorkouts] = useState([]);
  const [stats, setStats] = useState({
    totalWorkouts: 0,
    totalCalories: 0,
    weeklyProgress: []
  });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const markWorkoutComplete = async (workout) => {
    setError("");
    setIsLoading(true);
    try {
      console.log("Marking workout as complete:", workout);
      
      if (!workout || !workout.id) {
        throw new Error("Invalid workout data: missing workout ID");
      }

      const url = `http://localhost:8081/api/workout/${workout.id}/complete`;
      console.log("Making request to:", url);
      
      const res = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({
          completedAt: new Date().toISOString()
        })
      });
      
      console.log("Response status:", res.status);
      
      if (res.ok) {
        console.log("Workout marked as complete successfully");
        await fetchCompletedWorkouts();
        
        const successMessage = document.createElement('div');
        successMessage.className = 'workout-success-message';
        successMessage.textContent = 'Workout completed! 🎉';
        document.body.appendChild(successMessage);
        setTimeout(() => successMessage.remove(), 3000);
      } else {
        const errorText = await res.text();
        console.error("Server error response:", errorText);
        throw new Error(errorText || `Failed to mark workout as complete. Status: ${res.status}`);
      }
    } catch (error) {
      console.error("Error completing workout:", error);
      setError(error.message || "Failed to mark workout as complete");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchCompletedWorkouts();
  }, [token]);

  const fetchCompletedWorkouts = async () => {
    try {
      setIsLoading(true);
      console.log("Fetching workouts...");
      
      const res = await fetch("http://localhost:8081/api/workout", {
        headers: { 
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json"
        }
      });

      console.log("Response status:", res.status);
      
      if (!res.ok) {
        const errorText = await res.text();
        console.error("Error response:", errorText);
        throw new Error(errorText || `HTTP error! status: ${res.status}`);
      }
      
      const workouts = await res.json();
      console.log("Received workouts:", workouts);
      
      if (!Array.isArray(workouts)) {
        throw new Error("Invalid data format received from server");
      }
      
      
      const filteredWorkouts = workouts.filter(workout => workout.complete);
      console.log("Filtered completed workouts:", filteredWorkouts);
      
      setCompletedWorkouts(filteredWorkouts);
      calculateStats(filteredWorkouts);
      setError("");
    } catch (error) {
      console.error("Failed to fetch workouts:", error);
      setError(error.message || "Failed to fetch completed workouts");
      setCompletedWorkouts([]); 
    } finally {
      setIsLoading(false);
    }
  };

  const calculateStats = (workouts) => {
    const total = workouts.length;
    const calories = workouts.reduce((sum, w) => sum + w.calories, 0);
    
    // Calculate weekly progress
    const weekly = workouts.reduce((acc, workout) => {
      const week = new Date(workout.completedAt).toLocaleDateString('en-US', { week: 'numeric' });
      acc[week] = (acc[week] || 0) + 1;
      return acc;
    }, {});

    setStats({
      totalWorkouts: total,
      totalCalories: calories,
      weeklyProgress: Object.entries(weekly).map(([week, count]) => ({ week, count }))
    });
  };

  if (isLoading) {
    return <div className="progress-loading">Loading progress...</div>;
  }

  if (error) {
    return <div className="progress-error">{error}</div>;
  }

  return (
    <div className="progress-container">
      <h2 className="progress-title">Your Fitness Journey</h2>
      
      <div className="progress-stats">
        <div className="progress-stat-card">
          <div className="stat-icon">🎯</div>
          <div className="stat-value">{stats.totalWorkouts}</div>
          <div className="stat-label">Completed Workouts</div>
        </div>
        
        <div className="progress-stat-card">
          <div className="stat-icon">🔥</div>
          <div className="stat-value">{stats.totalCalories}</div>
          <div className="stat-label">Total Calories Burned</div>
        </div>

        <div className="progress-stat-card">
          <div className="stat-icon">📊</div>
          <div className="stat-value">
            {stats.weeklyProgress[stats.weeklyProgress.length - 1]?.count || 0}
          </div>
          <div className="stat-label">This Week's Workouts</div>
        </div>
      </div>

      <div className="progress-timeline">
        <h3 className="progress-subtitle">Recent Workouts</h3>
        {completedWorkouts.length === 0 ? (
          <div className="progress-empty">
            No completed workouts yet. Start marking your workouts as done to track your progress!
          </div>
        ) : (
          completedWorkouts.map((workout) => (
            <div key={workout.id} className="progress-item">
              <div className="progress-item-date">
                {new Date(workout.completedAt).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric'
                })}
              </div>
              <div className="progress-item-content">
                <h4>{workout.workoutType}</h4>
                <div className="progress-item-details">
                  <span>
                    <i className="icon-time">⏱️</i> {workout.duration} min
                  </span>
                  <span>
                    <i className="icon-calories">🔥</i> {workout.calories} cal
                  </span>
                </div>
                <p className="progress-item-days">
                  {workout.daysOfWeek.join(", ")}
                </p>
                {workout.notes && (
                  <p className="progress-item-notes">{workout.notes}</p>
                )}
              </div>
              <div className="progress-item-achievement">
                {workout.complete ? (
                  <span className="achievement-badge">✅</span>
                ) : (
                  <button
                    className="workout-done-button"
                    onClick={() => markWorkoutComplete(workout)}
                    disabled={isLoading}
                  >
                    Done ✓
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

Progress.propTypes = {
  token: PropTypes.string.isRequired,
};

export default Progress;