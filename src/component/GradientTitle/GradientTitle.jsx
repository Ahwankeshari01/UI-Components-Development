// GradientTitle.jsx
import React from 'react';
import './GradientTitle.css';

const GradientTitle = () => {
  return (
    <div className="gradient-container">
      <h1 className="main-title">
        <span>Take Your Level</span>
        <div className="gradient-text">
          <span className="gradient-word">to</span>
          <span className="gradient-word">the</span>
          <span className="gradient-word">next</span>
          <span className="gradient-word">level</span>
        </div>
      </h1>

      <div className="description">
        <p>AlphaUI adds class names to React component</p>
        <p>for all common UI components.</p>
      </div>

      <div className="class-names">
        Class names like 
        <a href="#" className="link">btn</a>, 
        <a href="#" className="link">card</a>, 
        <a href="#" className="link">toggle</a> 
        and many more.
      </div>

      <p className="highlight-text">
        This allows us to focus on important things<br />
        instead of styling basic elements for every project.
      </p>

      <button className="cta-button">
        See All Components
      </button>
    </div>
  );
};

export default GradientTitle;