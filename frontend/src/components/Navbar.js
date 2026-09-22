import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="home-navbar">
      <div className="logo-brand">
        <img src="/logo.png" alt="Logo" className="logo-img" />
        <h1>YT Insights Hub</h1>
      </div>
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/benchmark">Compare Videos</Link>
        <Link to="/predict">Video Predictor</Link>
        <Link to="/about">About</Link>
      </div>
    </nav>
  );
}

export default Navbar;
