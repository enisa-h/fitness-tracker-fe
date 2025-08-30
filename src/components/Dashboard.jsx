import React from 'react';
import { Box, Typography, Container } from '@mui/material';

const Dashboard = () => {
  return (
    <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
      <Box sx={{ my: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Dashboard
        </Typography>
        <Typography variant="body1">
          Welcome to your fitness dashboard! Here you can see an overview of your progress, upcoming workouts, and more.
        </Typography>
      </Box>
    </Container>
  );
};

export default Dashboard;
