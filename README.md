#  YouTube Analytics Pipeline

A full-stack data science analytics platform that analyzes YouTube video performance using preprocessing, exploratory data analysis (EDA), visualization, and interactive dashboards.

---

##  Overview

This project explores patterns behind YouTube video performance using a complete analytics workflow. It processes video metadata, generates insights, visualizes trends, and presents findings through an interactive dashboard.

The platform combines:

-  Data preprocessing
-  Statistical analysis
-  Data visualization
-  REST APIs
-  Frontend dashboard integration

The goal is to understand factors affecting:

- Video popularity
- Viewer engagement
- Viral potential
- Performance trends

---

#  Features

## 📊 Data Analysis
- Exploratory Data Analysis (EDA)
- Correlation analysis
- Statistical summaries
- Quartile categorization
- Feature engineering
- Log transformation

## 📈 Visualizations
- Scatter plots
- Box plots
- Heatmaps
- Bar charts
- WordClouds
- Distribution graphs

## 🌐 Full-Stack Architecture
- Flask backend APIs
- React frontend dashboard
- Dynamic graph rendering
- Interactive analytics display

## 🔍 Insight Generation
- Automated analytical insights
- Performance trend identification
- Engagement analysis

---

# 🛠️ Tech Stack

## Backend
- Python
- Flask
- Pandas
- NumPy
- Matplotlib
- Seaborn

## Frontend
- React.js
- Axios
- CSS

## Data Science Concepts Used
- Data preprocessing
- Feature engineering
- Log normalization
- Statistical analysis
- Correlation analysis
- Visualization engineering

---

# 🏗️ Project Architecture

```text
Dataset
   ↓
Data Preprocessing
   ↓
Exploratory Data Analysis
   ↓
Visualization Generation
   ↓
Flask REST API
   ↓
React Dashboard
```

---

# 📂 Project Structure

```text
youtube-analytics-pipeline/
│
├── backend/
│   ├── app.py
│   ├── analysis/
│   ├── graphs/
│   ├── data/
│   ├── utils/
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── screenshots/
├── README.md
└── .gitignore
```

---

# ⚙️ Installation & Setup

## 1️⃣ Clone Repository

```bash
git clone https://github.com/your-username/youtube-analytics-pipeline.git

cd youtube-analytics-pipeline
```

---

## 2️⃣ Backend Setup

```bash
cd backend

pip install -r requirements.txt

python app.py
```

Backend runs on:

```text
http://127.0.0.1:5000
```

---

## 3️⃣ Frontend Setup

```bash
cd frontend

npm install

npm start
```

Frontend runs on:

```text
http://localhost:3000
```

---

# 📡 API Endpoints

## Get Insights

```http
GET /api/insights
```

Returns generated analytical insights.

---

## Get Visualization Graphs

```http
GET /api/graph/<filename>
```

Returns generated visualization images.

---

# 📊 Sample Visualizations

The project generates multiple analytical visualizations including:

- Correlation Heatmap
- Views vs Tags Scatterplot
- Duration vs Views Boxplot
- WordCloud Analysis
- Category-wise Performance Charts

---

# 🧠 Learning Outcomes

This project demonstrates understanding of:

- Data preprocessing pipelines
- Exploratory data analysis
- REST API development
- Frontend-backend integration
- Dashboard engineering
- Statistical visualization
- Data-driven insight generation

---

# 🔥 Future Improvements

## 🤖 Machine Learning Integration
- View prediction model
- Viral video classification
- Engagement prediction

## 📈 Advanced Analytics
- NLP-based title analysis
- Sentiment analysis
- Trend detection
- Recommendation engine

## ☁️ Deployment & Scaling
- Docker support
- Cloud deployment
- CI/CD pipelines
- Database integration

## 👤 User Features
- CSV upload support
- User authentication
- Personalized dashboards

---

# 💡 Future Advanced Version

This project can evolve into a complete:

# **Full-Stack YouTube Analytics & Prediction Pipeline**

with:

- Machine learning models
- Real-time YouTube API integration
- Automated retraining pipelines
- AI-powered recommendations
- Streaming analytics

---

# 🧪 Example Data Science Operations Used

```python
df['log_views'] = np.log1p(df['views'])
```

```python
df['engagement_rate'] = (
    df['likes'] + df['comments']
) / df['views']
```

---

# 📸 Screenshots

Add screenshots of:
- Dashboard UI
- Heatmaps
- Graphs
- Insights panel

Example:

```text
screenshots/dashboard.png
screenshots/heatmap.png
```

---

# 📝 Recommended `.gitignore`

```gitignore
node_modules/
__pycache__/
.env
*.pyc
graphs/*.png
```

---

# 👨‍💻 Author

Developed as a full-stack data science project focused on YouTube analytics, visualization, and insight generation.

---

# ⭐ Final Note

This project is more than a simple data analysis notebook.

It combines:
- analytics
- APIs
- visualization
- frontend engineering
- backend services

into a complete interactive analytics platform.
