import React from 'react';

const About = () => {
  return (
    
      <div
        style={{
          maxWidth: '900px',
          margin: '0 auto',
          backgroundColor: 'white',
          padding: '40px',
        }}
      >
        

        {/* Intro Paragraph */}
        <p
          style={{
            textAlign: 'center',
            fontFamily:'serif',
            fontSize: '1.2rem',
            lineHeight: '1.8',
            color: 'black',
            marginBottom: '30px',
          }}
        >
          Welcome to <strong>BookNest</strong>, your cozy corner for discovering, sharing, and exchanging books.  
          Whether you’re a passionate reader, a casual browser, or a collector of rare finds,  
          BookNest is here to connect you with stories that matter.
        </p>

        {/* Mission Section */}
        <h2 style={{ color: 'purple',fontFamily:'serif',fontSize:'1.8rem', marginBottom: '10px' }}>Our Mission</h2>
        <p
          style={{
            fontFamily:'serif',
            fontSize: '1rem',
            color: 'black',
            lineHeight: '1.6',
            marginBottom: '20px',
          }}
        >
          At BookNest, we believe in the power of books to inspire, educate, and transform lives.  
          Our mission is to make books accessible to everyone through buying, selling, and exchanging,  
          both locally and globally.
        </p>

        {/* Features Section */}
        <h2 style={{ color: 'purple',fontFamily:'serif', fontSize: '1.8rem', marginBottom: '10px' }}>Why Choose BookNest?</h2>
        <ul
          style={{
            listStyleType: '',
            paddingLeft: '20px',
            fontFamily:'serif',
            fontSize: '1rem',
            lineHeight: '1.8',
            color: 'black',
          }}
        >
          <li>Wide collection of award-winning and trending books</li>
          <li>Easy to use search and filter options</li>
          <li>Secure and transparent exchange process</li>
          <li>Support for local and independent authors</li>
          <li>Community driven book recommendations</li>
        </ul>

        {/* Closing Statement */}
        <p
          style={{
            marginTop: '30px',
            textAlign: 'center',
            fontFamily:'serif',
            fontSize: '1.1rem',
            color: 'black',
          }}
        >
          Whether you’re here to find your next favorite read or to share a story with the world,  
          BookNest is your home for all things books. 
        </p>
      </div>
    
  );
};

export default About;
