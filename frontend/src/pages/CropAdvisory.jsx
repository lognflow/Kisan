import React, { useState } from 'react';
import api from '../api';

function CropAdvisory() {
  const [cropData, setCropData] = useState({ soil_ph: '', temperature: '', rainfall: '' });
  const [cropResult, setCropResult] = useState(null);
  const [loadingCrop, setLoadingCrop] = useState(false);

  const [diseaseImage, setDiseaseImage] = useState(null);
  const [diseaseResult, setDiseaseResult] = useState(null);
  const [loadingDisease, setLoadingDisease] = useState(false);

  const handleCropSubmit = async (e) => {
    e.preventDefault();
    setLoadingCrop(true);
    try {
      const response = await api.post('core/recommend-crop/', cropData);
      setCropResult(response.data);
    } catch (error) {
      console.error("Error fetching crop recommendation", error);
    } finally {
      setLoadingCrop(false);
    }
  };

  const handleDiseaseSubmit = async (e) => {
    e.preventDefault();
    if (!diseaseImage) return;

    setLoadingDisease(true);
    const formData = new FormData();
    formData.append('image', diseaseImage);

    try {
      const response = await api.post('core/detect-disease/', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setDiseaseResult(response.data);
    } catch (error) {
      console.error("Error detecting disease", error);
    } finally {
      setLoadingDisease(false);
    }
  };

  return (
    <div>
      <h2 className="auth-title" style={{ textAlign: 'left', marginBottom: '1rem' }}>AI Crop & Disease Advisory</h2>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Get machine-learning based recommendations and plant disease analysis.</p>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
        
        {/* Crop Recommendation Section */}
        <div>
          <h3 style={{ marginBottom: '1rem', color: 'var(--text-primary)' }}>🌱 Crop Recommendation</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            <div className="glass-panel" style={{ width: '100%', maxWidth: 'none' }}>
              <form onSubmit={handleCropSubmit}>
                <div className="form-group">
                  <label className="form-label">Soil pH Level</label>
                  <input type="number" step="0.1" className="form-input" value={cropData.soil_ph} onChange={(e) => setCropData({...cropData, soil_ph: e.target.value})} placeholder="e.g. 6.5" required />
                </div>
                <div className="form-group">
                  <label className="form-label">Temperature (°C)</label>
                  <input type="number" className="form-input" value={cropData.temperature} onChange={(e) => setCropData({...cropData, temperature: e.target.value})} placeholder="e.g. 26" required />
                </div>
                <div className="form-group">
                  <label className="form-label">Rainfall (mm)</label>
                  <input type="number" className="form-input" value={cropData.rainfall} onChange={(e) => setCropData({...cropData, rainfall: e.target.value})} placeholder="e.g. 100" required />
                </div>
                <button type="submit" className="btn-primary" disabled={loadingCrop}>
                  {loadingCrop ? 'Analyzing...' : 'Generate Recommendation'}
                </button>
              </form>
            </div>

            {cropResult && (
              <div className="glass-panel" style={{ width: '100%', maxWidth: 'none', background: 'linear-gradient(to bottom right, #f0fdf4, #ffffff)', border: '1px solid #16a34a' }}>
                <h3 style={{ color: '#16a34a', marginBottom: '1rem' }}>Recommendation Output</h3>
                <div style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>
                  <strong>Suggested Crop:</strong> <span style={{ fontSize: '1.5rem', color: '#15803d', fontWeight: 'bold' }}>{cropResult.recommended_crop || cropResult.crop}</span>
                </div>
                <div style={{ marginBottom: '1rem' }}>
                  <strong>Confidence Score:</strong> <span style={{ color: '#16a34a' }}>{cropResult.confidence_score ? (cropResult.confidence_score * 100).toFixed(0) + '%' : cropResult.confidence}</span>
                </div>
                <div style={{ padding: '1rem', background: '#dcfce7', borderRadius: '8px', color: '#15803d' }}>
                  <strong>Advice:</strong> {cropResult.advice}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Disease Detection Section */}
        <div>
          <h3 style={{ marginBottom: '1rem', color: 'var(--text-primary)' }}>🔬 Plant Disease Detection</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            <div className="glass-panel" style={{ width: '100%', maxWidth: 'none' }}>
              <form onSubmit={handleDiseaseSubmit}>
                <div className="form-group">
                  <label className="form-label">Upload Leaf Image</label>
                  <input 
                    type="file" 
                    accept="image/*" 
                    className="form-input" 
                    onChange={(e) => setDiseaseImage(e.target.files[0])} 
                    required 
                    style={{ padding: '0.5rem' }}
                  />
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>Upload a clear image of the affected plant leaf.</p>
                </div>
                <button type="submit" className="btn-primary" disabled={loadingDisease || !diseaseImage}>
                  {loadingDisease ? 'Analyzing Image...' : 'Detect Disease'}
                </button>
              </form>
            </div>

            {diseaseResult && (
              <div className="glass-panel" style={{ width: '100%', maxWidth: 'none', background: 'linear-gradient(to bottom right, #fff1f2, #ffffff)', border: '1px solid #e11d48' }}>
                <h3 style={{ color: '#e11d48', marginBottom: '1rem' }}>Analysis Results</h3>
                <div style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>
                  <strong>Detected Condition:</strong> <span style={{ fontSize: '1.5rem', color: '#be123c', fontWeight: 'bold' }}>{diseaseResult.disease}</span>
                </div>
                <div style={{ marginBottom: '1rem' }}>
                  <strong>Confidence Score:</strong> <span style={{ color: '#e11d48' }}>{(diseaseResult.confidence_score * 100).toFixed(0)}%</span>
                </div>
                <div style={{ padding: '1rem', background: '#ffe4e6', borderRadius: '8px', color: '#be123c' }}>
                  <strong>Treatment Suggestion:</strong> {diseaseResult.treatment_suggestion}
                </div>
              </div>
            )}
          </div>
        </div>
        
      </div>
    </div>
  );
}

export default CropAdvisory;
