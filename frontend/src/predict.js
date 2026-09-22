import React, { useState } from "react";
import axios from "axios";
import "./Predictor.css";
import { Sparkle, Hourglass } from "lucide-react";

function Predictor() {
  const [youtubeUrl, setYoutubeUrl] = useState("");
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handlePredict = async () => {
    // Validation
    if (!youtubeUrl.trim()) {
      setError("Please enter a YouTube URL");
      return;
    }

    setLoading(true);
    setError("");
    setPrediction(null);

    try {
      const response = await axios.post(
        "http://127.0.0.1:5000/api/youtube-predictor",
        {
          youtube_url: youtubeUrl,
        },
      );
      setPrediction(response.data);
    } catch (err) {
      setError(err.response?.data?.error || "Error predicting views");
      console.error("Prediction error:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handlePredict();
    }
  };

  const formatViews = (views) => {
    if (views >= 1000000) return (views / 1000000).toFixed(1) + "M";
    if (views >= 1000) return (views / 1000).toFixed(1) + "K";
    return views.toString();
  };

  const formatDuration = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    if (hours > 0) return `${hours}h ${minutes}m ${secs}s`;
    if (minutes > 0) return `${minutes}m ${secs}s`;
    return `${secs}s`;
  };

  return (
    <div className="predictor-container">
      <div className="predictor-header">
        <h2>🎥 YouTube Video Popularity Predictor</h2>
        <p>Paste a YouTube link to predict how many views it could get</p>
      </div>

      {/* Input Section */}
      <div className="predictor-input-section">
        <div className="input-wrapper">
          <input
            type="text"
            placeholder="https://www.youtube.com/watch?v=..."
            value={youtubeUrl}
            onChange={(e) => setYoutubeUrl(e.target.value)}
            onKeyPress={handleKeyPress}
            className="youtube-url-input"
            disabled={loading}
          />
          <button
            onClick={handlePredict}
            disabled={loading}
            className="predict-button"
          >
            {loading ? (
              <>
                <Hourglass size={16} /> Predicting...
              </>
            ) : (
              <>
                Predict Views <Sparkle size={16} />
              </>
            )}
          </button>
        </div>
        {error && <div className="error-message">{error}</div>}
      </div>

      {/* Results Section */}
      {prediction && (
        <div className="prediction-result">
          <div className="result-header">
            <h2>{prediction.title}</h2>
          </div>

          <div className="result-metrics">
            <div className="metric-card">
              <div className="metric-label">📺 Duration</div>
              <div className="metric-value">
                {formatDuration(prediction.duration_sec)}
              </div>
            </div>

            <div className="metric-card">
              <div className="metric-label">🏷️ Tags</div>
              <div className="metric-value">{prediction.tags_count}</div>
            </div>

            <div className="metric-card">
              <div className="metric-label">✨ Model Accuracy</div>
              <div className="metric-value">
                {(prediction.model_accuracy * 100).toFixed(1)}%
              </div>
            </div>
          </div>

          {/* Prediction Card */}
          <div className="prediction-card">
            <div className="prediction-label">Predicted Views</div>
            <div className="prediction-value">
              {formatViews(prediction.predicted_views)}
            </div>
            <div className="prediction-subtext">
              ≈ {prediction.predicted_views.toLocaleString()} views
            </div>
          </div>

          {/* Insights */}
          <div className="insights-section">
            <h3>💡 Key Insights</h3>
            <div className="insights-list">
              <div className="insight-item">
                <span className="insight-icon">📊</span>
                <span>
                  {prediction.duration_sec < 300
                    ? "This is a short video. Consider adding more content to increase views."
                    : prediction.duration_sec > 1200
                      ? "This is a long video. Make sure it holds viewer attention!"
                      : "Video duration is optimal for audience engagement."}
                </span>
              </div>
              <div className="insight-item">
                <span className="insight-icon">🏷️</span>
                <span>
                  {prediction.tags_count < 5
                    ? `Only ${prediction.tags_count} tags. Add more tags to improve discoverability.`
                    : prediction.tags_count > 30
                      ? `${prediction.tags_count} tags is quite a lot. Consider optimizing for relevance.`
                      : `${prediction.tags_count} tags is a good amount for discoverability.`}
                </span>
              </div>
              <div className="insight-item">
                <span className="insight-icon">📈</span>
                <span>
                  Based on the model trained on 1,000+ YouTube videos, this
                  prediction has an R² accuracy of{" "}
                  {(prediction.model_accuracy * 100).toFixed(1)}%.
                </span>
              </div>
            </div>
          </div>

          {/* Try Another */}
          <button
            onClick={() => {
              setYoutubeUrl("");
              setPrediction(null);
            }}
            className="try-another-button"
          >
            Try Another Video
          </button>
        </div>
      )}

      {/* Loading State */}
      {loading && (
        <div className="loading-section">
          <div className="loading-spinner"></div>
          <p>Analyzing video and predicting views...</p>
        </div>
      )}

      {/* Empty State */}
      {!prediction && !loading && !error && (
        <div className="empty-state">
          <p>Paste a YouTube URL above to get started</p>
        </div>
      )}
    </div>
  );
}

export default Predictor;
