// Hero.jsx
import React from 'react';
import './Hero.css';


const Hero = () => {
  return (
    <div className="hero-container">
      <div className="hero-tag">
        <span>Introducing Proactiv Template</span>
        <span className="arrow">→</span>
      </div>

      <div className="hero-content">
        <div className="hero-left">
          <h1 className="hero-title">
            Make your websites look 20x better
          </h1>
          <p className="hero-description">
            Copy paste the most trending components and use them in your 
            websites without having to worry about styling and animations.
          </p>
          
          <div className="hero-buttons">
            <button className="btn-primary">Browse Components</button>
            <button className="btn-secondary">Custom Components</button>
          </div>

          <div className="tech-stack">
            <div className="tech-item">
              <img src="" alt="" />
              <span></span>
            </div>
            <div className="tech-item">
              <img src= "" alt="" />
              <span></span>
            </div>
            <div className="tech-item">
              <img src="" alt="" />
              <span></span>
            </div>
            <div className="tech-item">
              <img src="" alt="" />
              <span></span>
            </div>
          </div>
        </div>

        <div className="hero-right">
          <div className="feature-card dark">
            <h2>Beautify your website within minutes</h2>
            <p>With Aceternity UI, you can build great looking websites within minutes.</p>
          </div>
          
          <div className="feature-cards">
            <div className="feature-card blue">
              <span className="card-arrow">→</span>
              <h3>Amazing Tailwind CSS Grid Layouts</h3>
              <div className="image-grid">
                {/* Add your image grid here */}
              </div>
            </div>
            
            <div className="feature-card black">
              <span className="card-arrow">→</span>
              <h3>Hover over me</h3>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;