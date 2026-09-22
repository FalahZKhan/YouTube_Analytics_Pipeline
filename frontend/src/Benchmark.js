import React, { useState } from "react";
import {
  RadarChart,
  Radar,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts";
import "./VideoBenchmark.css";
import axios from "axios";

function VideoComparison() {
  const [urls, setUrls] = useState(["", "", ""]);
  const [compared, setCompared] = useState(false);
  const [selectedVideos, setSelectedVideos] = useState([]);
  const [aiAnalysis, setAiAnalysis] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleUrlChange = (index, value) => {
    const newUrls = [...urls];
    newUrls[index] = value;
    setUrls(newUrls);
    setError("");
  };

  const handleCompare = async () => {
    const filledUrls = urls.filter((url) => url.trim() !== "");

    if (filledUrls.length <= 1) {
      setError("Please enter more than 1 video URLs to compare");
      return;
    }

    for (const url of filledUrls) {
      if (!url.includes("youtube.com/watch?v=") && !url.includes("youtu.be/")) {
        setError(`Invalid YouTube URL: ${url}`);
        return;
      }
    }

    try {
      setLoading(true);
      // ✅ Use await and access .data directly (no .then())
      const response = await axios.post("http://127.0.0.1:5000/api/compare", {
        urls: filledUrls,
      });

      setSelectedVideos(response.data.results);
      setAiAnalysis(response.data.ai_analysis || ""); // Get AI analysis from API
      setCompared(true);
      setError(""); // Clear any previous errors
    } catch (err) {
      setError(err.response?.data?.error || "Failed to compare videos");
    } finally {
      setLoading(false);
    }
  };

  if (!compared) {
    return (
      <div className="video-comparison-wrapper">
        <section className="comparison-intro">
          <h2>Video Benchmark Tool</h2>
          <p>
            Compare up to 3 videos side-by-side to analyze performance metrics
          </p>
        </section>

        <div className="comparison-container">
          <div className="input-section">
            <h3>Enter YouTube Video URLs</h3>
            <p className="subtitle">
              Paste up to 3 YouTube video URLs to compare their performance
            </p>

            <div className="url-inputs">
              {urls.map((url, index) => (
                <div key={index} className="url-input-group">
                  <label>Video {index + 1}</label>
                  <input
                    type="text"
                    placeholder="https://youtube.com/watch?v=..."
                    value={url}
                    onChange={(e) => handleUrlChange(index, e.target.value)}
                    className="url-input"
                  />
                </div>
              ))}
            </div>

            {error && <div className="error-message">⚠️ {error}</div>}

            <button
              className="compare-btn"
              onClick={handleCompare}
              disabled={loading}
            >
              {loading ? "Analyzing..." : "Compare Videos"}
            </button>
          </div>

          <div className="feature-highlight">
            <h3>What You'll Compare</h3>
            <ul className="feature-list">
              <li>📊 Views, Likes & Comments</li>
              <li>⏱️ Duration & Average Watch Time</li>
              <li>🏷️ Tags & Categories</li>
              <li>🎬 Channel Info & Subscribers</li>
              <li>🤖 AI-Powered Performance Analysis</li>
            </ul>
          </div>
        </div>
      </div>
    );
  }

  // Radar Chart Data (normalized to 0-10 scale)
  const radarData = [
    {
      metric: "Views",
      "Video 1": (selectedVideos[0]?.views / 30000) * 10,
      "Video 2": selectedVideos[1]
        ? (selectedVideos[1]?.views / 30000) * 10
        : null,
      "Video 3": selectedVideos[2]
        ? (selectedVideos[2]?.views / 30000) * 10
        : null,
    },
    {
      metric: "Duration",
      "Video 1": parseInt(selectedVideos[0]?.duration.split(":")[0]),
      "Video 2": selectedVideos[1]
        ? parseInt(selectedVideos[1]?.duration.split(":")[0])
        : null,
      "Video 3": selectedVideos[2]
        ? parseInt(selectedVideos[2]?.duration.split(":")[0])
        : null,
    },
  ];

  // Bar Chart Data
  const barData = [
    {
      metric: "Views",
      "Video 1": selectedVideos[0]?.views,
      "Video 2": selectedVideos[1]?.views || 0,
      "Video 3": selectedVideos[2]?.views || 0,
    },
    {
      metric: "Likes",
      "Video 1": selectedVideos[0]?.likes,
      "Video 2": selectedVideos[1]?.likes || 0,
      "Video 3": selectedVideos[2]?.likes || 0,
    },
    {
      metric: "Comments",
      "Video 1": selectedVideos[0]?.comments,
      "Video 2": selectedVideos[1]?.comments || 0,
      "Video 3": selectedVideos[2]?.comments || 0,
    },
    {
      metric: "Subscribers",
      "Video 1": selectedVideos[0]?.subscribers,
      "Video 2": selectedVideos[1]?.subscribers || 0,
      "Video 3": selectedVideos[2]?.subscribers || 0,
    },
  ];

  // Get winner for each metric
  const getWinner = (metric) => {
    const values = selectedVideos.map((v) => v[metric]);
    const maxIndex = values.indexOf(Math.max(...values));
    return maxIndex + 1;
  };

  return (
    <div className="video-comparison-wrapper">
      <section className="comparison-intro">
        <h2>Video Comparison Analysis</h2>
        <p>
          Deep-dive performance metrics for {selectedVideos.length} video(s)
        </p>
        <button
          className="back-btn"
          onClick={() => {
            setCompared(false);
            setUrls(["", "", ""]);
            setAiAnalysis("");
          }}
        >
          ← Try Another Comparison
        </button>
      </section>

      <div className="results-container">
        {/* Video Cards Summary */}
        <section className="videos-summary">
          <h3>Video Overview</h3>
          <div className="video-cards-grid">
            {selectedVideos.map((video, idx) => (
              <div key={idx} className="video-card">
                <div className="video-header">
                  <span className="video-badge">Video {idx + 1}</span>
                </div>
                <h4>{video.title}</h4>
                <p className="channel-name">{video.channel}</p>
                <div className="quick-stats">
                  <div className="stat">
                    <span className="stat-value">
                      {(video.views / 1000).toFixed(0)}K
                    </span>
                    <span className="stat-label">Views</span>
                  </div>
                  <div className="stat">
                    <span className="stat-value">
                      {video.engagement.toFixed(1)}
                    </span>
                    <span className="stat-label">Engagement %</span>
                  </div>
                  <div className="stat">
                    <span className="stat-value">{video.ctr.toFixed(1)}%</span>
                    <span className="stat-label">CTR</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Radar Chart */}
        <section className="chart-section">
          <h3>📊 Performance Radar Chart</h3>
          <p className="chart-desc">
            Normalized comparison across key performance indicators
          </p>
          <ResponsiveContainer width="100%" height={400}>
            <RadarChart data={radarData}>
              <CartesianGrid stroke="#444" />
              <XAxis dataKey="metric" stroke="#aaa" />
              <YAxis stroke="#aaa" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1a1a1a",
                  border: "1px solid #ff4c4c",
                  borderRadius: "8px",
                  color: "#fff",
                }}
              />
              <Legend wrapperStyle={{ color: "#fff" }} iconType="circle" />
              <Radar
                name="Video 1"
                dataKey="Video 1"
                stroke="#ff6b6b"
                fill="#ff6b6b"
                fillOpacity={0.25}
              />
              {selectedVideos[1] && (
                <Radar
                  name="Video 2"
                  dataKey="Video 2"
                  stroke="#feca57"
                  fill="#feca57"
                  fillOpacity={0.25}
                />
              )}
              {selectedVideos[2] && (
                <Radar
                  name="Video 3"
                  dataKey="Video 3"
                  stroke="#48dbfb"
                  fill="#48dbfb"
                  fillOpacity={0.25}
                />
              )}
            </RadarChart>
          </ResponsiveContainer>
        </section>

        {/* Bar Charts */}
        <section className="chart-section">
          <h3>📈 Engagement Metrics</h3>
          <p className="chart-desc">Absolute values comparison</p>
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={barData}>
              <CartesianGrid stroke="#444" />
              <XAxis dataKey="metric" stroke="#aaa" />
              <YAxis stroke="#aaa" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1a1a1a",
                  border: "1px solid #ff4c4c",
                  borderRadius: "8px",
                  color: "#fff",
                }}
              />
              <Legend wrapperStyle={{ color: "#fff" }} />
              <Bar dataKey="Video 1" fill="#ff6b6b" radius={[8, 8, 0, 0]} />
              {selectedVideos[1] && (
                <Bar dataKey="Video 2" fill="#feca57" radius={[8, 8, 0, 0]} />
              )}
              {selectedVideos[2] && (
                <Bar dataKey="Video 3" fill="#48dbfb" radius={[8, 8, 0, 0]} />
              )}
            </BarChart>
          </ResponsiveContainer>
        </section>

        {/* Detailed Table */}
        <section className="table-section">
          <h3>📋 Detailed Metrics Table</h3>
          <div className="table-wrapper">
            <table className="comparison-table">
              <thead>
                <tr>
                  <th>Metric</th>
                  {selectedVideos.map((v, idx) => (
                    <th key={idx}>
                      Video {idx + 1}{" "}
                      {getWinner("views") === idx + 1 ? "👑" : ""}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Title</td>
                  {selectedVideos.map((v, idx) => (
                    <td key={idx}>{v.title}</td>
                  ))}
                </tr>
                <tr>
                  <td>Views</td>
                  {selectedVideos.map((v, idx) => (
                    <td
                      key={idx}
                      className={getWinner("views") === idx + 1 ? "winner" : ""}
                    >
                      {v.views.toLocaleString()}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td>Likes</td>
                  {selectedVideos.map((v, idx) => (
                    <td
                      key={idx}
                      className={getWinner("likes") === idx + 1 ? "winner" : ""}
                    >
                      {v.likes.toLocaleString()}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td>Comments</td>
                  {selectedVideos.map((v, idx) => (
                    <td
                      key={idx}
                      className={
                        getWinner("comments") === idx + 1 ? "winner" : ""
                      }
                    >
                      {v.comments.toLocaleString()}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td>Duration</td>
                  {selectedVideos.map((v, idx) => (
                    <td key={idx}>{v.duration}</td>
                  ))}
                </tr>
                <tr>
                  <td>Category</td>
                  {selectedVideos.map((v, idx) => (
                    <td key={idx}>{v.category}</td>
                  ))}
                </tr>
                <tr>
                  <td>Channel</td>
                  {selectedVideos.map((v, idx) => (
                    <td key={idx}>{v.channel}</td>
                  ))}
                </tr>
                <tr>
                  <td>Channel Subscribers</td>
                  {selectedVideos.map((v, idx) => (
                    <td key={idx}>{(v.subscribers / 1000).toFixed(0)}K</td>
                  ))}
                </tr>
                <tr>
                  <td>Upload Date</td>
                  {selectedVideos.map((v, idx) => (
                    <td key={idx}>{v.uploadDate}</td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* AI Analysis - Now using API data */}
        <section className="ai-analysis-section">
          <h3>🤖 AI Performance Analysis</h3>
          <div className="analysis-content">
            {aiAnalysis ? (
              <div className="analysis-from-api">
                <p className="ai-generated-text">{aiAnalysis}</p>
              </div>
            ) : (
              <>
                <div className="analysis-insight">
                  <h4>Overall Winner</h4>
                  <p>
                    <strong>Video {getWinner("views")}</strong> demonstrates
                    superior overall performance with{" "}
                    {selectedVideos[
                      getWinner("views") - 1
                    ]?.views.toLocaleString()}{" "}
                    views and a{" "}
                    {selectedVideos[getWinner("views") - 1]?.engagement.toFixed(
                      2,
                    )}
                    % engagement rate.
                  </p>
                </div>

                <div className="analysis-insight">
                  <h4>Engagement Deep Dive</h4>
                  <p>
                    Video {getWinner("likes")} leads in engagement with{" "}
                    {selectedVideos[
                      getWinner("likes") - 1
                    ]?.likes.toLocaleString()}{" "}
                    likes. This suggests{" "}
                    {selectedVideos[getWinner("likes") - 1]?.category ===
                    "Education"
                      ? "strong educational appeal with actionable content"
                      : "highly relatable or entertaining content"}
                    .
                  </p>
                </div>

                <div className="analysis-insight">
                  <h4>Click-Through Rate (CTR) Analysis</h4>
                  <p>
                    Video {getWinner("ctr")} achieves the highest CTR at{" "}
                    {selectedVideos[getWinner("ctr") - 1]?.ctr.toFixed(2)}%,
                    indicating a more compelling thumbnail and title combination
                    that drives viewers to click.
                  </p>
                </div>

                <div className="analysis-insight">
                  <h4>🚀 Key Takeaways</h4>
                  <ul>
                    <li>
                      Focus on{" "}
                      {selectedVideos[
                        getWinner("engagement") - 1
                      ]?.category.toLowerCase()}{" "}
                      content as it drives higher engagement
                    </li>
                    <li>
                      Optimize thumbnails and titles for CTR - Video{" "}
                      {getWinner("ctr")} shows strong click performance
                    </li>
                    <li>
                      Maintain{" "}
                      {
                        selectedVideos[getWinner("views") - 1]?.duration.split(
                          ":",
                        )[0]
                      }
                      -minute video length for optimal reach
                    </li>
                    <li>
                      Consistency and channel authority (Video{" "}
                      {getWinner("subscribers") === 3
                        ? "3"
                        : getWinner("subscribers") === 2
                          ? "2"
                          : "1"}
                      {"s "}
                      channel) correlates with higher engagement
                    </li>
                  </ul>
                </div>
              </>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

export default VideoComparison;
