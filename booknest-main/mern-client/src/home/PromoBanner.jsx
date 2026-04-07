import React from 'react';
import { Link } from 'react-router-dom';
import bookPic from "../assets/bookHeap.jpeg";

const PromoBanner = () => {
  return (
    <div
      style={{
        background: 'white',
        padding: '40px 20px',
        maxWidth: '1000px',
        margin: '40px auto',
        fontFamily: 'Arial, sans-serif',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '30px' }}>
        
        {/* Text Section */}
        <div style={{ flex: 1 }}>
          <h2
            style={{
              fontSize: '2rem',
              color: '#0a7a65',
              marginBottom: '15px',
              fontWeight: 'bold',
            }}
          >
            2025 Award Winning Books
          </h2>
          <p
            style={{
              fontSize: '1rem',
              lineHeight: '1.6',
              color: '#333',
              marginBottom: '20px',
            }}
          >
            Discover the top literary masterpieces of 2025 — from thrilling novels to inspiring non-fiction.  
            Get them now at special promo prices and be part of this year’s reading revolution!
          </p>

          <Link to="/shop">
            <button
              style={{
                color: 'white',
                backgroundColor: 'purple',
                borderRadius: '8px',
                padding: '12px 25px',
                border: 'none',
                fontSize: '1rem',
                cursor: 'pointer',
                transition: 'background 0.3s ease',
              }}
              onMouseOver={(e) => (e.target.style.backgroundColor = '#7b1fa2')}
              onMouseOut={(e) => (e.target.style.backgroundColor = '#9c27b0')}
            >
              Get Promo
            </button>
          </Link>
        </div>

        {/* Image Section */}
        <div style={{ flex: 1, textAlign: 'center' }}>
          <img
            src={bookPic}
            alt="Award Winning Books"
            style={{
              width: '100%',
              maxWidth: '350px',
              height: 'auto',
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default PromoBanner;
