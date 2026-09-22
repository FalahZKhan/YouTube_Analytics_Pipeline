import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer-horizontal-centered">
      <div className="footer-nav">
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/benchmark">Compare Videos</Link>
        <Link to="/predict">Video Predictor</Link>
        <Link to="/about">About</Link>
      </div>
      <div className="footer-copy">
        &copy; {new Date().getFullYear()} YT Insights Hub. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
