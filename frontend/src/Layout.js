// src/Layout.js
import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css'; 

function Layout({ children }) {
  return (
    <div className="home-wrapper">
      {/* Navbar */}
      <nav className="home-navbar">
        <div className="logo-brand">
          <img src="/logo.png" alt="Logo" className="logo-img" />
          <h1>YT Insights Hub</h1>
        </div>
        <div className="nav-links">
          <Link to='/'>Home</Link>  
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/predict">VideoPredictor</Link>
          <Link to="/about">About</Link>
        </div>
      </nav>

      {/* Page content goes here */}
      {children}

      {/* Footer */}
      <footer className="footer-horizontal-centered">
        <div className="footer-nav">
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/predict">Predictor</Link>
          <Link to="/about">About</Link>
        </div>
        <div className="footer-copy">
          &copy; {new Date().getFullYear()} YT Insights Hub. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

export default Layout;
