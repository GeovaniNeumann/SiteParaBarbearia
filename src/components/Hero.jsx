// src/components/Hero.jsx
import React from 'react';
import '../styles/Hero.css';

function Hero() {
  return (
    <section id="home" className="hero">
      {/* Imagem de fundo para desktop */}
      <div className="hero-overlay desktop-bg"></div>
      
      {/* Imagem específica para mobile */}
      <div className="hero-mobile-bg">
        <img 
          src="https://i.ibb.co/4wC73ytg/b-H5WZ.jpg" 
          alt="Neumann Barbearia" 
          className="hero-mobile-img"
        />
        {/* Overlay para dar leitura ao texto no mobile */}
        <div className="mobile-overlay"></div>
      </div>

      <div className="container hero-container">
        <div className="hero-content">
          <div className="hero-badge">
            <span>✨ TRADIÇÃO E EXCELÊNCIA ✨</span>
          </div>
          <h1 className="hero-title">
            SITE A VENDA<br />
            <span>BARBEARIA</span>
          </h1>
          <div className="hero-divider"></div>
          <p className="hero-subtitle">
            Vendo este lindo site.
          </p>
          <div className="hero-buttons">
            <a href="#agendamento" className="btn-primary">
              <i className="fas fa-calendar-alt"></i> AGENDAR
            </a>
            <a href="#sobre" className="btn-secondary">
              <i className="fas fa-history"></i> SOBRE
            </a>
          </div>
          <div className="hero-stats">
            <div className="stat">
              <span className="stat-number">100%</span>
              <span className="stat-label">FOCO</span>
            </div>
            <div className="stat">
              <span className="stat-number">4.9★</span>
              <span className="stat-label">REVIEWS</span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="hero-scroll-indicator">
        <a href="#sobre">
          <i className="fas fa-angle-double-down"></i>
        </a>
      </div>
    </section>
  );
}

export default Hero;