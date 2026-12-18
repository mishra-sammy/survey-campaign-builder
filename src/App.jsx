
import { useState } from 'react';
import ContentTab from './components/content/ContentTab';
import StylingTab from './components/styling/StylingTab';
import MobilePreview from './components/preview/MobilePreview';
import { BuilderProvider } from './context/BuilderContext';
import './index.css';

function App() {
  const [activeTab, setActiveTab] = useState('content');

  return (
    <BuilderProvider>
      <div className="app">
        <div className="editor">
          <h2>Survey Campaign Builder</h2>

          <div style={{
            display: 'flex',
            gap: '10px',
            marginBottom: '20px',
            borderBottom: '1px solid #ddd',
            paddingBottom: '10px'
          }}>
            <button
              onClick={() => setActiveTab('content')}
              style={{
                padding: '10px 20px',
                cursor: 'pointer',
                background: activeTab === 'content' ? '#2563eb' : '#eee',
                color: activeTab === 'content' ? 'white' : '#333',
                border: 'none',
                borderRadius: '6px'
              }}
            >
              Content
            </button>

            <button
              onClick={() => setActiveTab('styling')}
              style={{
                padding: '10px 20px',
                cursor: 'pointer',
                background: activeTab === 'styling' ? '#2563eb' : '#eee',
                color: activeTab === 'styling' ? 'white' : '#333',
                border: 'none',
                borderRadius: '6px'
              }}
            >
              Styling
            </button>
          </div>

          {activeTab === 'content' ? <ContentTab /> : <StylingTab />}
        </div>

        <MobilePreview />
      </div>
    </BuilderProvider>
  );
}

export default App;
