import { useEffect, useState } from "react";
import PropTypes from 'prop-types';
import { useLocation } from 'react-router-dom';

const WORKOUT_TYPES = ["CARDIO", "STRENGTH", "FLEXIBILITY", "BALANCE"];
const DAYS_OF_WEEK = ["MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY", "SATURDAY", "SUNDAY"];

function Workouts({ token }) {
  // State Management
  const [workouts, setWorkouts] = useState([]);
  const [form, setForm] = useState({
    workoutType: WORKOUT_TYPES[0],
    duration: "",
    calories: "",
    daysOfWeek: [],
    notes: ""
  });
  const [error, setError] = useState("");
  const [editId, setEditId] = useState(null);
  const [editForm, setEditForm] = useState({ ...form });
  const [isLoading, setIsLoading] = useState(false);

  const location = useLocation();

  // Fetch Workouts
  const fetchWorkouts = async () => {
    setIsLoading(true);
    try {
      const endpoint = location.pathname === '/workouts/my-plan' 
        ? "http://localhost:8081/api/workout/my-workouts" 
        : "http://localhost:8081/api/workout";
      const res = await fetch(endpoint, {
        headers: { "Authorization": `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setWorkouts(data);
        setError("");
      } else {
        setError(await res.text());
      }
    } catch (err) {
      setError("Failed to fetch workouts");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchWorkouts();
  }, [token, location.pathname]);

  // Form Handlers
  const handleFormChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (name === "daysOfWeek") {
      setForm(prev => ({
        ...prev,
        daysOfWeek: checked
          ? [...prev.daysOfWeek, value]
          : prev.daysOfWeek.filter(d => d !== value)
      }));
    } else {
      setForm(prev => ({
        ...prev,
        [name]: type === "number" ? (value === "" ? "" : Number(value)) : value
      }));
    }
  };

  const handleEditFormChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (name === "daysOfWeek") {
      setEditForm(prev => ({
        ...prev,
        daysOfWeek: checked
          ? [...prev.daysOfWeek, value]
          : prev.daysOfWeek.filter(d => d !== value)
      }));
    } else {
      setEditForm(prev => ({
        ...prev,
        [name]: type === "number" ? (value === "" ? "" : Number(value)) : value
      }));
    }
  };

  // CRUD Operations
  const createWorkout = async () => {
    setError("");
    if (!form.duration || !form.calories) {
      setError("Please fill in all required fields");
      return;
    }

    setIsLoading(true);
    try {
      const res = await fetch("http://localhost:8081/api/workout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(form)
      });

      if (res.ok) {
        setForm({
          workoutType: WORKOUT_TYPES[0],
          duration: "",
          calories: "",
          daysOfWeek: [],
          notes: ""
        });
        fetchWorkouts();
      } else {
        setError(await res.text());
      }
    } catch (err) {
      setError("Failed to create workout");
    } finally {
      setIsLoading(false);
    }
  };

  const deleteWorkout = async (id) => {
    if (!window.confirm("Are you sure you want to delete this workout?")) {
      return;
    }

    setIsLoading(true);
    try {
      const res = await fetch(`http://localhost:8081/api/workout/${id}`, {
        method: "DELETE",
        headers: { "Authorization": `Bearer ${token}` }
      });

      if (res.ok) {
        fetchWorkouts();
      } else {
        setError(await res.text());
      }
    } catch (err) {
      setError("Failed to delete workout");
    } finally {
      setIsLoading(false);
    }
  };

  const markWorkoutComplete = async (workout) => {
    setError("");
    setIsLoading(true);
    try {
      const res = await fetch(`http://localhost:8081/api/workout/${workout.id}/complete`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({
          completedAt: new Date().toISOString()
        })
      });
      
      if (res.ok) {
        fetchWorkouts();
        // Show success message
        const successMessage = document.createElement('div');
        successMessage.className = 'workout-success-message';
        successMessage.textContent = 'Workout completed! 🎉';
        document.body.appendChild(successMessage);
        setTimeout(() => successMessage.remove(), 3000);
      } else {
        setError("Failed to mark workout as complete");
      }
    } catch (error) {
      setError("Network error: Failed to mark workout as complete");
    } finally {
      setIsLoading(false);
    }
  };

  const startEdit = (workout) => {
    setEditId(workout.id);
    setEditForm({
      workoutType: workout.workoutType || WORKOUT_TYPES[0],
      duration: workout.duration || "",
      calories: workout.calories || "",
      daysOfWeek: workout.daysOfWeek ? [...workout.daysOfWeek] : [],
      notes: workout.notes || ""
    });
  };

  const cancelEdit = () => {
    setEditId(null);
    setEditForm({ ...form });
    setError("");
  };

  const updateWorkout = async () => {
    setError("");
    if (!editForm.duration || !editForm.calories) {
      setError("Please fill in all required fields");
      return;
    }

    setIsLoading(true);
    try {
      const res = await fetch(`http://localhost:8081/api/workout/${editId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(editForm)
      });

      if (res.ok) {
        cancelEdit();
        fetchWorkouts();
      } else {
        setError(await res.text());
      }
    } catch (err) {
      setError("Failed to update workout");
    } finally {
      setIsLoading(false);
    }
  };

  // Render Helper Functions
  const renderDayCheckbox = (day, isEdit = false) => (
    <label key={day} className="day-checkbox-label">
      <input
        type="checkbox"
        name="daysOfWeek"
        value={day}
        checked={isEdit ? editForm.daysOfWeek.includes(day) : form.daysOfWeek.includes(day)}
        onChange={isEdit ? handleEditFormChange : handleFormChange}
      />
      <span className="checkbox-custom"></span>
      <span>{day.charAt(0) + day.slice(1).toLowerCase()}</span>
    </label>
  );

  if (isLoading && !workouts.length) {
    return <div className="workouts-loading">Loading workouts...</div>;
  }

  return (
    <div className="workouts-container">
      <h2 className="workouts-title">
        {location.pathname === '/workouts/my-plan' ? "My Workout Plan" : "All Workouts"}
      </h2>
      {error && <p className="workouts-error">{error}</p>}
      
      {location.pathname !== '/workouts/my-plan' && (
        <div className="workouts-form">
          <select
            name="workoutType"
            className="workouts-select"
            value={form.workoutType}
            onChange={handleFormChange}
          >
            {WORKOUT_TYPES.map(t => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
          
          <input
            name="duration"
            type="number"
            placeholder="Duration (min)"
            className="workouts-input"
            value={form.duration}
            onChange={handleFormChange}
          />
          
          <input
            name="calories"
            type="number"
            placeholder="Calories"
            className="workouts-input"
            value={form.calories}
            onChange={handleFormChange}
          />
          
          <div className="workouts-days">
            {DAYS_OF_WEEK.map(day => renderDayCheckbox(day))}
          </div>
          
          <input
            name="notes"
            placeholder="Notes"
            className="workouts-input"
            value={form.notes}
            onChange={handleFormChange}
          />
          
          <button 
            className="auth-button" 
            onClick={createWorkout}
            disabled={isLoading}
          >
            {isLoading ? "Adding..." : "Add Workout"}
          </button>
        </div>
      )}

      <ul className="workouts-list">
        {workouts.map(workout => (
          <li key={workout.id} className="workout-item">
            {editId === workout.id ? (
              <div className="edit-form">
                <select
                  name="workoutType"
                  className="workouts-select"
                  value={editForm.workoutType}
                  onChange={handleEditFormChange}
                >
                  {WORKOUT_TYPES.map(t => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
                
                <input
                  name="duration"
                  type="number"
                  className="workouts-input"
                  value={editForm.duration}
                  onChange={handleEditFormChange}
                />
                
                <input
                  name="calories"
                  type="number"
                  className="workouts-input"
                  value={editForm.calories}
                  onChange={handleEditFormChange}
                />
                
                <div className="workouts-days">
                  {DAYS_OF_WEEK.map(day => renderDayCheckbox(day, true))}
                </div>
                
                <input
                  name="notes"
                  className="workouts-input"
                  value={editForm.notes}
                  onChange={handleEditFormChange}
                />
                
                <div className="workout-buttons">
                  <button 
                    className="auth-button" 
                    onClick={updateWorkout}
                    disabled={isLoading}
                  >
                    {isLoading ? "Saving..." : "Save"}
                  </button>
                  <button 
                    className="auth-button" 
                    onClick={cancelEdit}
                    disabled={isLoading}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div className="workout-content">
                <span className="workout-type">{workout.workoutType}</span>
                <p className="workout-detail">
                  Duration: {workout.duration} min | Calories: {workout.calories}
                </p>
                <p className="workout-detail">
                  Days: {workout.daysOfWeek && workout.daysOfWeek
                    .map(d => d.charAt(0) + d.slice(1).toLowerCase())
                    .join(", ")}
                </p>
                {workout.notes && (
                  <p className="workout-detail">Notes: {workout.notes}</p>
                )}
                <div className="workout-buttons">
                  {location.pathname !== '/workouts/my-plan' && (
                    <button 
                      className="auth-button" 
                      onClick={() => startEdit(workout)}
                      disabled={isLoading}
                    >
                      Edit
                    </button>
                  )}
                  {location.pathname !== '/workouts/my-plan' && (
                    <button 
                      className="auth-button" 
                      onClick={() => deleteWorkout(workout.id)}
                      disabled={isLoading}
                    >
                      Delete
                    </button>
                  )}
                  <button 
                    className="workout-done-button" 
                    onClick={() => markWorkoutComplete(workout)}
                    disabled={isLoading}
                  >
                    Done ✓
                  </button>
                </div>
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

Workouts.propTypes = {
  token: PropTypes.string.isRequired,
};

export default Workouts;