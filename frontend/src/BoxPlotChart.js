import React, { useEffect, useState } from 'react';
import Plot from 'react-plotly.js';
import axios from 'axios';

function BoxPlotChart() {
  const [plotData, setPlotData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [insights, setInsights] = useState([]);

  useEffect(() => {
    axios.get('http://127.0.0.1:5000/api/boxplot-data')
      .then(res => {
        const viewsData = res.data.data;
        const hoverData = res.data.hover;

        const traces = Object.keys(viewsData).map(duration => {
          const hover = hoverData[duration];

          return {
            y: viewsData[duration],
            type: 'box',
            name: duration,
            boxpoints: 'outliers',
            jitter: 0.3,
            whiskerwidth: 0.2,
            fillcolor: 'rgba(255, 0, 0, 0.2)', // light red
            marker: {
              color: '#FF1C1C', // red dots
              outliercolor: '#FF4C4C',
              line: { outliercolor: '#FF4C4C', width: 2 }
            },
            line: { color: '#FF0000' }, // red box line
            hovertemplate: `
<b>%{x}</b><br>
📊 Views: %{y}<br>
📌 Median: ${hover.median}<br>
🎞 Video Count: ${hover.count}<br>
🔥 Outliers: ${hover.outliers}<br>
📈 IQR: ${hover.iqr}<extra></extra>
            `
          };
        });

        setPlotData(traces);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error loading boxplot data:", err);
        setLoading(false);
      });

    axios.get('http://127.0.0.1:5000/api/boxplot-insights')
      .then(res => {
        setInsights(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error loading boxplot insights:", err);
        setLoading(false);
      });

  }, []);

  if (loading) return <p style={{ color: '#ccc' }}>Loading box plot...</p>;

  return (
    <div style={{ marginTop: '2rem' }}>
      <h4 style={{ color: '#FF4C4C' }}>How the Distribution of Views can be studied to understand the Behavior of Videos and their Number of Views?</h4>

      <Plot
        data={plotData}
        layout={{
          title: {
            text: 'Box Plot of Views by Duration',
            font: { color: '#FF4C4C', size: 18, style: '"Michroma", sans-serif' },
            xref: 'container',
          },
          font: { color: '#FFFFFF', size: 13 },
          paper_bgcolor: '#121212',
          plot_bgcolor: '#1A1A1A',
          autosize:true,
          width:undefined,
          height:450,
          yaxis: {
            title: 'Views',
            zeroline: false,
            tickformat: ',d',
            gridcolor: '#2c2c2c'
          },
          xaxis: {
            tickfont: { size: 12, color: '#fff' },
            gridcolor: '#2c2c2c'
          },
          boxmode: 'group',
          margin: { t: 50, l: 50, r: 30, b: 50 },
          hoverlabel: {
            bgcolor: '#1c1c1c',
            font: { size: 12, color: '#fff' },
            bordercolor: '#FF4C4C'
          },
          transition: {
            duration: 500,
            easing: 'cubic-in-out'
          }
        }}
        config={{
          responsive: true,
          displayModeBar: false
        }}
         useResizeHandler={true}
  style={{ width: "100%", height: "100%" }}
      />
      {insights.length > 0 && (
  <div style={{
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: '2rem',
    marginTop: '2rem',
    flexWrap: 'wrap'
  }}>
    {/* Image on the Left */}
    <div style={{ flex: '1', textAlign: 'center', minWidth: '280px' }}>
      <img
        src="/boxplot1.png"
        alt="Box Plot Explanation"
        style={{
          width: '100%',
          maxWidth: '700px',
          borderRadius: '8px',
        }}
      />
    </div>

    {/* Insights on the Right */}
    <div style={{
      flex: '1',
      background: '#1c1c1c',
      padding: '1rem',
      borderRadius: '8px',
      borderLeft: '5px solid #f56868',
      color: '#ffffff',
      fontSize: '0.95rem',
      lineHeight: '1.6',
      minWidth: '500px',
      maxWidth: '1100px'
    }}>
      <h4 style={{ color: '#FF4C4C', marginBottom: '0.8rem' }}>Boxplot-Based Insights</h4>
        {insights.map((line, idx) => (
          <ol key={idx} style={{ marginBottom: '0.4rem' }}>{line}</ol>
        ))}
    </div>
  </div>
)}
    </div>
  );
}

export default BoxPlotChart;
