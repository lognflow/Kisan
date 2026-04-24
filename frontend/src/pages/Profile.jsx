import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../api';

function Profile() {
  const { user, checkUserStatus } = useContext(AuthContext);
  const [formData, setFormData] = useState({});
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (user) {
      if (user.role === 'FARMER' && user.farmer_profile) {
        setFormData(user.farmer_profile);
      } else if (user.role === 'BUYER' && user.buyer_profile) {
        setFormData(user.buyer_profile);
      } else if (user.role === 'EXPERT' && user.expert_profile) {
        setFormData(user.expert_profile);
      }
    }
  }, [user]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      await api.patch('users/profile/update/', formData);
      setMessage('Profile updated successfully!');
      await checkUserStatus(); // Refresh global user object
    } catch (error) {
      console.error("Error updating profile", error);
      setMessage('Error updating profile.');
    }
  };

  if (!user) return null;

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', paddingTop: '2rem' }}>
      <h2 className="auth-title" style={{ textAlign: 'left', marginBottom: '1rem' }}>Your Profile</h2>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Manage your {user.role.toLowerCase()} account information.</p>
      
      {message && (
        <div style={{ padding: '1rem', background: message.includes('success') ? '#dcfce7' : '#fee2e2', color: message.includes('success') ? '#16a34a' : '#b91c1c', borderRadius: '8px', marginBottom: '1.5rem' }}>
          {message}
        </div>
      )}

      <div className="glass-panel" style={{ width: '100%', maxWidth: 'none' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '2rem', paddingBottom: '1.5rem', borderBottom: '1px solid var(--border-color)' }}>
          <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'var(--accent-color)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.5rem', fontWeight: 'bold', textTransform: 'uppercase' }}>
            {user.username.charAt(0)}
          </div>
          <div>
            <h3 style={{ fontSize: '1.5rem', margin: '0 0 0.5rem 0' }}>{user.first_name} {user.last_name || user.username}</h3>
            <span style={{ background: '#f1f5f9', padding: '0.25rem 0.75rem', borderRadius: 'full', fontSize: '0.85rem', fontWeight: '500', color: 'var(--text-secondary)' }}>Role: {user.role}</span>
          </div>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {user.role === 'FARMER' && (
            <>
              <div className="form-group">
                <label className="form-label">Location</label>
                <input type="text" name="location" className="form-input" value={formData.location || ''} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label className="form-label">Primary Crop</label>
                <input type="text" name="crop_type" className="form-input" value={formData.crop_type || ''} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label className="form-label">Soil Type</label>
                <input type="text" name="soil_type" className="form-input" value={formData.soil_type || ''} onChange={handleChange} />
              </div>
            </>
          )}

          {user.role === 'BUYER' && (
            <>
              <div className="form-group">
                <label className="form-label">Organization Name</label>
                <input type="text" name="organization_name" className="form-input" value={formData.organization_name || ''} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label className="form-label">Contact Number</label>
                <input type="text" name="contact_number" className="form-input" value={formData.contact_number || ''} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label className="form-label">Address</label>
                <textarea name="address" className="form-input" value={formData.address || ''} onChange={handleChange} rows="3" />
              </div>
            </>
          )}

          {user.role === 'EXPERT' && (
            <>
              <div className="form-group">
                <label className="form-label">Expertise Area</label>
                <input type="text" name="expertise_area" className="form-input" value={formData.expertise_area || ''} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label className="form-label">Qualification</label>
                <input type="text" name="qualification" className="form-input" value={formData.qualification || ''} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label className="form-label">Years of Experience</label>
                <input type="number" name="years_of_experience" className="form-input" value={formData.years_of_experience || ''} onChange={handleChange} />
              </div>
            </>
          )}
          
          <button type="submit" className="btn-primary" style={{ width: 'auto', marginTop: '1rem', alignSelf: 'flex-start' }}>Save Changes</button>
        </form>
      </div>
    </div>
  );
}

export default Profile;
