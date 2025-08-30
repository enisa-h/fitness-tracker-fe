import { useState, useEffect } from "react";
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
  Divider
} from "@mui/material";
import { 
  FitnessCenter, 
  Timer, 
  LocalFireDepartment, 
  CheckCircle,
  Save,
  Refresh
} from "@mui/icons-material";

// Import Material Kit 2 theme
import theme from "../theme";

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

function CreateWorkoutPlanMK() {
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
              Create Your Workout Plan
            </Typography>
            <Typography variant="h6" color="white" sx={{ opacity: 0.8 }}>
              Select workouts to build your personalized fitness routine
            </Typography>
          </Box>

          {/* Message Display */}
          {message && (
            <Alert
              severity={message.includes('✅') ? 'success' : 'error'}
              sx={{ mb: 3 }}
              action={
                message.includes('Authentication') && (
                  <Button color="inherit" size="small" onClick={logout}>
                    Logout & Relogin
                  </Button>
                )
              }
            >
              {message}
            </Alert>
          )}

          {/* Workouts Grid */}
          <form onSubmit={handleSubmit}>
            <Grid container spacing={3}>
              {isLoading ? (
                <Grid item xs={12}>
                  <Box display="flex" justifyContent="center" alignItems="center" py={8}>
                    <CircularProgress sx={{ color: 'white' }} />
                    <Typography variant="h6" color="white" sx={{ ml: 2 }}>
                      Loading workouts...
                    </Typography>
                  </Box>
                </Grid>
              ) : (
                workouts.map(workout => (
                  <Grid item xs={12} sm={6} md={4} lg={3} key={workout.id}>
                    <Card
                      sx={{
                        height: '100%',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease-in-out',
                        transform: selectedWorkouts.includes(workout.id) ? 'scale(1.05)' : 'scale(1)',
                        background: selectedWorkouts.includes(workout.id)
                          ? 'linear-gradient(135deg, #FFD700, #FFA500)'
                          : 'rgba(255, 255, 255, 0.1)',
                        backdropFilter: 'blur(10px)',
                        border: selectedWorkouts.includes(workout.id)
                          ? '2px solid #FFD700'
                          : '1px solid rgba(255, 255, 255, 0.2)',
                        '&:hover': {
                          transform: selectedWorkouts.includes(workout.id) ? 'scale(1.05)' : 'scale(1.02)',
                          boxShadow: '0 8px 25px rgba(0,0,0,0.3)'
                        }
                      }}
                      onClick={() => handleWorkoutToggle(workout.id)}
                    >
                      <CardContent sx={{ p: 3 }}>
                        {/* Selection Checkbox */}
                        <Box display="flex" justifyContent="flex-end" mb={1}>
                          <Checkbox
                            checked={selectedWorkouts.includes(workout.id)}
                            icon={<CheckCircle sx={{ color: 'rgba(255,255,255,0.5)' }} />}
                            checkedIcon={<CheckCircle sx={{ color: 'white' }} />}
                            sx={{ color: 'white' }}
                          />
                        </Box>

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
                              color: selectedWorkouts.includes(workout.id) ? 'black' : 'white'
                            }}
                          >
                            {workout.workoutType}
                          </Typography>
                        </Box>

                        {/* Workout Details */}
                        <Box space={2}>
                          <Box display="flex" alignItems="center" mb={1}>
                            <Timer sx={{ fontSize: 16, mr: 1, opacity: 0.8 }} />
                            <Typography
                              variant="body2"
                              sx={{
                                color: selectedWorkouts.includes(workout.id) ? 'black' : 'white',
                                opacity: 0.9
                              }}
                            >
                              {workout.duration} minutes
                            </Typography>
                          </Box>
                          <Box display="flex" alignItems="center" mb={2}>
                            <LocalFireDepartment sx={{ fontSize: 16, mr: 1, opacity: 0.8 }} />
                            <Typography
                              variant="body2"
                              sx={{
                                color: selectedWorkouts.includes(workout.id) ? 'black' : 'white',
                                opacity: 0.9
                              }}
                            >
                              {workout.calories} calories
                            </Typography>
                          </Box>
                          {workout.notes && (
                            <>
                              <Divider sx={{ my: 1, opacity: 0.3 }} />
                              <Typography
                                variant="body2"
                                sx={{
                                  color: selectedWorkouts.includes(workout.id) ? 'black' : 'white',
                                  opacity: 0.8,
                                  fontStyle: 'italic'
                                }}
                              >
                                {workout.notes}
                              </Typography>
                            </>
                          )}
                        </Box>
                      </CardContent>
                    </Card>
                  </Grid>
                ))
              )}
            </Grid>

            {/* Footer Actions */}
            <Paper
              sx={{
                mt: 4,
                p: 3,
                background: 'rgba(255, 255, 255, 0.1)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.2)'
              }}
            >
              <Box display="flex" flexDirection={{ xs: 'column', sm: 'row' }} alignItems="center" justifyContent="space-between">
                <Box display="flex" alignItems="center" mb={{ xs: 2, sm: 0 }}>
                  <FitnessCenter sx={{ mr: 1, color: 'white' }} />
                  <Typography variant="h6" color="white" sx={{ mr: 2 }}>
                    Selected: {selectedWorkouts.length} workout{selectedWorkouts.length !== 1 ? 's' : ''}
                  </Typography>
                  {selectedWorkouts.length > 0 && (
                    <Chip
                      label={`Estimated: ${selectedWorkouts.length * 30} min`}
                      color="warning"
                      variant="outlined"
                    />
                  )}
                </Box>
                
                <Button
                  type="submit"
                  variant="contained"
                  size="large"
                  disabled={isLoading || selectedWorkouts.length === 0}
                  startIcon={isLoading ? <CircularProgress size={20} /> : <Save />}
                  sx={{
                    background: 'linear-gradient(45deg, #FFD700, #FFA500)',
                    color: 'black',
                    fontWeight: 600,
                    px: 4,
                    py: 1.5,
                    '&:hover': {
                      background: 'linear-gradient(45deg, #FFA500, #FF8C00)',
                    },
                    '&:disabled': {
                      background: 'rgba(255,255,255,0.3)',
                      color: 'rgba(255,255,255,0.5)'
                    }
                  }}
                >
                  {isLoading ? 'Saving...' : 'Save to My Plan'}
                </Button>
              </Box>
            </Paper>
          </form>
        </Container>
      </Box>
    </ThemeProvider>
  );
}

export default CreateWorkoutPlanMK;
