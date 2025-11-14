import React, { useState } from 'react';
import BlurText from './components/BlurText';
import MagnetLines from './components/MagnetLines';
import GeminiChat from './components/GeminiChat';
import './App.css';

function App() {
  const [unblur, setUnblur] = useState(false);

  return (
    <div className="app">
      <div className="container">
        {/* Header Section */}
        <header className="header">
          <h1 className="main-title">React Bits Components Demo</h1>
          <p className="subtitle">Featuring Blur Text, Magnet Lines & AI Integration</p>
        </header>

        {/* Blur Text Demo */}
        <section className="section">
          <h2 className="section-title">Blur Text Component</h2>
          
          <div className="blur-demo-container">
            <div className="blur-demo-box purple-gradient">
              <BlurText
                text="Hover over me to reveal!"
                blur={true}
                className="blur-demo-text-large purple-text"
                delay={30}
              />
            </div>

            <div className="blur-demo-box blue-gradient">
              <BlurText
                text="Interactive Blur Animation"
                blur={!unblur}
                className="blur-demo-text-medium blue-text"
                delay={40}
              />
              <button
                onClick={() => setUnblur(!unblur)}
                className="btn btn-primary"
              >
                {unblur ? 'Blur' : 'Unblur'} Text
              </button>
            </div>

            <div className="info-box">
              <p className="info-title"><strong>How it works:</strong></p>
              <ul className="info-list">
                <li>Text characters are individually animated with blur filter</li>
                <li>Each character has a staggered transition delay</li>
                <li>Hover or prop control reveals the text smoothly</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Magnet Lines Demo */}
        <section className="section">
          <h2 className="section-title">Magnet Lines Component</h2>
          
          <div className="magnet-demo-container">
            <MagnetLines lineCount={10} color="#8b5cf6" height={350} />
            
            <div className="info-box" style={{marginTop: '16px'}}>
              <p className="info-title"><strong>How it works:</strong></p>
              <ul className="info-list">
                <li>Lines are attracted to cursor position with magnetic effect</li>
                <li>Distance-based calculation determines attraction strength</li>
                <li>Smooth transitions return lines to original positions</li>
                <li>Move your mouse over the area to see the effect!</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Gemini/AI Integration */}
        <section>
          <GeminiChat />
        </section>

        {/* Combined Demo */}
        <section className="section dark-section">
          <div className="combined-header">
            <BlurText
              text="React Bits + AI Power"
              blur={false}
              className="combined-title"
              delay={25}
            />
          </div>
          
          <div className="combined-grid">
            <div className="features-list">
              <h3 className="features-title">Features:</h3>
              <ul className="features-items">
                <li>✨ Reusable React components</li>
                <li>🎨 Configurable animations</li>
                <li>🤖 AI chat integration</li>
                <li>🎯 Smooth interactions</li>
                <li>📱 Responsive design</li>
              </ul>
            </div>
            <div>
              <MagnetLines lineCount={6} color="#ec4899" height={200} />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default App;