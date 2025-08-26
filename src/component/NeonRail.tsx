// NeonRail.jsx
import React from 'react';


const NeonRail = () => {
  return (
    <section className="neon-rail-section">
      <div className="neon-rail-container">
        <div className="neon-rail">
          <div className="rail-line"></div>
          <div className="neon-glow"></div>
          <div className="support-beam beam-1"></div>
          <div className="support-beam beam-2"></div>
          <div className="support-beam beam-3"></div>
          <div className="support-beam beam-4"></div>
        </div>
        
        <div className="neon-content">
          <h2 className="neon-title">NEON EXPRESS</h2>
          <p className="neon-subtitle">Riding the digital lightwaves</p>
        </div>
        
        <div className="neon-particles">
          {[...Array(15)].map((_, i) => (
            <div key={i} className="particle" style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
              animationDuration: `${3 + Math.random() * 2}s`
            }}></div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NeonRail;