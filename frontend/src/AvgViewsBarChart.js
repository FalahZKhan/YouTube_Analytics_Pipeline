import React, { useEffect, useState } from 'react';
import { Bar } from 'react-chartjs-2';
import axios from 'axios';
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(BarElement, CategoryScale, LinearScale, Title, Tooltip, Legend);

function AvgViewsBarChart() {
  const [chartData, setChartData] = useState(null);
  const [selectedDuration, setSelectedDuration] = useState("All");
  const [insight, setInsight] = useState("");
  const [details, setDetails] = useState([]);
  const [hasValidData, setHasValidData] = useState(true);
  const [summary, setSummary] = useState([]);
  const [caution, setCaution] = useState("");
  const [extraInsights, setExtraInsights] = useState("");

  const durationOptions = ["All", "Short", "Medium", "Long", "Very Long"];

  const fetchChartData = (duration) => {
    axios.get(`http://127.0.0.1:5000/api/chart/avg-views-duration?duration=${duration}`)
      .then(response => {
        const res = response.data;

        if (!res || !Array.isArray(res.labels) || !Array.isArray(res.data)) {
          setChartData(null);
          setHasValidData(false);
          setInsight("No data available (invalid structure).");
          return;
        }

        const labels = res.labels;
        const data = res.data.map(val => parseFloat(val));
        const hasData = data.some(val => val > 0);

        if (!hasData) {
          setChartData(null);
          setHasValidData(false);
          setInsight("No data available for this filter.");
          return;
        }

        setHasValidData(true);
        setChartData({
          labels: labels,
          datasets: [
            {
              label: 'Average Views',
              data: data,
              backgroundColor: '#ee5555ff', // Softer YouTube Red
              borderRadius: 6,
            }
          ]
        });
        setInsight(res.insight || "");
        setDetails(res.details || []);
        setSummary(res.summary || []);
        setCaution(res.caution || "");
        setExtraInsights(res.extra_insights || "");
      })
      .catch(() => {
        setChartData(null);
        setHasValidData(false);
        setInsight("Error loading chart.");
      });
  };

  useEffect(() => {
    fetchChartData(selectedDuration);
  }, [selectedDuration]);

  return (
    <div className="chart-card">
    <div style={{ background: '#1A1A1A', padding: '1.5rem', borderRadius: '10px', marginBottom: '2rem' }}>
    <div
        style={{
          maxWidth: '1400px',
          width: '100%',
          margin: '0 auto',
          padding: '2rem',
          background: '#1A1A1A',
          borderRadius: '10px'
        }}
      >
      <h3 style={{ color: '#FF4C4C' , alignItems:'center'}}>📊 How Duration of the Video affects the Number of Views and Virality of the Content? </h3>

      <label style={{ color: '#FFFFFF', marginRight: '1rem' }}>
        Filter by duration:
      </label>
      <select
        value={selectedDuration}
        onChange={e => setSelectedDuration(e.target.value)}
        style={{
          padding: '0.4rem',
          borderRadius: '6px',
          backgroundColor: '#2C2C2C',
          fontFamily: 'Tahoma',
          color: '#FFFFFF',
          border: '1px solidrgb(153, 70, 70)'
        }}
      >
        {durationOptions.map(option => (
          <option key={option} value={option}>{option}</option>
        ))}
      </select>

      {hasValidData && chartData ? (
        <Bar
          key={selectedDuration}
          data={chartData}
          options={{
            responsive: true,
            plugins: {
              legend: {
                position: 'top',
                labels: { color: '#FFFFFF' }
              },
              title: {
                display: true,
                color: '#FF4C4C',
                font: { size: 20 }
              },
            },
            scales: {
              x: { ticks: { color: '#FFFFFF' } },
              y: {
                beginAtZero: true,
                ticks: { color: '#FFFFFF' },
                title: { display: true, text: 'Average Views', color: '#FF4C4C' }
              }
            },
          }}
        />
      ) : (
        <p style={{ color: 'lightgray', marginTop: '1rem' }}>
          {insight || "No data available for this filter."}
        </p>
      )}

      {/*Insight */}
      {insight && hasValidData && (
        <div className='insight-card'
          style={{
            marginTop: '2rem',
            background: '#1E1E1E',
            padding: '1.2rem',
            borderRadius: '10px',
            borderLeft: '6px solid #FF0000',
            color: '#FFFFFF'
          }}
        >
          <h4 style={{ color: '#FF4C4C', marginBottom: '0.6rem' }}>📌 Insight</h4>
          <p style={{ fontSize: '1rem', marginBottom: '1rem' }}>{insight}</p>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: '0.75rem'
          }}>
            {details.map((line, idx) => (
              <div
                key={idx}
                style={{
                  background: '#2D2D2D',
                  padding: '0.75rem',
                  borderRadius: '6px',
                  borderLeft: '4px solid #FF4C4C',
                  color: '#DDDDDD'
                }}
              >
                {line}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Caution */}
      {caution && (
        <div style={{
          marginTop: '1rem',
          padding: '1rem',
          borderRadius: '6px',
          background: '#402020',
          color: '#FFBABA'
        }}>
          {caution}
        </div>
      )}

      {/* Summary */}
      {summary.length > 0 && (
        <div style={{
          marginTop: '1.5rem',
          background: '#1E1E1E',
          padding: '1rem',
          borderRadius: '10px',
          overflowX: 'auto'
        }}>
          <h4 style={{ color: '#FF4C4C', marginBottom: '0.8rem' }}>📊 Category-wise Breakdown</h4>
          <table style={{ width: '100%', color: '#FFFFFF', borderCollapse: 'collapse' }}>
            <thead style={{ background: '#2A2A2A' }}>
              <tr>
                <th style={{ padding: '8px' }}>Duration</th>
                <th style={{ padding: '8px' }}>Avg Views</th>
                <th style={{ padding: '8px' }}>Total Views</th>
                <th style={{ padding: '8px' }}>Video Count</th>
              </tr>
            </thead>
            <tbody>
              {summary.map((row, idx) => (
                <tr key={idx} style={{ background: idx % 2 === 0 ? '#2D2D2D' : '#1C1C1C' }}>
                  <td style={{ padding: '8px' }}>{row.duration}</td>
                  <td style={{ padding: '8px' }}>{row.avg_views.toLocaleString()}</td>
                  <td style={{ padding: '8px' }}>{row.total_views.toLocaleString()}</td>
                  <td style={{ padding: '8px' }}>{row.video_count}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Extra Insight */}
      {extraInsights && (
        <div style={{
          marginTop: '1.5rem',
          background: '#2A2A2A',
          padding: '1rem',
          borderLeft: '6px solid #FF4C4C',
          borderRadius: '8px',
          color: '#EEE'
        }}>
          <p>{extraInsights}</p>
        </div>
      )}
    </div>
    </div>
    </div>
  );
}

export default AvgViewsBarChart;
