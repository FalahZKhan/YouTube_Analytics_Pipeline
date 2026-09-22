import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <div className="home-wrapper">
      {/* Navbar */}
      <nav className="home-navbar">
        <div className="logo-brand">
          <img src="/logo.png" alt="Logo" className="logo-img" />
          <h1>YT Insights Hub</h1>
        </div>
        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/predict">VideoPredictor</Link>
          <Link to="/about">About</Link>
        </div>
      </nav>

      {/* Intro */}
      <header className="intro-section">
        <h2>Welcome to Your YouTube Analytics Head Quarters</h2>
        <p>
          Discover the science behind successful videos. We help you analyze,
          visualize, and strategize your content based on real insights.
        </p>
      </header>
      <img src="/predictor1.png" alt="predictor" className="hiddenimg" />
      <div className="hiddenbox">
        <div className="box">
          <h3>Why Understanding Your YouTube Views Matters</h3>
          <p>
            Knowing how your video views are impacted isn't just a numbers game
            — it's the foundation for smart content strategy. Here's why:
          </p>
          <ul>
            <li>
              <strong>Identify What Works:</strong> Learn which video lengths,
              titles, and topics bring the most views.
            </li>
            <li>
              <strong>Optimize for Growth:</strong> Track dips or spikes in
              views and align your strategy accordingly.
            </li>
            <li>
              <strong>Understand Audience Behavior:</strong> Know when and why
              users engage or drop off from your videos.
            </li>
            <li>
              <strong>Improve Click-Through Rates (CTR):</strong> Insights on
              thumbnails, titles, and tags help increase impressions and clicks.
            </li>
            <li>
              <strong>Plan Better Content:</strong> Use data to guide future
              uploads instead of guessing trends.
            </li>
          </ul>
          <p>
            In short, YouTube analytics isn't just for pros — it's a{" "}
            <strong>creator's compass</strong>. Understand your views, and
            you'll understand your path forward. 🚀
          </p>
        </div>
      </div>
      {/* Features */}
      <section className="feature-section">
        <h3>Why Use YT Insights Hub?</h3>
        <div className="feature-grid">
          <div className="feature-card">
            <Link to="dashboard">
              <img src="/chart.png" alt="Chart" />
              <h4>Interactive Visuals</h4>
            </Link>
            <p>Use dynamic graphs and charts to uncover content trends.</p>
          </div>

          <div className="feature-card">
            <Link to="/predict">
              <img src="/ai.png" alt="AI" />
              <h4>AI Video Predictor</h4>
            </Link>
            <p>Estimate your next video's performance before publishing.</p>
          </div>
          <div className="feature-card">
            <Link to="/benchmark">
              <img src="/compare.png" alt="Compare" />
              <h4>Video Benchmark Tool</h4>
            </Link>
            <p>
              Compare multiple videos side-by-side to analyze performance
              differences.
            </p>
          </div>
          <div className="feature-card">
            <Link to="/about">
              <img src="/about.png" alt="About" />
              <h4>Creator's Story</h4>
            </Link>
            <p>
              Explore the purpose and mindset of creator for developing the
              dashbaord.
            </p>
          </div>
        </div>
      </section>

      {/* YouTube Facts */}
      <section className="yt-facts-section">
        <h3>Did You Know ?</h3>
        <ul>
          <li>🎥 Over 500 hours of videos are uploaded every minute.</li>
          <li>📊 YouTube prioritizes engagement over just views.</li>
          <li>🚀 Consistency and CTR are key to channel growth.</li>
          <li>🧠 The YouTube algorithm adapts to audience behavior.</li>
        </ul>
      </section>

      {/* Pro Tip Section */}
      <section className="pro-tip">
        <h3>💬 Pro Tips for Creators</h3>
        <p>
          Successful creators don't guess — they measure. Use analytics to
          decide your content direction, not assumptions.
        </p>
      </section>

      {/* Call to Action */}
      <div className="cta-btn-wrapper">
        <Link to="/dashboard" className="cta-btn">
          Explore our Statistics
        </Link>
      </div>
      {/* Footer */}
      <footer className="footer-horizontal-centered">
        <div className="footer-nav">
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/benchmark">Benchmark</Link>
          <Link to="/about">About</Link>
        </div>
        <div className="footer-copy">
          &copy; {new Date().getFullYear()} YT Insights Hub. All rights
          reserved.
        </div>
      </footer>
    </div>
  );
}

export default Home;
