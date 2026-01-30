// ThemeHero.jsx
import React from 'react';
import './ThemeHero.css';

const ThemeHero = () => {
  return (
    <div className="theme-hero">
      <h1 className="hero-title">
        Apply your own design decisions
      </h1>
      
      <p className="hero-description">
        Your website should be unique. Create a custom theme
        for yourself using daisyUI theme generator. The colors
        you pick will be applied to all daisyUI components.
      </p>

      <div className="button-group">
        <button className="btn-primary">
          Theme Generator
        </button>
        <button className="btn-secondary">
          Learn more about themes
        </button>
      </div>
    </div>
  );
};

export default ThemeHero;