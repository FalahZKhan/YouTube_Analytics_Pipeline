import React, { useEffect, useState } from 'react';
import { Bar } from 'react-chartjs-2';
import axios from 'axios';

function TagsVsViewsChart() {
  const [chartData, setChartData] = useState(null);
  const [insight, setInsight] = useState('');

  useEffect(() => {
    axios.get('http://127.0.0.1:5000/api/tag-view-correlation')
      .then(res => {
        setChartData({
          labels: res.data.labels,
          datasets: [{
            label: 'Avg Views',
            data: res.data.data,
            backgroundColor: '#986969ff',
            borderRadius: 6,
          }]
        });
        setInsight(res.data.insight || '');
      });
  }, []);

  return (
    <div className="chart-card" style={{ background: '#1a1a1a', padding: '1rem', borderRadius: '10px' }}>
      <h3 style={{ color: '#FF4C4C'}}>Tags vs Average Views</h3>
      {chartData ? (
        <Bar
          data={chartData}
          options={{
            plugins: {
              legend: { labels: { color: '#fff' } },
            },
            scales: {
              x: { title: { display: true, text: 'Number of Tags', color: '#fff' }, ticks: { color: '#fff' } },
              y: { title: { display: true, text: 'Average Views', color: '#fff' }, ticks: { color: '#fff' } }
            }
          }}
        />
      ) : (
        <p style={{ color: '#aaa' }}>Loading tag-view charts...</p>
      )}
      {insight && <p style={{ marginTop: '1rem', color: '#eee' }}>{insight}</p>}
    </div>
  );
}

export default TagsVsViewsChart;
