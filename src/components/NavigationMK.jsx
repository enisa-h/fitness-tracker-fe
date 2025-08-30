import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  Container,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
  useTheme,
  useMediaQuery
} from "@mui/material";
import {
  FitnessCenter,
  Home,
  List as ListIcon,
  Assignment,
  Add,
  Person,
  Logout,
  Menu
} from "@mui/icons-material";

// Import Material Kit 2 theme
import theme from "../theme";

const NavigationMK = ({ onLogout }) => {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const themeHook = useTheme();
  const isMobile = useMediaQuery(themeHook.breakpoints.down('md'));

  const isActive = (path) => {
    return location.pathname === path;
  };

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const navItems = [
    { path: '/dashboard', label: 'Home', icon: <Home /> },
    { path: '/workouts/all', label: 'All Workouts', icon: <ListIcon /> },
    { path: '/workouts/my-plan', label: 'My Plan', icon: <Assignment /> },
    { path: '/workouts/create-plan', label: 'Create Plan', icon: <Add /> },
    { path: '/profile', label: 'Profile', icon: <Person /> }
  ];

  const drawer = (
    <Box sx={{ width: 250 }}>
      <Box
        sx={{
          background: 'linear-gradient(45deg, #FFD700, #FFA500)',
          p: 2,
          textAlign: 'center'
        }}
      >
        <FitnessCenter sx={{ fontSize: 32, color: 'white', mb: 1 }} />
        <Typography variant="h6" sx={{ color: 'white', fontWeight: 600 }}>
          MyFitness
        </Typography>
      </Box>
      <Divider />
      <List>
        {navItems.map((item) => (
          <ListItem
            key={item.path}
            component={Link}
            to={item.path}
            onClick={handleDrawerToggle}
            sx={{
              backgroundColor: isActive(item.path) ? 'rgba(255, 165, 0, 0.1)' : 'transparent',
              '&:hover': {
                backgroundColor: 'rgba(255, 165, 0, 0.05)'
              }
            }}
          >
            <ListItemIcon sx={{ color: isActive(item.path) ? '#FFA500' : 'inherit' }}>
              {item.icon}
            </ListItemIcon>
            <ListItemText
              primary={item.label}
              sx={{
                '& .MuiListItemText-primary': {
                  color: isActive(item.path) ? '#FFA500' : 'inherit',
                  fontWeight: isActive(item.path) ? 600 : 400
                }
              }}
            />
          </ListItem>
        ))}
        <Divider sx={{ my: 1 }} />
        <ListItem
          button
          onClick={onLogout}
          sx={{
            '&:hover': {
              backgroundColor: 'rgba(244, 67, 54, 0.1)'
            }
          }}
        >
          <ListItemIcon sx={{ color: '#f44336' }}>
            <Logout />
          </ListItemIcon>
          <ListItemText
            primary="Logout"
            sx={{
              '& .MuiListItemText-primary': {
                color: '#f44336',
                fontWeight: 600
              }
            }}
          />
        </ListItem>
      </List>
    </Box>
  );

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AppBar
        position="static"
        sx={{
          background: 'linear-gradient(45deg, #667eea 0%, #764ba2 100%)',
          boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
        }}
      >
        <Container maxWidth="xl">
          <Toolbar sx={{ justifyContent: 'space-between' }}>
            {/* Logo and Brand */}
            <Box display="flex" alignItems="center">
              <IconButton
                color="inherit"
                aria-label="open drawer"
                edge="start"
                onClick={handleDrawerToggle}
                sx={{ mr: 2, display: { md: 'none' } }}
              >
                <Menu />
              </IconButton>
              
              <Link
                to="/dashboard"
                style={{ textDecoration: 'none', color: 'inherit' }}
              >
                <Box display="flex" alignItems="center">
                  <FitnessCenter sx={{ fontSize: 32, mr: 1 }} />
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 700,
                      background: 'linear-gradient(45deg, #FFD700, #FFA500)',
                      backgroundClip: 'text',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent'
                    }}
                  >
                    MyFitness
                  </Typography>
                </Box>
              </Link>
            </Box>

            {/* Desktop Navigation */}
            <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center' }}>
              {navItems.map((item) => (
                <Button
                  key={item.path}
                  component={Link}
                  to={item.path}
                  startIcon={item.icon}
                  sx={{
                    color: 'white',
                    mx: 1,
                    px: 2,
                    py: 1,
                    borderRadius: 2,
                    backgroundColor: isActive(item.path) ? 'rgba(255, 255, 255, 0.2)' : 'transparent',
                    '&:hover': {
                      backgroundColor: 'rgba(255, 255, 255, 0.1)',
                      transform: 'translateY(-1px)'
                    },
                    transition: 'all 0.3s ease'
                  }}
                >
                  {item.label}
                </Button>
              ))}
              
              <Button
                onClick={onLogout}
                startIcon={<Logout />}
                sx={{
                  color: 'white',
                  mx: 1,
                  px: 2,
                  py: 1,
                  borderRadius: 2,
                  backgroundColor: 'rgba(244, 67, 54, 0.2)',
                  '&:hover': {
                    backgroundColor: 'rgba(244, 67, 54, 0.3)',
                    transform: 'translateY(-1px)'
                  },
                  transition: 'all 0.3s ease'
                }}
              >
                Logout
              </Button>
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{
          keepMounted: true // Better open performance on mobile.
        }}
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': {
            boxSizing: 'border-box',
            width: 250
          }
        }}
      >
        {drawer}
      </Drawer>
    </ThemeProvider>
  );
};

export default NavigationMK;
