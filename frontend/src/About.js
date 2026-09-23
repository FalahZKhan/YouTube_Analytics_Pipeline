import React from "react";
import "./About.css";

function About() {
  const creators = [
    {
      id: 1,
      name: "Falah Zainab",
      role: "Data Scientist",
      image: "/falah.png",
      description: "Specializes in ML models and data analysis",
      github: "https://github.com/FalahZKhan",
      linkedin: "https://www.linkedin.com/in/falah-zainab-9b7ab8344/",
    },
    {
      id: 2,
      name: "Syeda Fizza",
      role: "Full Stack Developer",
      image: "/fizza.png",
      description: "Builds scalable web applications",
      github: "https://github.com/SFizzaR",
      linkedin: "https://www.linkedin.com/in/syeda-fizza-2b66001b5/",
    },
  ];

  return (
    <div className="about-container">
      <h2>About YT Insights Hub</h2>
      <p className="about-description">
        YT Insights Hub is built to help creators understand what makes a
        YouTube video successful using data-driven charts, prediction tools, and
        visualizations.
      </p>

      {/* Meet the Creators Section */}
      <div className="creators-section">
        <h3>Meet the Creators</h3>
        <div className="creators-grid">
          {creators.map((creator) => (
            <div key={creator.id} className="creator-card">
              <div className="creator-image-container">
                <img
                  src={creator.image}
                  alt={creator.name}
                  className="creator-image"
                />
              </div>
              <div className="creator-content">
                <h4 className="creator-name">{creator.name}</h4>
                <p className="creator-role">{creator.role}</p>
                <p className="creator-description">{creator.description}</p>
                <div className="creator-socials">
                  <a
                    href={creator.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-link github"
                    title="GitHub"
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v 3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                    </svg>
                  </a>
                  <a
                    href={creator.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-link linkedin"
                    title="LinkedIn"
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.475-2.236-1.986-2.236-1.081 0-1.722.731-2.004 1.437-.103.25-.129.599-.129.948v5.42h-3.554s.047-8.733 0-9.646h3.554v1.364c.426-.658 1.189-1.592 2.894-1.592 2.113 0 3.695 1.36 3.695 4.286v5.588zM5.337 8.855c-1.144 0-1.915-.759-1.915-1.71 0-.955.77-1.71 1.954-1.71 1.185 0 1.915.755 1.94 1.71 0 .951-.755 1.71-1.979 1.71zm1.946 11.597H3.392V9.806h3.891v10.646zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default About;
