import React from 'react';
import bookNest from '../assets/bookNest.webp';

const Banner = () => {
  return (
    <div
      style={{
        background: 'lightgreen',
        padding: '40px',
        boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
       
        margin: '100px auto',
        fontFamily: 'Arial, sans-serif',
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        
        {/* Heading */}
        <h2
          style={{
            fontSize: '2rem',
            color: 'purple',
            textAlign: 'center',
            marginBottom: '10px',
          }}
        >
           BookNest 
        </h2>

        {/* Text + Image */}
        <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
          <p
            style={{
              flex: 1,
              fontSize: '1rem',
              lineHeight: '1.6',
              color: '#444',
              paddingRight: '20px',
              textAlign: 'justify',
            }}
          >
            BookNest is your cozy online corner for discovering, buying, selling, and 
            exchanging books. Whether you’re searching for award-winning titles, hidden literary gems, 
            or simply looking to give your old books a new home, BookNest connects readers from all walks of life. 
            Our mission is to make books more accessible, encourage sustainable reading habits, and build a vibrant community 
            where stories are shared and treasured. From modern bestsellers to timeless classics, BookNest is the perfect nest 
            for every book lover.
          </p>

          <div style={{ paddingLeft: '20px' }}>
            <img
              src={bookNest}
              alt="Book Nest"
              style={{
                width: '180px',
                height: '200px',
                borderRadius: '10px',
                boxShadow: '0 4px 10px rgba(0,0,0,0.2)',
                objectFit: 'cover',
              }}
            />
          </div>
        </div>

        {/* Search Bar */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            marginTop: '20px',
            gap: '10px',
          }}
        >
          <input
            type="search"
            name="search"
            id="search"
            placeholder="🔍 Search a book..."
            style={{
              padding: '12px 15px',
              border: '1px solid #ccc',
              borderRadius: '8px',
              fontSize: '1rem',
              width: '300px',
              outline: 'none',
              boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.05)',
            }}
          />
          <button
            style={{
              padding: '12px 20px',
              backgroundColor:'purple',
              color: '#fff',
              border: 'none',
              borderRadius: '8px',
              fontSize: '1rem',
              cursor: 'pointer',
              transition: 'background 0.3s ease',
            }}
            onMouseOver={(e) => (e.target.style.backgroundColor = '#7b3fb4')}
            onMouseOut={(e) => (e.target.style.backgroundColor = '#5e2a84')}
          >
            Search
          </button>
        </div>
      </div>
    </div>
  );
};

export default Banner;
