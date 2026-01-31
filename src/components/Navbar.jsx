import React from 'react';

const Navbar = ({ setCurrentPage }) => {
  const navStyle = {
    display: 'flex',
    justifyContent: 'space-around',
    alignItems: 'center',
    background: 'linear-gradient(90deg, #ff6a00, #ee0979, #00c6ff)',
    padding: '15px',
    color: 'white',
    fontWeight: 'bold',
    borderRadius: '10px',
    position: 'sticky',
    top: 0,
    zIndex: 1000
  };

  const linkStyle = { color: 'white', cursor: 'pointer', fontSize: '18px' };

  return (
    <nav style={navStyle}>
      <span onClick={() => setCurrentPage('Home')} style={linkStyle}>Home</span>
      <span onClick={() => setCurrentPage('About')} style={linkStyle}>About</span>
      <span onClick={() => setCurrentPage('Contact')} style={linkStyle}>Contact</span>
      <span onClick={() => setCurrentPage('Rentals')} style={linkStyle}>Rentals</span>
      <span onClick={() => setCurrentPage('Login')} style={linkStyle}>Login</span>
      <span onClick={() => setCurrentPage('Signup')} style={linkStyle}>Signup</span>
    </nav>
  );
};

export default Navbar;
