import React from 'react';
import { BsFacebook, BsInstagram, BsTwitter, BsGithub, BsDribbble } from 'react-icons/bs';

const Footer = () => {
  return (
    <footer style={{
      background: 'linear-gradient(135deg, #111827 0%, #1f2937 100%)',
      color: '#e2e8f0',
      padding: '4rem 1.5rem 2rem',
      overflow: 'hidden',
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
        gap: '2.5rem',
        alignItems: 'start',
      }}>

        <div style={{ minWidth: '250px' }}>
          <h2 style={{
            fontSize: '1.9rem',
            fontWeight: '800',
            marginBottom: '1rem',
            color: 'white',
          }}>BookNest</h2>
          <p style={{
            lineHeight: '1.8',
            color: '#cbd5e1',
            fontSize: '1rem',
          }}>
            Discover your next favorite read with a curated experience for modern book lovers. Browse bestsellers, new arrivals, and award-winning collections.
          </p>
        </div>

        <div>
          <h3 style={{
            fontSize: '1.25rem',
            fontWeight: '700',
            marginBottom: '1rem',
            color: 'white',
          }}>Quick Links</h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            {['Home', 'Shop', 'About', 'Blog', 'Sell'].map((link) => (
              <li key={link} style={{ marginBottom: '0.75rem' }}>
                <a
                  href={link === 'Home' ? '/' : `/${link.toLowerCase()}`}
                  style={linkStyle}
                  onMouseOver={(e) => {
                    e.target.style.color = '#93c5fd';
                    e.target.style.transform = 'translateX(4px)';
                  }}
                  onMouseOut={(e) => {
                    e.target.style.color = '#cbd5e1';
                    e.target.style.transform = 'translateX(0)';
                  }}
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 style={{
            fontSize: '1.25rem',
            fontWeight: '700',
            marginBottom: '1rem',
            color: 'white',
          }}>Follow Us</h3>
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            {[
              { icon: <BsFacebook />, label: 'facebook' },
              { icon: <BsInstagram />, label: 'instagram' },
              { icon: <BsTwitter />, label: 'twitter' },
              { icon: <BsGithub />, label: 'github' },
              { icon: <BsDribbble />, label: 'dribbble' },
            ].map((item) => (
              <a
                key={item.label}
                href="#"
                style={socialStyle}
                onMouseOver={(e) => {
                  e.target.style.background = 'linear-gradient(135deg, #5b8def 0%, #7c3aed 100%)';
                  e.target.style.transform = 'translateY(-2px)';
                }}
                onMouseOut={(e) => {
                  e.target.style.background = 'rgba(255,255,255,0.08)';
                  e.target.style.transform = 'translateY(0)';
                }}
              >
                {item.icon}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 style={{
            fontSize: '1.25rem',
            fontWeight: '700',
            marginBottom: '1rem',
            color: 'white',
          }}>Newsletter</h3>
          <p style={{ color: '#cbd5e1', lineHeight: '1.8', marginBottom: '1rem' }}>
            Join our mailing list for exclusive deals, author updates, and curated book drops.
          </p>
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <input
              type="email"
              placeholder="Enter your email"
              style={inputStyle}
            />
            <button style={buttonStyle}
              onMouseOver={(e) => {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 12px 24px rgba(59, 130, 246, 0.25)';
              }}
              onMouseOut={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 8px 20px rgba(59, 130, 246, 0.18)';
              }}
            >Subscribe</button>
          </div>
        </div>
      </div>

      <div style={{
        borderTop: '1px solid rgba(148, 163, 184, 0.2)',
        marginTop: '2.5rem',
        paddingTop: '1.5rem',
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        gap: '1rem',
        color: '#94a3b8',
        fontSize: '0.95rem',
      }}>
        <span>© {new Date().getFullYear()} BookNest. All rights reserved.</span>
        <span style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <a href="#" style={smallLinkStyle}>Privacy Policy</a>
          <a href="#" style={smallLinkStyle}>Terms of Service</a>
          <a href="#" style={smallLinkStyle}>Cookie Policy</a>
        </span>
      </div>
    </footer>
  );
};

const linkStyle = {
  color: '#cbd5e1',
  textDecoration: 'none',
  display: 'inline-block',
  transition: 'all 0.25s ease',
};

const socialStyle = {
  width: '45px',
  height: '45px',
  borderRadius: '50%',
  background: 'rgba(255,255,255,0.08)',
  color: '#fff',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  textDecoration: 'none',
  transition: 'all 0.25s ease',
};

const inputStyle = {
  flex: '1 1 220px',
  minWidth: '200px',
  padding: '0.95rem 1rem',
  borderRadius: '999px',
  border: '1px solid rgba(255,255,255,0.12)',
  background: 'rgba(255,255,255,0.08)',
  color: '#fff',
  outline: 'none',
  fontSize: '0.95rem',
};

const buttonStyle = {
  padding: '0.95rem 1.5rem',
  borderRadius: '999px',
  background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
  color: 'white',
  border: 'none',
  cursor: 'pointer',
  fontWeight: '700',
  boxShadow: '0 8px 20px rgba(59, 130, 246, 0.18)',
  transition: 'all 0.25s ease',
};

const smallLinkStyle = {
  color: '#94a3b8',
  textDecoration: 'none',
  transition: 'color 0.25s ease',
};

export default Footer;
