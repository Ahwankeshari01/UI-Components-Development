 // components/Footer/Footer.jsx
 // Header.jsx
import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="header-left">
        <div className="logo-section">
          <span className="logo">A</span>
          <h1>Alpha UI</h1>
        </div>
        <div className="built-by">
          <span>A product by Alpha</span>
          <div className="building-info">
            <span>Building in public at</span>
            <a href="" className="twitter-link">@shubhranshu</a>
          </div>
        </div>
      </div>
      
      <nav className="header-right">
        <div className="nav-column">
          <a href="/pricing">Pricing</a>
          <a href="/components">Components</a>
          <a href="/templates">Templates</a>
          <a href="/categories">Categories</a>
          <a href="/blog">Blog</a>
          <a href="/box-shadows">Box Shadows</a>
          <a href="/showcase">Showcase</a>
        </div>
        <div className="nav-column">
          <a href="/twitter">Twitter</a>
          <a href="/discord">Discord</a>
        </div>
        <div className="nav-column">
          <a href="/pro" className="pro-link">Alpha UI Pro</a>
          <a href="/aceternity">Alpha</a>
        </div>
      </nav>
    </header>
  );
};

export default Header;