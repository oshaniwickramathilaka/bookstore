import React, { useContext, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AuthContext } from '../contacts/AuthProvider';
import googleLogo from '../assets/googleLogo.jpeg';

const Login = () => {
  const { loginUser, loginwithGoogle } = useContext(AuthContext);

  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const [errors, setErrors] = useState({});
  const [banner, setBanner] = useState(null); // { type: 'success' | 'error', message: string }

  const location = useLocation();
  const navigate = useNavigate();
  const from = location.state?.from?.pathname || '/admin/dashboard';

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const validate = () => {
    let newErrors = {};
    if (!formData.email) newErrors.email = 'Email is required';
    if (!formData.password) newErrors.password = 'Password is required';
    else if (formData.password.length < 6)
      newErrors.password = 'Password must be at least 6 characters';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const showBanner = (type, message) => {
    setBanner({ type, message });
    setTimeout(() => setBanner(null), 4000); // auto-hide after 3s
  };

  const handleLogin = (e) => {
    e.preventDefault();

    if (!validate()) return;

    const { email, password } = formData;
    loginUser(email, password)
      .then((userCredential) => {
        showBanner('success', 'Login Successful!');
       setTimeout(() => {
        navigate('/dashboard', { replace: true });
      }, 1500);
      })
      .catch((error) => {
        showBanner('error', error.message);
      });
  };

  const handleRegister = () => {
    loginwithGoogle()
      .then((result) => {
        showBanner('success', 'Google Login Successful!');
        navigate('/dashboard', { replace: true });
      })
      .catch((error) => {
        showBanner('error', error.message);
      });
  };

  return (
    <div
      style={{
        maxWidth: '400px',
        margin: '50px auto',
        padding: '20px',
        border: '1px solid #ccc',
        borderRadius: '10px',
        fontFamily: 'Arial',
        backgroundColor: '#eaeaea'
      }}
    >
      {banner && (
        <div
          style={{
            backgroundColor: '#eaeaea',
           
            color:banner.type === 'success' ? '#4CAF50' : '#f44336',
            padding: '10px',
            textAlign: 'center',
            fontWeight: 'bold',
            borderRadius: '4px',
            marginBottom: '15px',
            zIndex:'10000'
          }}
        >
          {banner.message}
        </div>
      )}

      <h2 style={{ textAlign: 'center' }}>Login</h2>
      <form onSubmit={handleLogin}>
        <div style={{ marginBottom: '10px' }}>
          <label>Email:</label>
          <br />
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            style={{
              width: '100%',
              padding: '8px',
              borderRadius: '4px',
              border: '1px solid #ccc'
            }}
          />
          {errors.email && <div style={{ color: 'red' }}>{errors.email}</div>}
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label>Password:</label>
          <br />
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            style={{
              width: '100%',
              padding: '8px',
              borderRadius: '4px',
              border: '1px solid #ccc'
            }}
          />
          {errors.password && (
            <div style={{ color: 'red' }}>{errors.password}</div>
          )}
        </div>

        <button
          type="submit"
          style={{
            width: '100%',
            padding: '10px',
            backgroundColor: 'lightgreen',
            color: 'white',
            fontWeight: 'bold',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Log In
        </button>

        <p>
          Don't have an account? <Link to="/signup">Sign Up</Link>
        </p>

        <button
          type="button"
          onClick={handleRegister}
          style={{
            width: '100%',
            padding: '10px',
            border: '1px solid #ccc',
            borderRadius: '4px',
            backgroundColor: 'white',
            cursor: 'pointer'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <img src={googleLogo} width="30px" height="30px" alt="Google" />
            Continue with Google
          </div>
        </button>
      </form>
    </div>
  );
};

export default Login;
