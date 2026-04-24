import React, { useState, useEffect } from 'react';
import api from '../api';

function Schemes() {
  const [schemes, setSchemes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSchemes();
  }, []);

  const fetchSchemes = async () => {
    try {
      const response = await api.get('core/schemes/');
      setSchemes(response.data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching schemes", error);
      setLoading(false);
    }
  };

  return (
    <div>
      <h2 className="auth-title" style={{ textAlign: 'left', marginBottom: '1rem' }}>Government Schemes</h2>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Explore financial support and initiatives for Indian farmers.</p>
      
      {loading ? (
        <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-secondary)' }}>Loading schemes...</div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {schemes.map(s => (
            <div key={s.id} className="glass-panel" style={{ padding: '1.5rem', width: '100%', maxWidth: 'none' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ fontSize: '1.25rem', color: 'var(--text-primary)' }}>{s.title}</h3>
                <span style={{ background: '#dcfce7', color: '#16a34a', padding: '0.25rem 0.75rem', borderRadius: 'full', fontSize: '0.85rem', fontWeight: '500' }}>
                  {s.state || 'All India'}
                </span>
              </div>
              <p style={{ marginTop: '0.75rem', color: 'var(--text-secondary)' }}>{s.description}</p>
              {s.eligibility && (
                <div style={{ marginTop: '0.75rem', fontSize: '0.9rem', padding: '0.5rem', background: '#f8fafc', borderRadius: '4px' }}>
                  <strong>Eligibility:</strong> {s.eligibility}
                </div>
              )}
              {s.link ? (
                <a href={s.link} target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ display: 'inline-block', marginTop: '1rem', width: 'auto', padding: '0.5rem 1rem', textDecoration: 'none' }}>
                  Apply / View Details
                </a>
              ) : (
                <button className="btn-primary" style={{ marginTop: '1rem', width: 'auto', padding: '0.5rem 1rem', opacity: 0.7 }} disabled>
                  More info at nearest CSC
                </button>
              )}
            </div>
          ))}
          {schemes.length === 0 && (
            <div style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: '2rem' }}>
              No schemes available at the moment.
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default Schemes;
