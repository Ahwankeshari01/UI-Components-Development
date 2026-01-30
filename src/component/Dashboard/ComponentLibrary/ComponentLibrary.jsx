// ComponentLibrary.jsx
import React from 'react';
import './ComponentLibrary.css';


const ComponentLibrary = () => {
  return (
    <div className="component-library">
      <header className="library-header">
        <h1>55 Components</h1>
      </header>
      
      <div className="component-grid">
        {/* Accordion Card */}
        <div className="component-card">
          <div className="preview-box">
            <div className="accordion-preview">
              <div className="accordion-line"></div>
              <div className="accordion-line"></div>
              <div className="accordion-line"></div>
            </div>
          </div>
          <div className="component-info">
           <h3>Accordian</h3>
          
            <p>Accordion is used for showing and hiding content but only one item can stay open at a time.</p>
          </div>
        </div>

        {/* Alert Card */}
        <div className="component-card">
          <div className="preview-box">
            <div className="alert-preview">
              <div className="alert-line"></div>
            </div>
          </div>
          <div className="component-info">
            <h3>Alert</h3>
            <p>Alert informs users about important events.</p>
          </div>
        </div>

        {/* Artboard Card */}
        <div className="component-card">
          <div className="preview-box">
            <div className="artboard-preview">
              <div className="artboard-content"></div>
            </div>
          </div>
          <div className="component-info">
            <h3>Artboard</h3>
            <p>Artboard provides fixed size container to display a demo content on mobile size.</p>
          </div>
        </div>

        {/* Avatar Card */}
        <div className="component-card">
          <div className="preview-box">
            <div className="avatar-preview"></div>
          </div>
          <div className="component-info">
            <h3>Avatar</h3>
            <p>Avatars are used to show a thumbnail representation of an individual or business in the interface.</p>
          </div>
        </div>

        {/* Badge Card */}
        <div className="component-card">
          <div className="preview-box">
            <div className="badge-preview"></div>
          </div>
          <div className="component-info">
            <h3>Badge</h3>
            <p>Badge component for status and notifications.</p>
          </div>
        </div>

        {/* Bottom Navigation Card */}
        <div className="component-card">
          <div className="preview-box">
            <div className="bottom-nav-preview">
              <div className="nav-item"></div>
              <div className="nav-item"></div>
              <div className="nav-item"></div>
              <div className="nav-item"></div>
            </div>
          </div>
          <div className="component-info">
            <h3>Bottom navigation</h3>
            <p>Bottom navigation for mobile applications.</p>
          </div>
        </div>

        {/* Breadcrumbs Card */}
        <div className="component-card">
          <div className="preview-box">
            <div className="breadcrumbs-preview">
              <div className="breadcrumb-line"></div>
            </div>
          </div>
          <div className="component-info">
            <h3>Breadcrumbs</h3>
            <p>Navigation component showing the current page location.</p>
          </div>
        </div>

        {/* Button Card */}
        <div className="component-card">
          <div className="preview-box">
            <div className="button-preview"></div>
          </div>
          <div className="component-info">
            <h3>Button</h3>
            <p>Button component for actions and navigation.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComponentLibrary;