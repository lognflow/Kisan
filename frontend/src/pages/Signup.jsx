import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api';

function Signup() {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    role: 'FARMER'
  });
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    try {
      const res = await api.post('users/register/', formData);
      navigate('/login');
    } catch (err) {
      console.error(err);
      setErrorMsg('Registration failed. Username may already exist or data is invalid.');
    }
  };

  return (
    <div className="auth-container" style={{ minHeight: 'auto', padding: '0' }}>
      <div className="glass-panel" style={{ marginTop: '2rem' }}>
        <h2 className="auth-title">Join Agri India</h2>
        <p className="auth-subtitle">Create your account to get started.</p>

        {errorMsg && (
          <div style={{ padding: '0.75rem', marginBottom: '1rem', background: '#fee2e2', color: '#b91c1c', borderRadius: '8px', border: '1px solid #f87171', fontSize: '0.9rem', textAlign: 'center' }}>
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSignup}>
          <div className="form-group">
            <label className="form-label">Username</label>
            <input 
              type="text" name="username" className="form-input" 
              placeholder="Choose a username" value={formData.username}
              onChange={handleChange} required
            />
          </div>
          <div className="form-group">
            <label className="form-label">Email</label>
            <input 
              type="email" name="email" className="form-input" 
              placeholder="Enter your email" value={formData.email}
              onChange={handleChange} required
            />
          </div>
          <div className="form-group">
            <label className="form-label">Role</label>
            <select 
              name="role" className="form-input" 
              value={formData.role} onChange={handleChange} required
              style={{ appearance: 'none' }}>
              <option value="FARMER">Farmer</option>
              <option value="BUYER">Buyer</option>
              <option value="EXPERT">Agriculture Expert</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <input 
              type="password" name="password" className="form-input" 
              placeholder="Create a password" value={formData.password}
              onChange={handleChange} required
            />
          </div>
          
          <button type="submit" className="btn-primary" style={{ marginTop: '1rem' }}>
            Create Account
          </button>
        </form>

        <div style={{ marginTop: '2rem', textAlign: 'center', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
          Already have an account? <Link to="/login" className="auth-link">Login here</Link>
        </div>
      </div>
    </div>
  );
}

export default Signup;
