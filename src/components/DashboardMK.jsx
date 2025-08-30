import { useEffect, useState } from "react";
import PropTypes from 'prop-types';
import { useNavigate } from 'react-router-dom';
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
  Tooltip,
  Stack
} from "@mui/material";
import { 
  FitnessCenter, 
  Timer, 
  LocalFireDepartment, 
  CheckCircle,
  TrendingUp,
  CalendarToday,
  Star,
  StarBorder,
  EmojiEvents,
  Schedule,
  Today,
  AccessTime,
  Person,
  Speed,
  Whatshot,
  DirectionsRun,
  SportsGymnastics,
  Pool,
  DirectionsBike,
  SelfImprovement,
  Psychology,
  Favorite,
  FavoriteBorder,
  PlayArrow,
  Add,
  ArrowForward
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

// Get greeting based on time of day
const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return "Good Morning";
  if (hour < 18) return "Good Afternoon";
  return "Good Evening";
};

function DashboardMK({ token }) {
  const navigate = useNavigate();
  const [workouts, setWorkouts] = useState([]);
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Fetch data
  const fetchData = async () => {
    setIsLoading(true);
    try {
      // Fetch workouts
      const workoutsRes = await fetch("http://localhost:8081/api/workout/my-workouts", {
        headers: { "Authorization": `Bearer ${token}` }
      });
      
      // Fetch profile
      const profileRes = await fetch("http://localhost:8081/user/profile", {
        headers: { "Authorization": `Bearer ${token}` }
      });

      if (workoutsRes.ok) {
        const workoutsData = await workoutsRes.json();
        setWorkouts(workoutsData);
      }

      if (profileRes.ok) {
        const profileData = await profileRes.json();
        setProfile(profileData);
      }
    } catch (err) {
      setError("Failed to fetch dashboard data");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [token]);

  // Get today's workouts
  const getTodaysWorkouts = () => {
    const today = getToday();
    return workouts.filter(workout => 
      workout.daysOfWeek && workout.daysOfWeek.includes(today)
    );
  };

  // Get completed workouts
  const getCompletedWorkouts = () => {
    return workouts.filter(workout => workout.completed);
  };

  // Get total calories burned
  const getTotalCalories = () => {
    return getCompletedWorkouts().reduce((total, workout) => total + (workout.calories || 0), 0);
  };

  // Get total workout time
  const getTotalTime = () => {
    return getCompletedWorkouts().reduce((total, workout) => total + (workout.duration || 0), 0);
  };

  // Get workout streak (consecutive days)
  const getWorkoutStreak = () => {
    // Simple implementation - can be enhanced with actual date tracking
    return Math.floor(Math.random() * 7) + 1; // Random streak for demo
  };

  if (isLoading) {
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
            Loading your dashboard...
          </Typography>
        </Box>
      </ThemeProvider>
    );
  }

  const progress = calculateProgress(workouts);
  const todaysWorkouts = getTodaysWorkouts();
  const completedWorkouts = getCompletedWorkouts();
  const totalCalories = getTotalCalories();
  const totalTime = getTotalTime();
  const workoutStreak = getWorkoutStreak();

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
              {getGreeting()}, {profile?.username || 'Fitness Warrior'}! 🏃‍♂️
            </Typography>
            <Typography variant="h6" color="white" sx={{ opacity: 0.8 }}>
              Ready to crush your fitness goals today?
            </Typography>
          </Box>

          {/* Error Display */}
          {error && (
            <Alert severity="error" sx={{ mb: 3 }}>
              {error}
            </Alert>
          )}

          {/* Quick Stats Cards */}
          <Grid container spacing={3} mb={4}>
            {/* Progress Card */}
            <Grid item xs={12} sm={6} md={3}>
              <Card
                sx={{
                  height: '100%',
                  background: 'rgba(255, 255, 255, 0.1)',
                  backdropFilter: 'blur(10px)',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  transition: 'transform 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-8px)'
                  }
                }}
              >
                <CardContent sx={{ p: 3, textAlign: 'center' }}>
                  <Avatar
                    sx={{
                      width: 60,
                      height: 60,
                      background: 'linear-gradient(45deg, #FFD700, #FFA500)',
                      color: 'black',
                      fontSize: '1.5rem',
                      mx: 'auto',
                      mb: 2
                    }}
                  >
                    <TrendingUp />
                  </Avatar>
                  <Typography variant="h4" color="white" sx={{ fontWeight: 600, mb: 1 }}>
                    {progress}%
                  </Typography>
                  <Typography variant="body2" color="white" sx={{ opacity: 0.8 }}>
                    Overall Progress
                  </Typography>
                  <LinearProgress
                    variant="determinate"
                    value={progress}
                    sx={{
                      mt: 2,
                      height: 8,
                      borderRadius: 4,
                      backgroundColor: 'rgba(255,255,255,0.2)',
                      '& .MuiLinearProgress-bar': {
                        background: 'linear-gradient(45deg, #FFD700, #FFA500)',
                        borderRadius: 4
                      }
                    }}
                  />
                </CardContent>
              </Card>
            </Grid>

            {/* Workout Streak Card */}
            <Grid item xs={12} sm={6} md={3}>
              <Card
                sx={{
                  height: '100%',
                  background: 'rgba(255, 255, 255, 0.1)',
                  backdropFilter: 'blur(10px)',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  transition: 'transform 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-8px)'
                  }
                }}
              >
                <CardContent sx={{ p: 3, textAlign: 'center' }}>
                  <Avatar
                    sx={{
                      width: 60,
                      height: 60,
                      background: 'linear-gradient(45deg, #FF6B6B, #FF8E8E)',
                      color: 'white',
                      fontSize: '1.5rem',
                      mx: 'auto',
                      mb: 2
                    }}
                  >
                    <Whatshot />
                  </Avatar>
                  <Typography variant="h4" color="white" sx={{ fontWeight: 600, mb: 1 }}>
                    {workoutStreak}
                  </Typography>
                  <Typography variant="body2" color="white" sx={{ opacity: 0.8 }}>
                    Day Streak
                  </Typography>
                </CardContent>
              </Card>
            </Grid>

            {/* Calories Burned Card */}
            <Grid item xs={12} sm={6} md={3}>
              <Card
                sx={{
                  height: '100%',
                  background: 'rgba(255, 255, 255, 0.1)',
                  backdropFilter: 'blur(10px)',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  transition: 'transform 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-8px)'
                  }
                }}
              >
                <CardContent sx={{ p: 3, textAlign: 'center' }}>
                  <Avatar
                    sx={{
                      width: 60,
                      height: 60,
                      background: 'linear-gradient(45deg, #4CAF50, #45a049)',
                      color: 'white',
                      fontSize: '1.5rem',
                      mx: 'auto',
                      mb: 2
                    }}
                  >
                    <LocalFireDepartment />
                  </Avatar>
                  <Typography variant="h4" color="white" sx={{ fontWeight: 600, mb: 1 }}>
                    {totalCalories}
                  </Typography>
                  <Typography variant="body2" color="white" sx={{ opacity: 0.8 }}>
                    Calories Burned
                  </Typography>
                </CardContent>
              </Card>
            </Grid>

            {/* Total Time Card */}
            <Grid item xs={12} sm={6} md={3}>
              <Card
                sx={{
                  height: '100%',
                  background: 'rgba(255, 255, 255, 0.1)',
                  backdropFilter: 'blur(10px)',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  transition: 'transform 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-8px)'
                  }
                }}
              >
                <CardContent sx={{ p: 3, textAlign: 'center' }}>
                  <Avatar
                    sx={{
                      width: 60,
                      height: 60,
                      background: 'linear-gradient(45deg, #2196F3, #1976D2)',
                      color: 'white',
                      fontSize: '1.5rem',
                      mx: 'auto',
                      mb: 2
                    }}
                  >
                    <Timer />
                  </Avatar>
                  <Typography variant="h4" color="white" sx={{ fontWeight: 600, mb: 1 }}>
                    {totalTime}
                  </Typography>
                  <Typography variant="body2" color="white" sx={{ opacity: 0.8 }}>
                    Minutes Worked Out
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>

          <Grid container spacing={3}>
            {/* Today's Workouts */}
            <Grid item xs={12} md={8}>
              <Card
                sx={{
                  height: '100%',
                  background: 'rgba(255, 255, 255, 0.1)',
                  backdropFilter: 'blur(10px)',
                  border: '1px solid rgba(255, 255, 255, 0.2)'
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <Box display="flex" alignItems="center" justifyContent="space-between" mb={3}>
                    <Box display="flex" alignItems="center">
                      <Today sx={{ color: 'white', mr: 1 }} />
                      <Typography variant="h5" color="white" sx={{ fontWeight: 600 }}>
                        Today's Workouts
                      </Typography>
                    </Box>
                    <Chip
                      label={todaysWorkouts.length}
                      sx={{
                        background: 'linear-gradient(45deg, #FFD700, #FFA500)',
                        color: 'black',
                        fontWeight: 600
                      }}
                    />
                  </Box>

                  {todaysWorkouts.length === 0 ? (
                    <Box textAlign="center" py={4}>
                      <Typography variant="h4" sx={{ mb: 2 }}>
                        🎉
                      </Typography>
                      <Typography variant="h6" color="white" sx={{ mb: 2 }}>
                        Rest Day!
                      </Typography>
                      <Typography variant="body1" color="white" sx={{ opacity: 0.7, mb: 3 }}>
                        No workouts scheduled for today. Take a well-deserved break or add some workouts to your plan!
                      </Typography>
                      <Button
                        variant="contained"
                        onClick={() => navigate('/workouts/create-plan')}
                        startIcon={<Add />}
                        sx={{
                          background: 'linear-gradient(45deg, #FFD700, #FFA500)',
                          color: 'black',
                          fontWeight: 600,
                          '&:hover': {
                            background: 'linear-gradient(45deg, #FFA500, #FF8C00)',
                          }
                        }}
                      >
                        Add Workouts
                      </Button>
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
                            <Typography variant="h4">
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
                                onClick={() => navigate('/workouts/my-plan')}
                                startIcon={<PlayArrow />}
                                sx={{
                                  background: 'linear-gradient(45deg, #FFD700, #FFA500)',
                                  color: 'black',
                                  fontWeight: 600,
                                  '&:hover': {
                                    background: 'linear-gradient(45deg, #FFA500, #FF8C00)',
                                  }
                                }}
                              >
                                Start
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

            {/* Quick Actions */}
            <Grid item xs={12} md={4}>
              <Card
                sx={{
                  height: '100%',
                  background: 'rgba(255, 255, 255, 0.1)',
                  backdropFilter: 'blur(10px)',
                  border: '1px solid rgba(255, 255, 255, 0.2)'
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <Typography variant="h5" color="white" sx={{ fontWeight: 600, mb: 3 }}>
                    Quick Actions
                  </Typography>
                  
                  <Stack spacing={2}>
                    <Button
                      fullWidth
                      variant="contained"
                      onClick={() => navigate('/workouts/all')}
                      startIcon={<FitnessCenter />}
                      sx={{
                        background: 'linear-gradient(45deg, #FFD700, #FFA500)',
                        color: 'black',
                        fontWeight: 600,
                        py: 1.5,
                        '&:hover': {
                          background: 'linear-gradient(45deg, #FFA500, #FF8C00)',
                        }
                      }}
                    >
                      View All Workouts
                    </Button>
                    
                    <Button
                      fullWidth
                      variant="contained"
                      onClick={() => navigate('/workouts/create-plan')}
                      startIcon={<Add />}
                      sx={{
                        background: 'linear-gradient(45deg, #4CAF50, #45a049)',
                        color: 'white',
                        fontWeight: 600,
                        py: 1.5,
                        '&:hover': {
                          background: 'linear-gradient(45deg, #45a049, #3d8b40)',
                        }
                      }}
                    >
                      Create Plan
                    </Button>
                    
                    <Button
                      fullWidth
                      variant="contained"
                      onClick={() => navigate('/workouts/my-plan')}
                      startIcon={<Schedule />}
                      sx={{
                        background: 'linear-gradient(45deg, #2196F3, #1976D2)',
                        color: 'white',
                        fontWeight: 600,
                        py: 1.5,
                        '&:hover': {
                          background: 'linear-gradient(45deg, #1976D2, #1565C0)',
                        }
                      }}
                    >
                      My Plan
                    </Button>
                    
                    <Button
                      fullWidth
                      variant="contained"
                      onClick={() => navigate('/profile')}
                      startIcon={<Person />}
                      sx={{
                        background: 'linear-gradient(45deg, #9C27B0, #7B1FA2)',
                        color: 'white',
                        fontWeight: 600,
                        py: 1.5,
                        '&:hover': {
                          background: 'linear-gradient(45deg, #7B1FA2, #6A1B9A)',
                        }
                      }}
                    >
                      View Profile
                    </Button>
                  </Stack>
                </CardContent>
              </Card>
            </Grid>

            {/* Recent Achievements */}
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
                    <EmojiEvents sx={{ color: 'white', mr: 1 }} />
                    <Typography variant="h5" color="white" sx={{ fontWeight: 600 }}>
                      Recent Achievements
                    </Typography>
                  </Box>

                  <Grid container spacing={2}>
                    <Grid item xs={12} sm={6} md={3}>
                      <Card
                        sx={{
                          background: 'rgba(255, 255, 255, 0.05)',
                          border: '1px solid rgba(255, 255, 255, 0.1)',
                          textAlign: 'center',
                          p: 2
                        }}
                      >
                        <Typography variant="h3" sx={{ mb: 1 }}>
                          🏆
                        </Typography>
                        <Typography variant="h6" color="white" sx={{ fontWeight: 600 }}>
                          First Workout
                        </Typography>
                        <Typography variant="body2" color="white" sx={{ opacity: 0.7 }}>
                          Completed your first workout!
                        </Typography>
                      </Card>
                    </Grid>
                    
                    <Grid item xs={12} sm={6} md={3}>
                      <Card
                        sx={{
                          background: 'rgba(255, 255, 255, 0.05)',
                          border: '1px solid rgba(255, 255, 255, 0.1)',
                          textAlign: 'center',
                          p: 2
                        }}
                      >
                        <Typography variant="h3" sx={{ mb: 1 }}>
                          🔥
                        </Typography>
                        <Typography variant="h6" color="white" sx={{ fontWeight: 600 }}>
                          {workoutStreak} Day Streak
                        </Typography>
                        <Typography variant="body2" color="white" sx={{ opacity: 0.7 }}>
                          Keep the momentum going!
                        </Typography>
                      </Card>
                    </Grid>
                    
                    <Grid item xs={12} sm={6} md={3}>
                      <Card
                        sx={{
                          background: 'rgba(255, 255, 255, 0.05)',
                          border: '1px solid rgba(255, 255, 255, 0.1)',
                          textAlign: 'center',
                          p: 2
                        }}
                      >
                        <Typography variant="h3" sx={{ mb: 1 }}>
                          ⚡
                        </Typography>
                        <Typography variant="h6" color="white" sx={{ fontWeight: 600 }}>
                          {totalCalories} Calories
                        </Typography>
                        <Typography variant="body2" color="white" sx={{ opacity: 0.7 }}>
                          Total calories burned!
                        </Typography>
                      </Card>
                    </Grid>
                    
                    <Grid item xs={12} sm={6} md={3}>
                      <Card
                        sx={{
                          background: 'rgba(255, 255, 255, 0.05)',
                          border: '1px solid rgba(255, 255, 255, 0.1)',
                          textAlign: 'center',
                          p: 2
                        }}
                      >
                        <Typography variant="h3" sx={{ mb: 1 }}>
                          🎯
                        </Typography>
                        <Typography variant="h6" color="white" sx={{ fontWeight: 600 }}>
                          {progress}% Progress
                        </Typography>
                        <Typography variant="body2" color="white" sx={{ opacity: 0.7 }}>
                          Great job on your goals!
                        </Typography>
                      </Card>
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </ThemeProvider>
  );
}

DashboardMK.propTypes = {
  token: PropTypes.string.isRequired,
};

export default DashboardMK;
