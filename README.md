# 📊 YouTube Analytics Pipeline

A comprehensive full-stack data science analytics platform that analyzes YouTube video performance through preprocessing, exploratory data analysis (EDA), interactive visualizations, dynamic dashboards, and predictive modeling.

---

## 🎯 Overview

This project provides a complete analytics workflow to understand patterns behind YouTube video performance. It processes video metadata, generates actionable insights, visualizes trends, and delivers findings through an intuitive interactive dashboard.

**Key Capabilities:**
- Analyze video performance metrics at scale
- Compare multiple videos side-by-side
- Predict video popularity based on metadata
- Identify trends and patterns in your data

---

## ✨ Features

### 📈 Interactive Dashboard
Visualize comprehensive video performance metrics with multiple graph types and key insights.

**Includes:**
- Box plots for statistical distributions
- Word clouds for tag/title analysis
- Bar charts for category performance
- Key performance indicators (KPIs)

![Dashboard Preview](https://github.com/user-attachments/assets/d727b77e-4f8c-4978-96be-8d6de584f8e2)

### 🎬 Video Benchmark Tool
Compare up to 3 videos simultaneously to identify performance differences and understand competitive advantages.

**Features:**
- Side-by-side performance comparison
- Visual graphs for easy comparison
- Detailed comparison tables
- **AI-Powered Insights:** Uses Mistral (via Ollama) to explain why one video outperformed others
- **Optimized API Calls:** Redis caching stores previously retrieved categories, reducing redundant API calls

![Benchmark Tool Preview](https://github.com/user-attachments/assets/a5947224-4135-4c58-b227-722fb31095cc)

### 🔮 Video Popularity Predictor
Predict video view counts using machine learning based on video characteristics.

**Capabilities:**
- Predicts view count from video metadata
- Analyzes impact of tags and video duration
- Uses YouTube Data API v3 for real-time data extraction
- Powered by Linear Regression model

![Predictor Preview](https://github.com/user-attachments/assets/b0ea501a-1f95-47ed-a883-d577e7882002)

---

## 🛠 Tech Stack

### Backend
- **Python** - Core language
- **Flask** - Web framework
- **Pandas & NumPy** - Data manipulation and analysis
- **Matplotlib & Seaborn** - Data visualization
- **Scikit-learn** - Machine learning
- **Redis** - Caching layer
- **Pickle** - Model serialization

### Frontend
- **React.js** - UI framework
- **Axios** - HTTP client
- **CSS** - Styling

### AI & ML
- **Ollama Mistral** - LLM for AI insights
- **Linear Regression** - Popularity prediction model

### External Services
- **YouTube Data API v3** - Video metadata extraction

---

## 📚 Data Science Concepts

This project demonstrates:
- ✅ Data preprocessing and cleaning
- ✅ Feature engineering
- ✅ Log normalization
- ✅ Statistical analysis
- ✅ Correlation analysis
- ✅ Visualization design
- ✅ Machine learning model training and evaluation

---

## 📁 Project Structure

```
youtube-analytics-pipeline/
│
├── backend/
│   ├── app.py                 # Flask application entry point
│   ├── models/                # Trained ML models
│   ├── scripts/               # Data processing scripts
│   ├── graphs/                # Generated visualizations
│   ├── data/                  # Dataset files
│   ├── utils/                 # Helper functions and utilities
│   └── requirements.txt        # Python dependencies
│
├── frontend/
│   ├── src/                   # React components and pages
│   ├── public/                # Static assets
│   └── package.json           # npm dependencies
│
├── .gitignore
└── README.md
```

---

## ⚙️ Installation & Setup

### Prerequisites
- Python 3.8+
- Node.js 14+
- npm or yarn
- YouTube Data API v3 key
- Redis (optional, for caching features)
- Ollama with Mistral model (for AI insights)

### Step 1: Clone Repository

```bash
git clone https://github.com/FalahZKhan/youtube-analytics-pipeline.git
cd youtube-analytics-pipeline
```

### Step 2: Backend Setup

```bash
cd backend

# Install Python dependencies
pip install -r requirements.txt

# Set up environment variables
# Create a .env file with your YouTube API key:
# YOUTUBE_API_KEY=your_api_key_here

# Start the Flask server
python app.py
```

**Backend runs on:** `http://127.0.0.1:5000`

### Step 3: Frontend Setup

```bash
cd ../frontend

# Install Node dependencies
npm install

# Start the React development server
npm start
```

**Frontend runs on:** `http://localhost:3000`

---

## 📊 Data Science Workflow

1. **Data Ingestion** → Fetch video metadata from YouTube API
2. **Preprocessing** → Clean and normalize data
3. **Feature Engineering** → Extract meaningful features
4. **EDA** → Explore patterns and correlations
5. **Visualization** → Create insightful charts
6. **Modeling** → Train Linear Regression predictor
7. **Insights** → Generate AI-powered analysis
8. **Dashboard** → Present findings interactively

---

## 🚀 Future Enhancements

### Planned Features
- **User Authentication** - OAuth login for personalized experiences
- **Channel Analytics** - Direct integration with user YouTube channel data
- **Watch Duration Metrics** - Deep dive into viewer engagement
- **User History** - Track analysis history and saved comparisons
- **Database Integration** - Store user data and preferences
- **Advanced Models** - Implement ensemble methods and deep learning
- **Real-time Alerts** - Notify users of significant performance changes
- **Export Features** - Generate PDF/Excel reports
- **API Improvements** - Support for Shorts, Livestreams, and Playlists

---

## 🙏 Acknowledgments

- YouTube Data API v3 documentation
- Ollama and Mistral community
- React and Flask communities for excellent documentation
