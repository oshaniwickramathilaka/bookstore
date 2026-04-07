import React from 'react';

const Blog = () => {
  return (
    <div
      style={{
        background: '#faf3e0',
        padding: '50px 20px',
        fontFamily: 'serif',
        borderRadius: '15px',
        
        margin: '40px auto',
        boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
      }}
    >
      <h2
        style={{
          fontSize: '2.2rem',
          color: '#3e2723',
          textAlign: 'center',
          marginBottom: '30px',
        }}
      >
         BookNest Blog
      </h2>

      <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
        {/* Blog Post 1 */}
        <div
          style={{
            background: '#fff',
            padding: '20px',
            borderRadius: '10px',
            flex: '1',
            minWidth: '280px',
            boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
          }}
        >
          <h3 style={{ color: '#5d4037', marginBottom: '10px' }}>Top 10 Books of 2025</h3>
          <p style={{ color: '#6d4c41', fontSize: '0.95rem', lineHeight: '1.6' }}>
            Discover this year’s must-read books chosen by our readers and critics.
          </p>
        </div>

        {/* Blog Post 2 */}
        <div
          style={{
            background: '#fff',
            padding: '20px',
            borderRadius: '10px',
            flex: '1',
            minWidth: '280px',
            boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
          }}
        >
          <h3 style={{ color: '#5d4037', marginBottom: '10px' }}>How to Sell Books Online</h3>
          <p style={{ color: '#6d4c41', fontSize: '0.95rem', lineHeight: '1.6' }}>
            Tips and tricks for making the most out of your online book sales.
          </p>
        </div>

        {/* Blog Post 3 */}
        <div
          style={{
            background: '#fff',
            padding: '20px',
            borderRadius: '10px',
            flex: '1',
            minWidth: '280px',
            boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
          }}
        >
          <h3 style={{ color: '#5d4037', marginBottom: '10px' }}>The Future of Book Exchanges</h3>
          <p style={{ color: '#6d4c41', fontSize: '0.95rem', lineHeight: '1.6' }}>
            How digital platforms are reshaping the way we share stories.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Blog;
