import React from 'react';

const Login = () => {
  return (
    <section id="login" style={{ padding: '20px', textAlign: 'center' }}>
      <h2>Login</h2>
      <form style={{ display: 'inline-block', textAlign: 'left' }}>
        <label>Email:</label><br />
        <input type="email" placeholder="Enter email" required /><br /><br />
        <label>Password:</label><br />
        <input type="password" placeholder="Enter password" required /><br /><br />
        <button type="submit" style={{ padding: '10px 20px', backgroundColor: '#ee0979', color: 'white', border: 'none', borderRadius: '5px' }}>Login</button>
      </form>
    </section>
  );
};

export default Login;
