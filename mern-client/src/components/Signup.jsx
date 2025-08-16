import React, { useContext, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AuthContext } from '../contacts/AuthProvider';
import googleLogo from '../assets/googleLogo.jpeg';

const Signup = () => {
  const { createUser, loginwithGoogle } = useContext(AuthContext);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });

  const [errors, setErrors] = useState({});
  const [banner, setBanner] = useState({ show: false, message: '', type: '' });

  const location = useLocation();
  const navigate = useNavigate();
  const from = location.state?.from.pathname || "/";

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const validate = () => {
    let newErrors = {};
    if (!formData.name) newErrors.name = 'Name is required';
    if (!formData.email) newErrors.email = 'Email is required';
    if (!formData.password) newErrors.password = 'Password is required';
    else if (formData.password.length < 6) newErrors.password = 'Password must be at least 6 characters';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const showBannerMessage = (message, type) => {
    setBanner({ show: true, message, type });
    setTimeout(() => setBanner({ show: false, message: '', type: '' }), 10000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      const { email, password } = formData;

      createUser(email, password)
        .then((userCredential) => {
          console.log('User created:', userCredential.user);
          console.log('Form submitted:', formData);

          showBannerMessage('Sign Up Successful!', 'success');

          setTimeout(() => {
              navigate("/login", { replace: true });
              }, 2000);
          setFormData({ name: '', email: '', password: '' });
          setErrors({});
        })
        .catch((error) => {
          console.error("Firebase Error:", error.message);
          showBannerMessage("Error: " + error.message, 'error');
        });
    }
  };

  const handleRegister = () => {
    console.log("Google Sign-In button clicked");
    loginwithGoogle()
      .then((result) => {
        console.log("Google login success:", result.user);
        showBannerMessage('Sign Up Successful!', 'success');
        navigate(from, { replace: true });
      },2000)
      .catch((error) => {
        console.error("Firebase Error:", error.message);
        showBannerMessage("Error: " + error.message, 'error');
      });
  };

  return (
    <div>
      {/* Banner */}
      {banner.show && (
        <div
          style={{
            backgroundColor: '#eaeaea',
            
            color:  banner.type === 'success' ? '#4CAF50' : '#f44336',
           
            padding: '10px',
            textAlign: 'center',
            fontWeight: 'bold',
            position: 'fixed',
            top: '70px',
            left: '50%',               // move the left edge to 50%
            transform: 'translateX(-50%)', // shift it back by half its width
            width: '50%',
            zIndex: 15000
          }}
        >
          {banner.message}
        </div>
      )}

      {/* Sign Up Form */}
      <div style={{
        maxWidth: '400px',
        margin: '100px auto',
        padding: '20px',
        border: '1px solid #ccc',
        borderRadius: '10px',
        fontFamily: 'Arial',
        backgroundColor: '#eaeaea'
      }}>
        <h2 style={{ textAlign: 'center' }}>Sign Up</h2>
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '10px' }}>
            <label>Name:</label><br />
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
            />
            {errors.name && <div style={{ color: 'red' }}>{errors.name}</div>}
          </div>

          <div style={{ marginBottom: '10px' }}>
            <label>Email:</label><br />
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
            />
            {errors.email && <div style={{ color: 'red' }}>{errors.email}</div>}
          </div>

          <div style={{ marginBottom: '15px' }}>
            <label>Password:</label><br />
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
            />
            {errors.password && <div style={{ color: 'red' }}>{errors.password}</div>}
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
            Sign Up
          </button>

          <p>If you already have an account Please <Link to='/login'>Login</Link></p>
          <button type="button" onClick={handleRegister} style={{ width: '100%', padding: '8px', marginTop: '5px' }}>
            <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '10px' }}>
              <img src={googleLogo} width='40px' height='40px' alt="Google Logo" />
              Continue with Google
            </div>
          </button>
        </form>
      </div>
    </div>
  );
};

export default Signup;
