import { useEffect, useState } from "react";
import PropTypes from 'prop-types';
import { useLocation } from 'react-router-dom';
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import { 
  Container, 
  Grid, 
  Card, 
  CardContent, 
  Typography, 
  Button, 
  Box, 
  Chip, 
  Alert, 
  CircularProgress,
  Checkbox,
  FormControlLabel,
  Paper,
  Divider,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Fab,
  Snackbar
} from "@mui/material";
import { 
  FitnessCenter, 
  Timer, 
  LocalFireDepartment, 
  CheckCircle,
  Add,
  Edit,
  Delete,
  Save,
  Cancel,
  Close,
  TrendingUp
} from "@mui/icons-material";

// Import Material Kit 2 theme
import theme from "../theme";

const WORKOUT_TYPES = ["CARDIO", "STRENGTH", "FLEXIBILITY", "BALANCE"];
const DAYS_OF_WEEK = ["MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY", "SATURDAY", "SUNDAY"];

// Workout type icons mapping
const workoutIcons = {
  "CARDIO": "🏃‍♂️",
  "STRENGTH": "💪",
  "FLEXIBILITY": "🧘‍♀️",
  "BALANCE": "🤸‍♀️",
  "default": "🏋️‍♀️"
};

// Get icon for workout type
const getWorkoutIcon = (workoutType) => {
  return workoutIcons[workoutType] || workoutIcons.default;
};

function WorkoutsAllMK({ token }) {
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
  const [openDialog, setOpenDialog] = useState(false);
  const [openEditDialog, setOpenEditDialog] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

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
        setOpenDialog(false);
        fetchWorkouts();
        setSuccessMessage("Workout created successfully! 🎉");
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
        setSuccessMessage("Workout deleted successfully! 🗑️");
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
        setSuccessMessage("Workout completed! 🎉");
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
    setOpenEditDialog(true);
  };

  const cancelEdit = () => {
    setEditId(null);
    setEditForm({ ...form });
    setError("");
    setOpenEditDialog(false);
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
        setSuccessMessage("Workout updated successfully! ✏️");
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
    <FormControlLabel
      key={day}
      control={
        <Checkbox
          name="daysOfWeek"
          value={day}
          checked={isEdit ? editForm.daysOfWeek.includes(day) : form.daysOfWeek.includes(day)}
          onChange={isEdit ? handleEditFormChange : handleFormChange}
          sx={{ color: 'primary.main' }}
        />
      }
      label={day.charAt(0) + day.slice(1).toLowerCase()}
      sx={{ color: 'text.secondary' }}
    />
  );

  if (isLoading && !workouts.length) {
    return (
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Box
          sx={{
            minHeight: '100vh',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center'
          }}
        >
          <CircularProgress sx={{ color: 'white' }} />
          <Typography variant="h6" color="white" sx={{ ml: 2 }}>
            Loading workouts...
          </Typography>
        </Box>
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box
        sx={{
          minHeight: '100vh',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          py: 4
        }}
      >
        <Container maxWidth="lg">
          {/* Header Section */}
          <Box textAlign="center" mb={4}>
            <Typography
              variant="h2"
              component="h1"
              sx={{
                fontWeight: 700,
                background: 'linear-gradient(45deg, #FFD700, #FFA500)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                mb: 2
              }}
            >
              All Workouts
            </Typography>
            <Typography variant="h6" color="white" sx={{ opacity: 0.8 }}>
              Manage and track your fitness routines
            </Typography>
          </Box>

          {/* Error Display */}
          {error && (
            <Alert severity="error" sx={{ mb: 3 }}>
              {error}
            </Alert>
          )}

          {/* Add Workout FAB */}
          <Fab
            color="primary"
            aria-label="add workout"
            onClick={() => setOpenDialog(true)}
            sx={{
              position: 'fixed',
              bottom: 16,
              right: 16,
              background: 'linear-gradient(45deg, #FFD700, #FFA500)',
              color: 'black',
              '&:hover': {
                background: 'linear-gradient(45deg, #FFA500, #FF8C00)',
              }
            }}
          >
            <Add />
          </Fab>

          {/* Workouts Grid */}
          <Grid container spacing={3}>
            {workouts.map(workout => (
              <Grid item xs={12} sm={6} md={4} lg={3} key={workout.id}>
                <Card
                  sx={{
                    height: '100%',
                    transition: 'all 0.3s ease-in-out',
                    background: 'rgba(255, 255, 255, 0.1)',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    '&:hover': {
                      transform: 'translateY(-8px)',
                      boxShadow: '0 8px 25px rgba(0,0,0,0.3)'
                    }
                  }}
                >
                  <CardContent sx={{ p: 3 }}>
                    {/* Workout Icon and Title */}
                    <Box display="flex" alignItems="center" mb={2}>
                      <Typography variant="h4" sx={{ mr: 1 }}>
                        {getWorkoutIcon(workout.workoutType)}
                      </Typography>
                      <Typography
                        variant="h6"
                        component="h3"
                        sx={{
                          fontWeight: 600,
                          color: 'white'
                        }}
                      >
                        {workout.workoutType}
                      </Typography>
                    </Box>

                    {/* Workout Details */}
                    <Box space={2} mb={3}>
                      <Box display="flex" alignItems="center" mb={1}>
                        <Timer sx={{ fontSize: 16, mr: 1, color: 'white', opacity: 0.8 }} />
                        <Typography
                          variant="body2"
                          sx={{
                            color: 'white',
                            opacity: 0.9
                          }}
                        >
                          {workout.duration} minutes
                        </Typography>
                      </Box>
                      <Box display="flex" alignItems="center" mb={1}>
                        <LocalFireDepartment sx={{ fontSize: 16, mr: 1, color: 'white', opacity: 0.8 }} />
                        <Typography
                          variant="body2"
                          sx={{
                            color: 'white',
                            opacity: 0.9
                          }}
                        >
                          {workout.calories} calories
                        </Typography>
                      </Box>
                      {workout.daysOfWeek && workout.daysOfWeek.length > 0 && (
                        <Box mb={1}>
                          <Typography
                            variant="body2"
                            sx={{
                              color: 'white',
                              opacity: 0.9
                            }}
                          >
                            Days: {workout.daysOfWeek
                              .map(d => d.charAt(0) + d.slice(1).toLowerCase())
                              .join(", ")}
                          </Typography>
                        </Box>
                      )}
                      {workout.notes && (
                        <>
                          <Divider sx={{ my: 1, opacity: 0.3 }} />
                          <Typography
                            variant="body2"
                            sx={{
                              color: 'white',
                              opacity: 0.8,
                              fontStyle: 'italic'
                            }}
                          >
                            {workout.notes}
                          </Typography>
                        </>
                      )}
                    </Box>

                    {/* Action Buttons */}
                    <Box display="flex" gap={1} flexWrap="wrap">
                      <IconButton
                        size="small"
                        onClick={() => startEdit(workout)}
                        sx={{
                          color: 'white',
                          '&:hover': { backgroundColor: 'rgba(255,255,255,0.1)' }
                        }}
                      >
                        <Edit />
                      </IconButton>
                      <IconButton
                        size="small"
                        onClick={() => deleteWorkout(workout.id)}
                        sx={{
                          color: 'white',
                          '&:hover': { backgroundColor: 'rgba(255,255,255,0.1)' }
                        }}
                      >
                        <Delete />
                      </IconButton>
                      <Button
                        size="small"
                        variant="contained"
                        onClick={() => markWorkoutComplete(workout)}
                        disabled={isLoading}
                        startIcon={<CheckCircle />}
                        sx={{
                          background: 'linear-gradient(45deg, #4CAF50, #45a049)',
                          color: 'white',
                          '&:hover': {
                            background: 'linear-gradient(45deg, #45a049, #3d8b40)',
                          }
                        }}
                      >
                        Done
                      </Button>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>

          {/* Add Workout Dialog */}
          <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="sm" fullWidth>
            <DialogTitle sx={{ background: 'linear-gradient(45deg, #667eea, #764ba2)', color: 'white' }}>
              Add New Workout
            </DialogTitle>
            <DialogContent sx={{ pt: 3 }}>
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <FormControl fullWidth>
                    <InputLabel>Workout Type</InputLabel>
                    <Select
                      name="workoutType"
                      value={form.workoutType}
                      onChange={handleFormChange}
                      label="Workout Type"
                    >
                      {WORKOUT_TYPES.map(t => (
                        <MenuItem key={t} value={t}>{t}</MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={6}>
                  <TextField
                    name="duration"
                    type="number"
                    label="Duration (minutes)"
                    fullWidth
                    value={form.duration}
                    onChange={handleFormChange}
                  />
                </Grid>
                <Grid item xs={6}>
                  <TextField
                    name="calories"
                    type="number"
                    label="Calories"
                    fullWidth
                    value={form.calories}
                    onChange={handleFormChange}
                  />
                </Grid>
                <Grid item xs={12}>
                  <Typography variant="subtitle2" sx={{ mb: 1 }}>
                    Days of Week:
                  </Typography>
                  <Box display="flex" flexWrap="wrap" gap={1}>
                    {DAYS_OF_WEEK.map(day => renderDayCheckbox(day))}
                  </Box>
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    name="notes"
                    label="Notes"
                    fullWidth
                    multiline
                    rows={3}
                    value={form.notes}
                    onChange={handleFormChange}
                  />
                </Grid>
              </Grid>
            </DialogContent>
            <DialogActions>
              <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
              <Button
                onClick={createWorkout}
                disabled={isLoading}
                variant="contained"
                sx={{
                  background: 'linear-gradient(45deg, #FFD700, #FFA500)',
                  color: 'black',
                  '&:hover': {
                    background: 'linear-gradient(45deg, #FFA500, #FF8C00)',
                  }
                }}
              >
                {isLoading ? "Adding..." : "Add Workout"}
              </Button>
            </DialogActions>
          </Dialog>

          {/* Edit Workout Dialog */}
          <Dialog open={openEditDialog} onClose={cancelEdit} maxWidth="sm" fullWidth>
            <DialogTitle sx={{ background: 'linear-gradient(45deg, #667eea, #764ba2)', color: 'white' }}>
              Edit Workout
            </DialogTitle>
            <DialogContent sx={{ pt: 3 }}>
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <FormControl fullWidth>
                    <InputLabel>Workout Type</InputLabel>
                    <Select
                      name="workoutType"
                      value={editForm.workoutType}
                      onChange={handleEditFormChange}
                      label="Workout Type"
                    >
                      {WORKOUT_TYPES.map(t => (
                        <MenuItem key={t} value={t}>{t}</MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={6}>
                  <TextField
                    name="duration"
                    type="number"
                    label="Duration (minutes)"
                    fullWidth
                    value={editForm.duration}
                    onChange={handleEditFormChange}
                  />
                </Grid>
                <Grid item xs={6}>
                  <TextField
                    name="calories"
                    type="number"
                    label="Calories"
                    fullWidth
                    value={editForm.calories}
                    onChange={handleEditFormChange}
                  />
                </Grid>
                <Grid item xs={12}>
                  <Typography variant="subtitle2" sx={{ mb: 1 }}>
                    Days of Week:
                  </Typography>
                  <Box display="flex" flexWrap="wrap" gap={1}>
                    {DAYS_OF_WEEK.map(day => renderDayCheckbox(day, true))}
                  </Box>
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    name="notes"
                    label="Notes"
                    fullWidth
                    multiline
                    rows={3}
                    value={editForm.notes}
                    onChange={handleEditFormChange}
                  />
                </Grid>
              </Grid>
            </DialogContent>
            <DialogActions>
              <Button onClick={cancelEdit}>Cancel</Button>
              <Button
                onClick={updateWorkout}
                disabled={isLoading}
                variant="contained"
                sx={{
                  background: 'linear-gradient(45deg, #FFD700, #FFA500)',
                  color: 'black',
                  '&:hover': {
                    background: 'linear-gradient(45deg, #FFA500, #FF8C00)',
                  }
                }}
              >
                {isLoading ? "Saving..." : "Save Changes"}
              </Button>
            </DialogActions>
          </Dialog>

          {/* Success Snackbar */}
          <Snackbar
            open={!!successMessage}
            autoHideDuration={3000}
            onClose={() => setSuccessMessage("")}
            message={successMessage}
          />
        </Container>
      </Box>
    </ThemeProvider>
  );
}

WorkoutsAllMK.propTypes = {
  token: PropTypes.string.isRequired,
};

export default WorkoutsAllMK;
