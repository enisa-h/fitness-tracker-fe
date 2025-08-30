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
  LinearProgress,
  Paper,
  Divider,
  IconButton,
  Avatar,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  ListItemSecondaryAction,
  Badge,
  Tooltip
} from "@mui/material";
import { 
  FitnessCenter, 
  Timer, 
  LocalFireDepartment, 
  CheckCircle,
  PlayArrow,
  Pause,
  TrendingUp,
  CalendarToday,
  Star,
  StarBorder,
  EmojiEvents,
  Schedule,
  Today,
  AccessTime
} from "@mui/icons-material";

// Import Material Kit 2 theme
import theme from "../theme";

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

// Calculate progress percentage
const calculateProgress = (workouts) => {
  if (!workouts || workouts.length === 0) return 0;
  const completed = workouts.filter(w => w.completed).length;
  return Math.round((completed / workouts.length) * 100);
};

// Get day of week for today
const getToday = () => {
  const days = ['SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'];
  return days[new Date().getDay()];
};

function WorkoutsMyPlanMK({ token }) {
  // State Management
  const [workouts, setWorkouts] = useState([]);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  const location = useLocation();

  // Fetch My Workouts
  const fetchWorkouts = async () => {
    setIsLoading(true);
    try {
      const res = await fetch("http://localhost:8081/api/workout/my-workouts", {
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
      setError("Failed to fetch your workout plan");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchWorkouts();
  }, [token]);

  // Mark workout as complete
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

  // Get today's workouts
  const getTodaysWorkouts = () => {
    const today = getToday();
    return workouts.filter(workout => 
      workout.daysOfWeek && workout.daysOfWeek.includes(today)
    );
  };

  // Get upcoming workouts
  const getUpcomingWorkouts = () => {
    const today = getToday();
    const days = ['SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'];
    const todayIndex = days.indexOf(today);
    
    return workouts.filter(workout => 
      workout.daysOfWeek && workout.daysOfWeek.some(day => {
        const dayIndex = days.indexOf(day);
        return dayIndex > todayIndex;
      })
    );
  };

  // Get completed workouts
  const getCompletedWorkouts = () => {
    return workouts.filter(workout => workout.completed);
  };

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
            Loading your workout plan...
          </Typography>
        </Box>
      </ThemeProvider>
    );
  }

  const progress = calculateProgress(workouts);
  const todaysWorkouts = getTodaysWorkouts();
  const upcomingWorkouts = getUpcomingWorkouts();
  const completedWorkouts = getCompletedWorkouts();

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
              My Workout Plan
            </Typography>
            <Typography variant="h6" color="white" sx={{ opacity: 0.8 }}>
              Track your progress and stay motivated
            </Typography>
          </Box>

          {/* Error Display */}
          {error && (
            <Alert severity="error" sx={{ mb: 3 }}>
              {error}
            </Alert>
          )}

          {/* Progress Overview Card */}
          <Card
            sx={{
              mb: 4,
              background: 'rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255, 255, 255, 0.2)'
            }}
          >
            <CardContent sx={{ p: 4 }}>
              <Box display="flex" alignItems="center" justifyContent="space-between" mb={3}>
                <Box>
                  <Typography variant="h4" color="white" sx={{ fontWeight: 600 }}>
                    {progress}%
                  </Typography>
                  <Typography variant="body1" color="white" sx={{ opacity: 0.8 }}>
                    Overall Progress
                  </Typography>
                </Box>
                <Avatar
                  sx={{
                    width: 80,
                    height: 80,
                    background: 'linear-gradient(45deg, #FFD700, #FFA500)',
                    color: 'black',
                    fontSize: '2rem'
                  }}
                >
                  <EmojiEvents />
                </Avatar>
              </Box>
              
              <LinearProgress
                variant="determinate"
                value={progress}
                sx={{
                  height: 12,
                  borderRadius: 6,
                  backgroundColor: 'rgba(255,255,255,0.2)',
                  '& .MuiLinearProgress-bar': {
                    background: 'linear-gradient(45deg, #FFD700, #FFA500)',
                    borderRadius: 6
                  }
                }}
              />
              
              <Box display="flex" justifyContent="space-between" mt={2}>
                <Typography variant="body2" color="white" sx={{ opacity: 0.8 }}>
                  {completedWorkouts.length} completed
                </Typography>
                <Typography variant="body2" color="white" sx={{ opacity: 0.8 }}>
                  {workouts.length - completedWorkouts.length} remaining
                </Typography>
              </Box>
            </CardContent>
          </Card>

          <Grid container spacing={3}>
            {/* Today's Workouts */}
            <Grid item xs={12} md={6}>
              <Card
                sx={{
                  height: '100%',
                  background: 'rgba(255, 255, 255, 0.1)',
                  backdropFilter: 'blur(10px)',
                  border: '1px solid rgba(255, 255, 255, 0.2)'
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <Box display="flex" alignItems="center" mb={3}>
                    <Today sx={{ color: 'white', mr: 1 }} />
                    <Typography variant="h5" color="white" sx={{ fontWeight: 600 }}>
                      Today's Workouts
                    </Typography>
                    <Chip
                      label={todaysWorkouts.length}
                      sx={{
                        ml: 'auto',
                        background: 'linear-gradient(45deg, #FFD700, #FFA500)',
                        color: 'black',
                        fontWeight: 600
                      }}
                    />
                  </Box>

                  {todaysWorkouts.length === 0 ? (
                    <Box textAlign="center" py={4}>
                      <Typography variant="body1" color="white" sx={{ opacity: 0.7 }}>
                        No workouts scheduled for today
                      </Typography>
                      <Typography variant="body2" color="white" sx={{ opacity: 0.5, mt: 1 }}>
                        Take a rest day or add some workouts to your plan!
                      </Typography>
                    </Box>
                  ) : (
                    <List>
                      {todaysWorkouts.map((workout, index) => (
                        <ListItem
                          key={workout.id}
                          sx={{
                            mb: 2,
                            background: 'rgba(255, 255, 255, 0.05)',
                            borderRadius: 2,
                            border: workout.completed ? '2px solid #4CAF50' : '1px solid rgba(255, 255, 255, 0.1)'
                          }}
                        >
                          <ListItemIcon>
                            <Typography variant="h5">
                              {getWorkoutIcon(workout.workoutType)}
                            </Typography>
                          </ListItemIcon>
                          <ListItemText
                            primary={
                              <Typography variant="h6" color="white" sx={{ fontWeight: 600 }}>
                                {workout.workoutType}
                              </Typography>
                            }
                            secondary={
                              <Box>
                                <Box display="flex" alignItems="center" mt={1}>
                                  <Timer sx={{ fontSize: 16, mr: 1, color: 'white', opacity: 0.7 }} />
                                  <Typography variant="body2" color="white" sx={{ opacity: 0.8 }}>
                                    {workout.duration} min
                                  </Typography>
                                  <LocalFireDepartment sx={{ fontSize: 16, ml: 2, mr: 1, color: 'white', opacity: 0.7 }} />
                                  <Typography variant="body2" color="white" sx={{ opacity: 0.8 }}>
                                    {workout.calories} cal
                                  </Typography>
                                </Box>
                                {workout.notes && (
                                  <Typography variant="body2" color="white" sx={{ opacity: 0.6, mt: 1, fontStyle: 'italic' }}>
                                    {workout.notes}
                                  </Typography>
                                )}
                              </Box>
                            }
                          />
                          <ListItemSecondaryAction>
                            {workout.completed ? (
                              <Chip
                                icon={<CheckCircle />}
                                label="Completed"
                                sx={{
                                  background: 'linear-gradient(45deg, #4CAF50, #45a049)',
                                  color: 'white',
                                  fontWeight: 600
                                }}
                              />
                            ) : (
                              <Button
                                variant="contained"
                                size="small"
                                onClick={() => markWorkoutComplete(workout)}
                                disabled={isLoading}
                                startIcon={<CheckCircle />}
                                sx={{
                                  background: 'linear-gradient(45deg, #FFD700, #FFA500)',
                                  color: 'black',
                                  fontWeight: 600,
                                  '&:hover': {
                                    background: 'linear-gradient(45deg, #FFA500, #FF8C00)',
                                  }
                                }}
                              >
                                Complete
                              </Button>
                            )}
                          </ListItemSecondaryAction>
                        </ListItem>
                      ))}
                    </List>
                  )}
                </CardContent>
              </Card>
            </Grid>

            {/* Upcoming Workouts */}
            <Grid item xs={12} md={6}>
              <Card
                sx={{
                  height: '100%',
                  background: 'rgba(255, 255, 255, 0.1)',
                  backdropFilter: 'blur(10px)',
                  border: '1px solid rgba(255, 255, 255, 0.2)'
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <Box display="flex" alignItems="center" mb={3}>
                    <Schedule sx={{ color: 'white', mr: 1 }} />
                    <Typography variant="h5" color="white" sx={{ fontWeight: 600 }}>
                      Upcoming Workouts
                    </Typography>
                    <Chip
                      label={upcomingWorkouts.length}
                      sx={{
                        ml: 'auto',
                        background: 'linear-gradient(45deg, #FFD700, #FFA500)',
                        color: 'black',
                        fontWeight: 600
                      }}
                    />
                  </Box>

                  {upcomingWorkouts.length === 0 ? (
                    <Box textAlign="center" py={4}>
                      <Typography variant="body1" color="white" sx={{ opacity: 0.7 }}>
                        No upcoming workouts scheduled
                      </Typography>
                      <Typography variant="body2" color="white" sx={{ opacity: 0.5, mt: 1 }}>
                        Add workouts to your plan to see them here!
                      </Typography>
                    </Box>
                  ) : (
                    <List>
                      {upcomingWorkouts.slice(0, 5).map((workout) => (
                        <ListItem
                          key={workout.id}
                          sx={{
                            mb: 2,
                            background: 'rgba(255, 255, 255, 0.05)',
                            borderRadius: 2,
                            border: '1px solid rgba(255, 255, 255, 0.1)'
                          }}
                        >
                          <ListItemIcon>
                            <Typography variant="h5">
                              {getWorkoutIcon(workout.workoutType)}
                            </Typography>
                          </ListItemIcon>
                          <ListItemText
                            primary={
                              <Typography variant="h6" color="white" sx={{ fontWeight: 600 }}>
                                {workout.workoutType}
                              </Typography>
                            }
                            secondary={
                              <Box>
                                <Box display="flex" alignItems="center" mt={1}>
                                  <Timer sx={{ fontSize: 16, mr: 1, color: 'white', opacity: 0.7 }} />
                                  <Typography variant="body2" color="white" sx={{ opacity: 0.8 }}>
                                    {workout.duration} min
                                  </Typography>
                                  <LocalFireDepartment sx={{ fontSize: 16, ml: 2, mr: 1, color: 'white', opacity: 0.7 }} />
                                  <Typography variant="body2" color="white" sx={{ opacity: 0.8 }}>
                                    {workout.calories} cal
                                  </Typography>
                                </Box>
                                <Box display="flex" alignItems="center" mt={1}>
                                  <CalendarToday sx={{ fontSize: 16, mr: 1, color: 'white', opacity: 0.7 }} />
                                  <Typography variant="body2" color="white" sx={{ opacity: 0.8 }}>
                                    {workout.daysOfWeek && workout.daysOfWeek
                                      .map(d => d.charAt(0) + d.slice(1).toLowerCase())
                                      .join(", ")}
                                  </Typography>
                                </Box>
                              </Box>
                            }
                          />
                        </ListItem>
                      ))}
                    </List>
                  )}
                </CardContent>
              </Card>
            </Grid>

            {/* All My Workouts */}
            <Grid item xs={12}>
              <Card
                sx={{
                  background: 'rgba(255, 255, 255, 0.1)',
                  backdropFilter: 'blur(10px)',
                  border: '1px solid rgba(255, 255, 255, 0.2)'
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <Box display="flex" alignItems="center" mb={3}>
                    <FitnessCenter sx={{ color: 'white', mr: 1 }} />
                    <Typography variant="h5" color="white" sx={{ fontWeight: 600 }}>
                      All My Workouts
                    </Typography>
                    <Chip
                      label={workouts.length}
                      sx={{
                        ml: 'auto',
                        background: 'linear-gradient(45deg, #FFD700, #FFA500)',
                        color: 'black',
                        fontWeight: 600
                      }}
                    />
                  </Box>

                  {workouts.length === 0 ? (
                    <Box textAlign="center" py={4}>
                      <Typography variant="body1" color="white" sx={{ opacity: 0.7 }}>
                        You haven't added any workouts to your plan yet
                      </Typography>
                      <Typography variant="body2" color="white" sx={{ opacity: 0.5, mt: 1 }}>
                        Go to "Create Plan" to add workouts to your routine!
                      </Typography>
                    </Box>
                  ) : (
                    <Grid container spacing={2}>
                      {workouts.map((workout) => (
                        <Grid item xs={12} sm={6} md={4} lg={3} key={workout.id}>
                          <Card
                            sx={{
                              height: '100%',
                              transition: 'all 0.3s ease-in-out',
                              background: workout.completed 
                                ? 'rgba(76, 175, 80, 0.2)' 
                                : 'rgba(255, 255, 255, 0.1)',
                              backdropFilter: 'blur(10px)',
                              border: workout.completed 
                                ? '2px solid #4CAF50' 
                                : '1px solid rgba(255, 255, 255, 0.2)',
                              '&:hover': {
                                transform: 'translateY(-4px)',
                                boxShadow: '0 8px 25px rgba(0,0,0,0.3)'
                              }
                            }}
                          >
                            <CardContent sx={{ p: 2 }}>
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
                                {workout.completed && (
                                  <CheckCircle sx={{ ml: 'auto', color: '#4CAF50' }} />
                                )}
                              </Box>

                              {/* Workout Details */}
                              <Box space={2} mb={2}>
                                <Box display="flex" alignItems="center" mb={1}>
                                  <Timer sx={{ fontSize: 14, mr: 1, color: 'white', opacity: 0.8 }} />
                                  <Typography
                                    variant="body2"
                                    sx={{
                                      color: 'white',
                                      opacity: 0.9
                                    }}
                                  >
                                    {workout.duration} min
                                  </Typography>
                                </Box>
                                <Box display="flex" alignItems="center" mb={1}>
                                  <LocalFireDepartment sx={{ fontSize: 14, mr: 1, color: 'white', opacity: 0.8 }} />
                                  <Typography
                                    variant="body2"
                                    sx={{
                                      color: 'white',
                                      opacity: 0.9
                                    }}
                                  >
                                    {workout.calories} cal
                                  </Typography>
                                </Box>
                                {workout.daysOfWeek && workout.daysOfWeek.length > 0 && (
                                  <Box display="flex" alignItems="center" mb={1}>
                                    <CalendarToday sx={{ fontSize: 14, mr: 1, color: 'white', opacity: 0.8 }} />
                                    <Typography
                                      variant="body2"
                                      sx={{
                                        color: 'white',
                                        opacity: 0.9
                                      }}
                                    >
                                      {workout.daysOfWeek
                                        .map(d => d.charAt(0) + d.slice(1).toLowerCase())
                                        .join(", ")}
                                    </Typography>
                                  </Box>
                                )}
                              </Box>

                              {/* Action Button */}
                              {!workout.completed && (
                                <Button
                                  fullWidth
                                  size="small"
                                  variant="contained"
                                  onClick={() => markWorkoutComplete(workout)}
                                  disabled={isLoading}
                                  startIcon={<CheckCircle />}
                                  sx={{
                                    background: 'linear-gradient(45deg, #FFD700, #FFA500)',
                                    color: 'black',
                                    fontWeight: 600,
                                    '&:hover': {
                                      background: 'linear-gradient(45deg, #FFA500, #FF8C00)',
                                    }
                                  }}
                                >
                                  Complete
                                </Button>
                              )}
                            </CardContent>
                          </Card>
                        </Grid>
                      ))}
                    </Grid>
                  )}
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </ThemeProvider>
  );
}

WorkoutsMyPlanMK.propTypes = {
  token: PropTypes.string.isRequired,
};

export default WorkoutsMyPlanMK;
