import React from 'react';
import { BsFacebook, BsInstagram, BsTwitter, BsGithub, BsDribbble } from 'react-icons/bs';

const Footer = () => {
  return (
    <footer style={{ backgroundColor: '#1f2937', color: '#fff', padding: '2rem 1rem' }}>
      <div style={{ maxWidth: '1200px', margin: 'auto', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between' }}>
        
        {/* About */}
        <div style={{ flex: '1 1 250px', marginBottom: '1rem' }}>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>BookNest</h2>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ex blanditiis provident laborum
             dicta eos, praesentium voluptate harum exercitationem corrupti iure ipsam distinctio, vitae neque facere officia impedit doloremque natus officiis!</p>
        </div>

        {/* Quick Links */}
        <div style={{ flex: '1 1 200px', marginBottom: '1rem', paddingLeft:'90px' }}>
          <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>Quick Links</h3>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            <li><a href="/" style={linkStyle}>Home</a></li>
            <li><a href="/about" style={linkStyle}>About</a></li>
            <li><a href="/shop" style={linkStyle}>Shop</a></li>
            <li><a href="/blog" style={linkStyle}>Blog</a></li>
            <li><a href="/sell" style={linkStyle}>Sell</a></li>
            
          </ul>
        </div>

        {/* Social Icons */}
        <div style={{ flex: '1 1 200px', marginBottom: '1rem' }}>
          <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>Follow Us</h3>
          <div style={{ display: 'flex', gap: '10px' }}>
            <a href="#" style={iconStyle}><BsFacebook /></a>
            <a href="#" style={iconStyle}><BsInstagram /></a>
            <a href="#" style={iconStyle}><BsTwitter /></a>
            <a href="#" style={iconStyle}><BsGithub /></a>
            <a href="#" style={iconStyle}><BsDribbble /></a>
          </div>
        </div>
      </div>

      <p style={{ textAlign: 'center', marginTop: '2rem', fontSize: '0.9rem', color: '#ccc' }}>
        © {new Date().getFullYear()} BookNest. All rights reserved.
      </p>
    </footer>
  );
};

const linkStyle = {
  color: '#9ca3af',
  textDecoration: 'none',
  display: 'block',
  marginBottom: '0.3rem',
};

const iconStyle = {
  color: '#fff',
  fontSize: '1.5rem',
  transition: 'color 0.3s',
};

export default Footer;
