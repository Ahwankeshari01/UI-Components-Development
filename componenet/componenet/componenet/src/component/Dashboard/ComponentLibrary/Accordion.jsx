// Accordion.jsx
 // src/components/ComponentLibrary/Components/Accordion/Accordion.jsx
 import React, { useState } from 'react';
import './Accordion.css';

const AccordionComponent = () => {
  const [activeTab, setActiveTab] = useState('preview');
  const [activeSection, setActiveSection] = useState(null);
  const [selectedStyle, setSelectedStyle] = useState('New York');
  const [showCopyMessage, setShowCopyMessage] = useState(false);

  const usageCode = `import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"`;

  const componentStructure = `<Accordion type="single" collapsible>
  <AccordionItem value="item-1">
    <AccordionTrigger>Is it accessible?</AccordionTrigger>
    <AccordionContent>
      Yes. It adheres to the WAI-ARIA design pattern.
    </AccordionContent>
  </AccordionItem>
</Accordion>`;

  const handleCopy = (code) => {
    navigator.clipboard.writeText(code);
    setShowCopyMessage(true);
    setTimeout(() => setShowCopyMessage(false), 2000);
  };

  return (
    <div className="accordion-container">
      <div className="accordion-header">
        <h1>Accordion</h1>
        <p className="description">
          A vertically stacked set of interactive headings that each reveal a section of content.
        </p>
        <div className="links">
          <a href="#" className="docs-link">Docs</a>
          <a href="#" className="api-link">API Reference</a>
        </div>
      </div>

      <h2 className="section-title">Usage</h2>
      <div className="usage-section">
        <div className="code-block">
          <div className="code-header">
            <span>Import</span>
            <button className="copy-button small" onClick={() => handleCopy(usageCode)}>
              Copy
            </button>
          </div>
          <pre>
            <code className="language-jsx">{usageCode}</code>
          </pre>
        </div>

        <div className="code-block">
          <div className="code-header">
            <span>Component Structure</span>
            <button className="copy-button small" onClick={() => handleCopy(componentStructure)}>
              Copy
            </button>
          </div>
          <pre>
            <code className="language-jsx">{componentStructure}</code>
          </pre>
        </div>
      </div>

      <div className="tabs">
        <button 
          className={activeTab === 'preview' ? 'active' : ''} 
          onClick={() => setActiveTab('preview')}
        >
          Preview
        </button>
        <button 
          className={activeTab === 'code' ? 'active' : ''} 
          onClick={() => setActiveTab('code')}
        >
          Code
        </button>
      </div>

      {/* Rest of your existing component code... */}
    </div>
  );
};

export default AccordionComponent;