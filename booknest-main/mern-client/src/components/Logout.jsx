import React, { useContext, useState } from 'react';
import { AuthContext } from '../contacts/AuthProvider';
import { useNavigate, useLocation } from 'react-router-dom';

const Logout = () => {
  const { logout } = useContext(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();
  const from = location.state?.from?.pathname || '/';

  const [banner, setBanner] = useState(null); // { type: 'success' | 'error', message: string }

  const showBanner = (type, message) => {
    setBanner({ type, message });
    setTimeout(() => setBanner(null), 3000);
  };

  const handleLogout = () => {
    logout()
      .then(() => {
        showBanner('success', 'Logout successful!');
        setTimeout(() => {
          navigate(from, { replace: true });
        }, 1500);
      })
      .catch((error) => {
        showBanner('error', error.message);
      });
  };

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column', // stack banner above button
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        backgroundColor: 'white'
      }}
    >
      {banner && (
        <div
          style={{
            backgroundColor:'#f3e5f5',
            color:  banner.type === 'success' ? '#4CAF50' : '#f44336',
            padding: '10px 20px',
            textAlign: 'center',
            fontWeight: 'bold',
            borderRadius: '6px',
            marginBottom: '20px',
            minWidth: '200px'
          }}
        >
          {banner.message}
        </div>
      )}

      <button
        style={{
          padding: '12px 25px',
          fontSize: '1.1rem',
          backgroundColor: '#0a7a65',
          color: '#fff',
          border: 'none',
          borderRadius: '8px',
          cursor: 'pointer',
          transition: 'background 0.3s ease',
          fontFamily: 'serif'
        }}
        onClick={handleLogout}
      >
        Logout
      </button>
    </div>
  );
};

export default Logout;
