import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './App.css';
import AvgViewsBarChart from './AvgViewsBarChart';
import BoxPlotChart from './BoxPlotChart';
import TagsVsViewsChart from './TagsVsViewsChart';

function Dashboard() {
  const [insights, setInsights] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('http://127.0.0.1:5000/api/insights')
      .then(response => {
        setInsights(response.data);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error fetching insights:', error);
        setLoading(false);
      });
  }, []);

  const graphList = [
    'duration_vs_views.png',
    'tags_vs_views.png',
    'avg_views_by_duration.png',
    'title_wordcloud.png',
    'correlation_heatmap.png',
    'top5_corr_with_views.png',
  ];

  const getTitleFromFilename = (filename) =>
    filename.replace('.png', '').replace(/_/g, ' ');

  return (
    <div className="App">

      <h2>Data-Driven YouTube Video Analytics</h2>

      {loading ? (
        <p>Loading insights...</p>
      ) : (
        <>
          <div className="interactive-section">
            <h3>Interactive Chart - Avg Views by Duration</h3>
            <AvgViewsBarChart />
            <BoxPlotChart />
          </div>
          <div className="interactive-section">
          <h3> Tag-Based Analytics</h3>
          <TagsVsViewsChart />
          </div>
          <div className="graphs">
            <h3>Static Graphs</h3>
            {graphList.map(filename => {
              const key = filename.replace('.png', '');
              return (
                <div key={filename} className="graph-item">
                  <h4>{getTitleFromFilename(filename)}</h4>
                  <img
                    src={`http://127.0.0.1:5000/api/graph/${filename}`}
                    alt={filename}
                    width="600"
                  />
                  {insights[key] && (
                    <p className="insight-note">Insight: {insights[key]}</p>
                  )}
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}

export default Dashboard;
