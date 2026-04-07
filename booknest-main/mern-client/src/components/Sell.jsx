import React from 'react';

const Sell = () => {
  return (
    <div
      style={{
        background: '#c1d3c2',
        padding: '50px 20px',
        textAlign: 'center',
        fontFamily: 'serif',
        borderRadius: '15px',
        boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
       
        margin: '40px auto',
      }}
    >
      <h2
        style={{
          fontSize: '2rem',
          color: 'black',
          marginBottom: '15px',
        }}
      >
         Sell or Exchange Your Books
      </h2>
      <p
        style={{
          fontSize: '1.1rem',
          color: 'black',
          lineHeight: '1.6',
          marginBottom: '25px',
        }}
      >
        Have books you no longer read?  
        List them on BookNest and connect with readers who will love them as much as you did.
      </p>
      <button
        style={{
          backgroundColor: 'purple',
          color: '#fff',
          padding: '12px 25px',
          fontSize: '1rem',
          borderRadius: '8px',
          border: 'none',
          cursor: 'pointer',
          transition: 'background 0.3s ease',
        }}
        onMouseOver={(e) => (e.target.style.backgroundColor = '#fbbf24')}
        onMouseOut={(e) => (e.target.style.backgroundColor = 'purple')}
      >
        Start Selling
      </button>
    </div>
  );
};

export default Sell;
