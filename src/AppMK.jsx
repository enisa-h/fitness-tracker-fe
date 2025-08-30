import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import { Box, Container, Typography, Button, Grid, Card, CardContent } from "@mui/material";
import { FitnessCenter, ArrowForward } from "@mui/icons-material";

// Import Material Kit 2 theme
import theme from "./theme";

// Import Material Kit 2 styled components
import LoginMK from './components/LoginMK';
import SignupMK from './components/SignupMK';
import NavigationMK from './components/NavigationMK';
import Dashboard from './components/Dashboard';
import DashboardMK from './components/DashboardMK';
import Profile from './components/Profile';
import Workouts from './components/Workouts';
import WorkoutsAllMK from './components/WorkoutsAllMK';
import WorkoutsMyPlanMK from './components/WorkoutsMyPlanMK';
import CreateWorkoutPlanMK from './Plan/CreateWorkoutPlanMK';

function AppMK() {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [showDemo, setShowDemo] = useState(true);

  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    if (storedToken) {
      setToken(storedToken);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setToken(null);
  };

  const DemoPage = () => (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        py: 8
      }}
    >
      <Container maxWidth="lg">
        <Box textAlign="center" mb={6}>
          <FitnessCenter sx={{ fontSize: 64, color: 'white', mb: 2 }} />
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
            Fitness App
          </Typography>
          <Typography variant="h6" color="white" sx={{ opacity: 0.8, mb: 4 }}>
            A modern fitness tracking app
          </Typography>
        </Box>

        <Grid container spacing={4}>
          <Grid item xs={12} md={6}>
            <Card
              sx={{
                height: '100%',
                background: 'rgba(255, 255, 255, 0.95)',
                backdropFilter: 'blur(10px)',
                borderRadius: 3,
                boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
                transition: 'transform 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-8px)'
                }
              }}
            >
              <CardContent sx={{ p: 4 }}>
                <Typography variant="h5" component="h2" sx={{ fontWeight: 600, mb: 2 }}>
                  Authentication
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                  Modern login and signup forms with Material Kit 2 styling
                </Typography>
                <Box display="flex" gap={2} flexWrap="wrap">
                  <Button
                    variant="contained"
                    component="a"
                    href="/login"
                    startIcon={<ArrowForward />}
                    sx={{
                      background: 'linear-gradient(45deg, #FFD700, #FFA500)',
                      color: 'black',
                      fontWeight: 600,
                      '&:hover': {
                        background: 'linear-gradient(45deg, #FFA500, #FF8C00)',
                      }
                    }}
                  >
                    View Login
                  </Button>
                  <Button
                    variant="outlined"
                    component="a"
                    href="/signup"
                    sx={{
                      borderColor: '#FFA500',
                      color: '#FFA500',
                      '&:hover': {
                        borderColor: '#FF8C00',
                        backgroundColor: 'rgba(255, 165, 0, 0.1)'
                      }
                    }}
                  >
                    View Signup
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={6}>
            <Card
              sx={{
                height: '100%',
                background: 'rgba(255, 255, 255, 0.95)',
                backdropFilter: 'blur(10px)',
                borderRadius: 3,
                boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
                transition: 'transform 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-8px)'
                }
              }}
            >
              <CardContent sx={{ p: 4 }}>
                <Typography variant="h5" component="h2" sx={{ fontWeight: 600, mb: 2 }}>
                  Workout Management
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                  Interactive workout plan creation with beautiful cards and animations
                </Typography>
                <Button
                  variant="contained"
                  component="a"
                  href="/create-workout"
                  startIcon={<ArrowForward />}
                  sx={{
                    background: 'linear-gradient(45deg, #FFD700, #FFA500)',
                    color: 'black',
                    fontWeight: 600,
                    '&:hover': {
                      background: 'linear-gradient(45deg, #FFA500, #FF8C00)',
                    }
                  }}
                >
                  View Workout Creator
                </Button>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12}>
            <Card
              sx={{
                background: 'rgba(255, 255, 255, 0.95)',
                backdropFilter: 'blur(10px)',
                borderRadius: 3,
                boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
                transition: 'transform 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-8px)'
                }
              }}
            >
              <CardContent sx={{ p: 4 }}>
                <Typography variant="h5" component="h2" sx={{ fontWeight: 600, mb: 2 }}>
                  Navigation & Layout
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                  Responsive navigation with mobile drawer and modern styling
                </Typography>
                <Button
                  variant="contained"
                  onClick={() => setShowDemo(false)}
                  startIcon={<ArrowForward />}
                  sx={{
                    background: 'linear-gradient(45deg, #FFD700, #FFA500)',
                    color: 'black',
                    fontWeight: 600,
                    '&:hover': {
                      background: 'linear-gradient(45deg, #FFA500, #FF8C00)',
                    }
                  }}
                >
                  Enter Full App
                </Button>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );

  if (showDemo) {
    return (
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Router>
          <Routes>
            <Route path="/" element={<DemoPage />} />
            <Route path="/login" element={<LoginMK setToken={setToken} />} />
            <Route path="/signup" element={<SignupMK />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </Router>
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        {token ? (
          <>
            <NavigationMK onLogout={handleLogout} />
            <Routes>
              <Route path="/dashboard" element={<DashboardMK token={token} />} />
              <Route path="/workouts/all" element={<WorkoutsAllMK token={token} />} />
              <Route path="/workouts/my-plan" element={<WorkoutsMyPlanMK token={token} />} />
              <Route path="/workouts/create-plan" element={<CreateWorkoutPlanMK />} />
              <Route path="/profile" element={<Profile token={token} />} />
              <Route path="*" element={<Navigate to="/dashboard" />} />
            </Routes>
          </>
        ) : (
          <Routes>
            <Route path="/" element={<LoginMK setToken={setToken} />} />
            <Route path="/login" element={<LoginMK setToken={setToken} />} />
            <Route path="/signup" element={<SignupMK />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        )}
      </Router>
    </ThemeProvider>
  );
}

export default AppMK;
