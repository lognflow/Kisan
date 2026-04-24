import { Link, useLocation } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

function Navbar() {
  const location = useLocation();
  const path = location.pathname;
  const { user, logout } = useContext(AuthContext);

  return (
    <nav className="navbar">
      <Link to="/" className="nav-brand">🌾 Agri India</Link>
      <div className="nav-links">
        {user ? (
          <>
            <Link to="/dashboard" className={`nav-item ${path === '/dashboard' ? 'active' : ''}`}>Dashboard</Link>
            <Link to="/schemes" className={`nav-item ${path === '/schemes' ? 'active' : ''}`}>Schemes</Link>
            <Link to="/advisory" className={`nav-item ${path === '/advisory' ? 'active' : ''}`}>AI Advisory</Link>
            <Link to="/marketplace" className={`nav-item ${path === '/marketplace' ? 'active' : ''}`}>Marketplace</Link>
            <Link to="/community" className={`nav-item ${path === '/community' ? 'active' : ''}`}>Community</Link>
            <div style={{ width: '1px', height: '24px', background: 'var(--border-color)', margin: '0 0.5rem' }}></div>
            <Link to="/profile" style={{ textDecoration: 'none' }}>
              <div style={{
                width: '35px', height: '35px', borderRadius: '50%', background: 'var(--accent-color)', 
                color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', 
                fontWeight: 'bold', fontSize: '1.2rem', textTransform: 'uppercase'
              }}>
                {user.username ? user.username.charAt(0) : 'U'}
              </div>
            </Link>
            <button onClick={logout} className="nav-item" style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#ef4444' }}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" className={`nav-item ${path === '/login' ? 'active' : ''}`}>Login</Link>
            <Link to="/signup" className={`nav-item ${path === '/signup' ? 'active' : ''}`}>Sign Up</Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
