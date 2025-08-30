import React, { useState, useEffect } from 'react';
import Navigation from '../components/Navigation.jsx';

const MyWorkouts = () => {
  const [workouts, setWorkouts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [completionPercentage, setCompletionPercentage] = useState(0);

  useEffect(() => {
    fetchMyWorkouts();
  }, []);

  const fetchMyWorkouts = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('token');
      
      if (!token) {
        setError('No authentication token found');
        setLoading(false);
        return;
      }

      const response = await fetch('http://localhost:8081/api/workout/my-workouts', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      setWorkouts(data);
      
      // Calculate completion percentage
      if (data.length > 0) {
        const completedCount = data.filter(workout => workout.complete).length;
        const percentage = Math.round((completedCount / data.length) * 100);
        setCompletionPercentage(percentage);
      }
      
      setLoading(false);
    } catch (error) {
      console.error('Error fetching workouts:', error);
      setError('Failed to fetch your workout plan');
      setLoading(false);
    }
  };

  const markAsComplete = async (workoutId) => {
    try {
      const token = localStorage.getItem('token');
      
      const response = await fetch(`http://localhost:8081/api/workout/${workoutId}/complete`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      // Refresh the workouts list
      fetchMyWorkouts();
    } catch (error) {
      console.error('Error marking workout as complete:', error);
      setError('Failed to mark workout as complete');
    }
  };

  const getWorkoutIcon = (workoutType) => {
    const icons = {
      'CARDIO': '🏃‍♂️',
      'STRENGTH': '💪',
      'YOGA': '🧘‍♀️',
      'HIIT': '⚡',
      'PILATES': '🤸‍♀️',
      'RUNNING': '🏃‍♀️',
      'CYCLING': '🚴‍♂️',
      'SWIMMING': '🏊‍♂️',
      'BOXING': '🥊',
      'DANCE': '💃',
      'CROSSFIT': '🔥',
      'STRETCHING': '🤸‍♂️'
    };
    return icons[workoutType] || '🏋️';
  };

  const logout = () => {
    localStorage.removeItem('token');
    window.location.href = '/login';
  };

  if (loading) {
    return (
      <div>
        <Navigation onLogout={logout} />
        <div className="main-content">
          <div className="container">
            <div className="loading">Loading your workout plan...</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <Navigation onLogout={logout} />
      <div className="main-content">
        <div className="container">
          <div className="page-header fade-in-up">
            <h1 className="page-title">My Workout Plan</h1>
            <p className="page-subtitle">
              Track your progress and complete your fitness journey
            </p>
          </div>

          {/* Progress Section */}
          <div className="card fade-in-up" style={{ marginBottom: '2rem' }}>
            <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
              <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem', color: '#00d4ff' }}>
                {completionPercentage}% Complete
              </h2>
              <p style={{ color: '#a0a0a0', marginBottom: '1rem' }}>
                {workouts.filter(w => w.complete).length} of {workouts.length} workouts completed
              </p>
            </div>
            <div className="progress-bar">
              <div 
                className="progress-fill" 
                style={{ width: `${completionPercentage}%` }}
              ></div>
            </div>
          </div>

          {error && (
            <div className="card" style={{ 
              background: 'rgba(255, 107, 107, 0.1)', 
              borderColor: 'rgba(255, 107, 107, 0.3)',
              color: '#ff6b6b',
              marginBottom: '2rem'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span>❌</span>
                <span>{error}</span>
              </div>
            </div>
          )}

          {workouts.length === 0 && !error ? (
            <div className="empty-state fade-in-up">
              <div className="empty-state-icon">📋</div>
              <h3 className="empty-state-title">No Workouts in Your Plan</h3>
              <p className="empty-state-text">
                You haven't created a workout plan yet. Start by exploring available workouts 
                and creating your personalized fitness routine.
              </p>
              <div style={{ marginTop: '2rem' }}>
                <a href="/workouts/all" className="btn btn-primary">
                  🏋️ Explore Workouts
                </a>
              </div>
            </div>
          ) : (
            <div className="grid grid-2">
              {workouts.map((workout, index) => (
                <div 
                  key={workout.id} 
                  className={`workout-card fade-in-up ${workout.complete ? 'selected' : ''}`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="workout-icon">
                    {getWorkoutIcon(workout.workoutType)}
                  </div>
                  
                  <h3 className="workout-title">{workout.workoutType}</h3>
                  
                  <div className="workout-details">
                    <span>⏱️ {workout.duration} min</span>
                    <span>🔥 {workout.calories} cal</span>
                  </div>
                  
                  {workout.notes && (
                    <p className="workout-description">{workout.notes}</p>
                  )}
                  
                  <div style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'center',
                    marginTop: '1rem'
                  }}>
                    <div>
                      {workout.complete ? (
                        <span className="badge badge-success">
                          ✅ Completed
                        </span>
                      ) : (
                        <span className="badge badge-warning">
                          ⏳ Pending
                        </span>
                      )}
                    </div>
                    
                    {!workout.complete && (
                      <button 
                        onClick={() => markAsComplete(workout.id)}
                        className="btn btn-success"
                        style={{ fontSize: '0.8rem', padding: '0.5rem 1rem' }}
                      >
                        ✅ Mark as Done
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MyWorkouts;
