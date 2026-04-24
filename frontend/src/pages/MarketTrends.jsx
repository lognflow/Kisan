import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import api from '../api';

function MarketTrends() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMarketData();
  }, []);

  const fetchMarketData = async () => {
    try {
      const response = await api.get('core/market-prices/');
      // Process data for charts
      const rawData = response.data;

      // Group by date to combine crop prices
      const groupedData = {};
      rawData.forEach(item => {
        const dateStr = new Date(item.date).toLocaleDateString();
        if (!groupedData[dateStr]) {
          groupedData[dateStr] = { date: dateStr };
        }
        groupedData[dateStr][item.crop_name] = parseFloat(item.price_per_quintal);
      });

      // Convert to array and sort by date ascending
      const chartData = Object.values(groupedData).sort((a, b) => new Date(a.date) - new Date(b.date));
      setData(chartData);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching market data", error);
      setLoading(false);
    }
  };

  const colors = {
    'Tomato': '#ef4444',
    'Potato': '#eab308',
    'Onion': '#a855f7',
    'Wheat': '#f59e0b',
    'Rice (Paddy)': '#10b981',
    'Cotton': '#3b82f6',
    'Soyabean': '#6366f1'
  };

  // Get unique crop names from the data to generate lines dynamically
  const getCrops = () => {
    const crops = new Set();
    data.forEach(item => {
      Object.keys(item).forEach(key => {
        if (key !== 'date') crops.add(key);
      });
    });
    return Array.from(crops);
  };

  return (
    <div style={{ paddingBottom: '2rem' }}>
      <h2 className="auth-title" style={{ textAlign: 'left', marginBottom: '1rem' }}>APMC Market Trends</h2>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Track historical prices of various commodities across APMC markets to make informed selling decisions.</p>

      <div className="glass-panel" style={{ width: '100%', maxWidth: 'none', padding: '2rem' }}>
        <h3 style={{ marginBottom: '2rem', color: 'var(--text-primary)' }}>Price per Quintal (₹) - Last 30 Days</h3>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '3rem' }}>Loading market data...</div>
        ) : data.length > 0 ? (
          <div style={{ height: '500px', width: '100%' }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={data}
                margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="date" stroke="#64748b" tick={{ fontSize: 12 }} />
                <YAxis stroke="#64748b" tick={{ fontSize: 12 }} />
                <Tooltip
                  contentStyle={{ backgroundColor: 'rgba(255, 255, 255, 0.9)', borderRadius: '8px', border: '1px solid #cbd5e1' }}
                  itemStyle={{ fontWeight: 'bold' }}
                />
                <Legend wrapperStyle={{ paddingTop: '20px' }} />

                {getCrops().map(crop => (
                  <Line
                    key={crop}
                    type="monotone"
                    dataKey={crop}
                    stroke={colors[crop] || '#10b981'}
                    strokeWidth={3}
                    activeDot={{ r: 8 }}
                    dot={{ r: 4, strokeWidth: 2 }}
                  />
                ))}
              </LineChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '3rem' }}>No historical data available.</div>
        )}
      </div>
    </div>
  );
}

export default MarketTrends;
