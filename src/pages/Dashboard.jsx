import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import PropTypes from 'prop-types';
import Workouts from "../components/Workouts";
import Profile from "../components/Profile";
import Progress from "../components/Progress";

function Dashboard({ token }) {
  const [activeTab, setActiveTab] = useState("home");
  const [stats, setStats] = useState({
    totalWorkouts: 0,
    totalCalories: 0,
    streak: 0,
    weeklyGoal: 0
  });

  useEffect(() => {
    fetchUserStats();
  }, [token]);

  const fetchUserStats = async () => {
    try {
      const res = await fetch("http://localhost:8081/api/user/stats", {
        headers: { "Authorization": `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setStats(data);
      }
    } catch (error) {
      console.error("Failed to fetch user stats:", error);
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    window.location.reload();
  };

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1 className="dashboard-logo">
          🏋️ MyFitness
        </h1>
        
        <div className="dashboard-nav">
          <button 
            className={`dashboard-nav-button ${activeTab === "home" ? "active" : ""}`}
            onClick={() => setActiveTab("home")}
          >
            Home
          </button>
          
          <Link 
            to="/workouts/all"
            className="dashboard-nav-button"
          >
            Workouts
          </Link>
          
          <button 
            className={`dashboard-nav-button ${activeTab === "progress" ? "active" : ""}`}
            onClick={() => setActiveTab("progress")}
          >
            Progress
          </button>

          <button 
            className={`dashboard-nav-button ${activeTab === "profile" ? "active" : ""}`}
            onClick={() => setActiveTab("profile")}
          >
            Profile
          </button>

          <button 
            className={`dashboard-nav-button ${activeTab === "about" ? "active" : ""}`}
            onClick={() => setActiveTab("about")}
          >
            About
          </button>

          <button 
            className="dashboard-logout"
            onClick={logout}
          >
            Logout
          </button>
        </div>
      </header>
      
      <main className="dashboard-main">
        {activeTab === "home" && (
          <div className="dashboard-welcome">
            <h2 className="dashboard-welcome-title">🏆 Welcome Back!</h2>
            <p className="dashboard-welcome-text">Stay consistent and track your journey 🚀</p>
            
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-icon">🎯</div>
                <div className="stat-value">{stats.totalWorkouts}</div>
                <div className="stat-label">Total Workouts</div>
              </div>
              
              <div className="stat-card">
                <div className="stat-icon">🔥</div>
                <div className="stat-value">{stats.totalCalories}</div>
                <div className="stat-label">Calories Burned</div>
              </div>
              
              <div className="stat-card">
                <div className="stat-icon">⚡</div>
                <div className="stat-value">{stats.streak}</div>
                <div className="stat-label">Day Streak</div>
              </div>
            </div>

            <div className="quick-start-section">
              <h3 className="section-title">Quick Start</h3>
              <div className="quick-actions">
                <button 
                  className="quick-action-button" 
                  onClick={() => setActiveTab("workouts")}
                >
                  <span>📝</span>
                  Log Workout
                </button>
                <button 
                  className="quick-action-button" 
                  onClick={() => setActiveTab("progress")}
                >
                  <span>📊</span>
                  View Progress
                </button>
                <button 
                  className="quick-action-button" 
                  onClick={() => setActiveTab("profile")}
                >
                  <span>👤</span>
                  View Profile
                </button>
              </div>
            </div>

            <div className="motivation-section">
              <h3 className="section-title">Daily Motivation</h3>
              <div className="motivation-card">
                <p className="motivation-quote">
                  "The only bad workout is the one that didn't happen."
                </p>
                <div className="motivation-progress">
                  <div className="progress-label">Weekly Goal Progress</div>
                  <div className="progress-bar-container">
                    <div 
                      className="progress-bar" 
                      style={{ 
                        width: `${Math.min((stats.totalWorkouts / stats.weeklyGoal) * 100, 100)}%` 
                      }}
                    ></div>
                  </div>
                  <div className="progress-text">
                    {stats.totalWorkouts}/{stats.weeklyGoal} workouts this week
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
        
        {activeTab === "workouts" && <Workouts token={token} />}
        {activeTab === "progress" && <Progress token={token} />}
        {activeTab === "profile" && <Profile token={token} />}
        
        {activeTab === "about" && (
          <div className="dashboard-about">
            <h2 className="dashboard-about-title">About MyFitness</h2>
            <div className="dashboard-about-content">
              <div className="about-section">
                <h3 className="about-subtitle">Our Mission</h3>
                <p>Empowering individuals to achieve their fitness goals through simple, 
                  effective workout tracking and personal progress monitoring.</p>
              </div>

              <div className="about-section">
                <h3 className="about-subtitle">Key Features</h3>
                <div className="features-grid">
                  <div className="feature-card">
                    <span className="feature-icon">📊</span>
                    <h4>Progress Tracking</h4>
                    <p>Monitor your fitness journey with detailed statistics</p>
                  </div>
                  <div className="feature-card">
                    <span className="feature-icon">🎯</span>
                    <h4>Goal Setting</h4>
                    <p>Set and achieve your personal fitness goals</p>
                  </div>
                  <div className="feature-card">
                    <span className="feature-icon">📅</span>
                    <h4>Workout Planning</h4>
                    <p>Create and manage your workout schedule</p>
                  </div>
                  <div className="feature-card">
                    <span className="feature-icon">📱</span>
                    <h4>Easy Access</h4>
                    <p>Track your workouts anytime, anywhere</p>
                  </div>
                </div>
              </div>

              <div className="about-section">
                <h3 className="about-subtitle">Contact Us</h3>
                <div className="contact-info">
                  <p>📧 Email: support@myfitness.com</p>
                  <p>📱 Phone: (555) 123-4567</p>
                  <p>🌐 Website: www.myfitness.com</p>
                  <p>📍 Address: 123 Fitness Street, Gym City, SP 12345</p>
                </div>
              </div>

              <div className="about-section">
                <h3 className="about-subtitle">Follow Us</h3>
                <div className="social-links">
                  <a href="#" className="social-link">
                    <span className="social-icon">📱</span> Instagram
                  </a>
                  <a href="#" className="social-link">
                    <span className="social-icon">🐦</span> Twitter
                  </a>
                  <a href="#" className="social-link">
                    <span className="social-icon">👥</span> Facebook
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

Dashboard.propTypes = {
  token: PropTypes.string.isRequired,
};

export default Dashboard;