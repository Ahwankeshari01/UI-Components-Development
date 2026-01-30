import React, { useState } from 'react';
import './AlertWithPreview.css';

const AlertWithPreview = () => {
  const [activeTab, setActiveTab] = useState('preview');

  const alertCode = {
    html: `<div role="alert" class="alert">
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" class="stroke-info h-6 w-6 shrink-0">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
  </svg>
  <span>we use cookies for no reason.</span>
  <div>
    <button class="btn btn-sm">Deny</button>
    <button class="btn btn-sm btn-primary">Accept</button>
  </div>
</div>`,
    jsx: `<div role="alert" className="alert">
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    className="stroke-info h-6 w-6 shrink-0">
    <path
      strokeLinecap="round"
      strokeLineJoin="round"
      strokeWidth="2"
      d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
    />
  </svg>
  <span>we use cookies for no reason.</span>
  <div>
    <button className="btn btn-sm">Deny</button>
    <button className="btn btn-sm btn-primary">Accept</button>
  </div>
</div>`
  };

  const copyToClipboard = async () => {
    const codeToCopy = activeTab === 'html' ? alertCode.html : alertCode.jsx;
    try {
      await navigator.clipboard.writeText(codeToCopy);
      // You could add a toast notification here
    } catch (err) {
      console.error('Failed to copy code:', err);
    }
  };

  const Alert = () => (
    <div role="alert" className="alert">
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="stroke-info">
        <path strokeLinecap="round" strokeLineJoin="round" strokeWidth="2" 
          d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
      <span>we use cookies for no reason.</span>
      <div>
        <button className="btn-sm">Deny</button>
        <button className="btn-sm btn-primary">Accept</button>
      </div>
    </div>
  );

  return (
    <div className="preview-container">
      <div className="preview-header">
        <h3>Alert with buttons</h3>
        <div className="tab-container">
          <button 
            className={`tab ${activeTab === 'preview' ? 'active' : ''}`}
            onClick={() => setActiveTab('preview')}
          >
            Preview
          </button>
          <button 
            className={`tab ${activeTab === 'html' ? 'active' : ''}`}
            onClick={() => setActiveTab('html')}
          >
            HTML
          </button>
          <button 
            className={`tab ${activeTab === 'jsx' ? 'active' : ''}`}
            onClick={() => setActiveTab('jsx')}
          >
            JSX
          </button>
        </div>
      </div>
      
      <div className="preview-content">
        {activeTab === 'preview' ? (
          <Alert />
        ) : (
          <div className="code-container">
            <button className="copy-button" onClick={copyToClipboard}>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLineJoin="round">
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
              </svg>
            </button>
            <pre>
              <code>{activeTab === 'html' ? alertCode.html : alertCode.jsx}</code>
            </pre>
          </div>
        )}
      </div>
    </div>
  );
};

export default AlertWithPreview;