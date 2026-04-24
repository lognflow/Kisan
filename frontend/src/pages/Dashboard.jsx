import React, { useState, useEffect } from 'react';
import api from '../api';
import { Link } from 'react-router-dom';

function Dashboard() {
  const [profile, setProfile] = useState({
    name: 'Farmer',
    location: 'India',
    crop: 'Various'
  });

  const [marketPrices, setMarketPrices] = useState([]);
  const [schemes, setSchemes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      // Try to fetch profile, but don't fail completely if it fails
      try {
        const userRes = await api.get('users/profile/');
        if (userRes.data) {
          setProfile(prev => ({
            ...prev,
            name: userRes.data.first_name || userRes.data.username || 'Farmer'
          }));
        }
      } catch (e) {
        console.warn("Could not fetch profile", e);
      }

      // Fetch market prices
      const marketRes = await api.get('core/market-prices/');
      if (marketRes.data) {
        setMarketPrices(marketRes.data.slice(0, 3)); // Get top 3
      }

      // Fetch schemes
      const schemesRes = await api.get('core/schemes/');
      if (schemesRes.data) {
        setSchemes(schemesRes.data.slice(0, 3)); // Get top 3
      }

    } catch (error) {
      console.error("Error fetching dashboard data:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div style={{ textAlign: 'center', padding: '3rem' }}>Loading your dashboard...</div>;
  }

  return (
    <div className="dashboard-container">
      <header style={{
        marginBottom: '2rem',
        backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.6)), url("/images/hero_bg.png")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        padding: '3rem 2rem',
        borderRadius: '12px',
        color: 'white',
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
      }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>Welcome back, {profile.name}! 👋</h1>
        <p style={{ color: '#e2e8f0', fontSize: '1.1rem' }}>Based in {profile.location} | Active Crop: {profile.crop}</p>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        {/* Weather Widget */}
        <div className="glass-panel" style={{ padding: '1.5rem', width: 'auto', maxWidth: 'none' }}>
          <h3 style={{ marginBottom: '1rem', color: 'var(--accent-color)' }}>⛅ Local Weather</h3>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <span style={{ fontSize: '3rem' }}>32°C</span>
            <div>
              <p style={{ fontWeight: '500' }}>Partly Cloudy</p>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Humidity: 60%</p>
            </div>
          </div>
          <p style={{ marginTop: '1rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
            Suggestion: Good time for light irrigation.
          </p>
        </div>

        {/* Market Widget */}
        <div className="glass-panel" style={{ padding: '1.5rem', width: 'auto', maxWidth: 'none' }}>
          <h3 style={{ marginBottom: '1rem', color: 'var(--accent-color)' }}>📈 Latest APMC Prices</h3>
          {marketPrices.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1rem' }}>
              {marketPrices.map(mp => (
                <div key={mp.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '0.5rem', borderBottom: '1px solid #f1f5f9' }}>
                  <div>
                    <div style={{ fontWeight: 'bold' }}>{mp.crop_name}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{mp.market_location}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '1.1rem', fontWeight: 'bold', color: 'var(--text-primary)' }}>₹{mp.price_per_quintal}</div>
                    <div style={{ fontSize: '0.8rem', color: mp.change_today >= 0 ? '#10b981' : '#ef4444' }}>
                      {mp.change_today >= 0 ? '+' : ''}₹{mp.change_today}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>No recent market data.</p>
          )}
          <Link to="/market-trends" className="btn-primary" style={{ padding: '0.5rem', fontSize: '0.9rem', display: 'inline-block', textAlign: 'center', textDecoration: 'none' }}>View Detailed Trends</Link>
        </div>

        {/* Government Schemes */}
        <div className="glass-panel" style={{ padding: '1.5rem', width: 'auto', maxWidth: 'none' }}>
          <h3 style={{ marginBottom: '1rem', color: 'var(--accent-color)' }}>🏛️ Recommended Schemes</h3>
          {schemes.length > 0 ? (
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {schemes.map(s => (
                <li key={s.id} style={{ marginBottom: '0.8rem', paddingBottom: '0.8rem', borderBottom: '1px solid var(--border-color)' }}>
                  <strong>{s.title}</strong>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{s.description.substring(0, 60)}...</p>
                </li>
              ))}
            </ul>
          ) : (
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>No schemes available.</p>
          )}
          <Link to="/schemes" className="btn-primary" style={{ padding: '0.5rem', fontSize: '0.9rem', display: 'inline-block', textAlign: 'center', textDecoration: 'none', marginTop: 'auto' }}>Browse All Schemes</Link>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
