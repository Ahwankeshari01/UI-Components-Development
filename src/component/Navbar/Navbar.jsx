 // Navbar.jsx
import React, { useState } from 'react';
import './Navbar.css';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <div className="logo">
          <span className="logo-letter">A</span>
          <span className="logo-text">Alpha UI</span>
        </div>
        
        <div className="nav-links">
          <li><Link to="/Compo">Component

</Link></li>
          <a href="#templates">Templates</a>
          <div className="new-tag">
            <a href="#templates">Templates</a>
            <span className="new-badge">new</span>
          </div>
          <a href="#pricing">Pricing</a>
          <a href="#showcase">Showcase</a>
        </div>
      </div>

      <div className="navbar-right">
        <a href="#discord"></a>
        <a href="#twitter"></a>
        <button
          className="theme-toggle"
          onClick={() => setIsDarkMode(!isDarkMode)}
        >
          {isDarkMode ? '☀️' : '🌙'}
        </button>
        <div className="search-container">
          <input 
            type="text" 
            placeholder="Search Components"
            className="search-input"
          />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
