import React from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Rentals from './pages/Rentals';
import Login from './pages/Login';
import Signup from './pages/Signup';

function App() {
  return (
    <div>
      <Navbar />
      <div className="page-content">
        <Home />
        <About />
        <Contact />
        <Rentals />
        <Login />
        <Signup />
      </div>
    </div>
  );
}

export default App;
