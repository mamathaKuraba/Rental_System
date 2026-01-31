import React from 'react';

const Signup = () => {
  return (
    <section id="signup" style={{ padding: '20px', textAlign: 'center', backgroundColor: '#f0f0f0' }}>
      <h2>Signup</h2>
      <form style={{ display: 'inline-block', textAlign: 'left' }}>
        <label>Name:</label><br />
        <input type="text" placeholder="Enter name" required /><br /><br />
        <label>Email:</label><br />
        <input type="email" placeholder="Enter email" required /><br /><br />
        <label>Password:</label><br />
        <input type="password" placeholder="Enter password" required /><br /><br />
        <button type="submit" style={{ padding: '10px 20px', backgroundColor: '#00c6ff', color: 'white', border: 'none', borderRadius: '5px' }}>Signup</button>
      </form>
    </section>
  );
};

export default Signup;
