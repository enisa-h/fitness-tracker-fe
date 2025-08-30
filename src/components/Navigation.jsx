import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navigation = ({ onLogout }) => {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/dashboard" className="navbar-brand">
          <span className="navbar-brand-icon">🏋️</span>
          <span>MyFitness</span>
        </Link>
        
        <ul className="navbar-nav">
          <li>
            <Link 
              to="/dashboard" 
              className={`nav-link ${isActive('/dashboard') ? 'active' : ''}`}
            >
              🏠 Home
            </Link>
          </li>
          <li>
            <Link 
              to="/workouts/all" 
              className={`nav-link ${isActive('/workouts/all') ? 'active' : ''}`}
            >
              💪 All Workouts
            </Link>
          </li>
          <li>
            <Link 
              to="/workouts/my-plan" 
              className={`nav-link ${isActive('/workouts/my-plan') ? 'active' : ''}`}
            >
              📋 My Plan
            </Link>
          </li>
          <li>
            <Link 
              to="/workouts/create-plan" 
              className={`nav-link ${isActive('/workouts/create-plan') ? 'active' : ''}`}
            >
              ➕ Create Plan
            </Link>
          </li>
          <li>
            <Link 
              to="/profile" 
              className={`nav-link ${isActive('/profile') ? 'active' : ''}`}
            >
              👤 Profile
            </Link>
          </li>
          <li>
            <button onClick={onLogout} className="nav-button logout">
              🚪 Logout
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navigation;
