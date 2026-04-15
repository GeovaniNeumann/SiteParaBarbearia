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
          src="https://i.ibb.co/svZ3j990/Sem-nome-Post-para-Instagram-45-7-removebg-preview.png" 
          alt="Vikings Barbearia" 
          className="hero-mobile-img"
        />
      </div>

      <div className="container hero-container">
        <div className="hero-content">
          <div className="hero-badge">
            <span>⚔️ DESDE 2024 ⚔️</span>
          </div>
          <h1 className="hero-title">
            FORÇA DE<br />
            <span>GUERREIROS</span>
          </h1>
          <div className="hero-divider"></div>
          <p className="hero-subtitle">
            Onde a tradição nórdica encontra o estilo moderno. 
            Cada corte é uma batalha vencida contra a mesmice.
          </p>
          <div className="hero-buttons">
            <a href="#agendamento" className="btn-primary">
              <i className="fas fa-calendar-alt"></i> AGENDAR HORÁRIO
            </a>
            <a href="#sobre" className="btn-secondary">
              <i className="fas fa-chevron-down"></i> CONHECER SAGA
            </a>
          </div>
          <div className="hero-stats">
            <div className="stat">
              <span className="stat-number">500+</span>
              <span className="stat-label">GUERREIROS</span>
            </div>
            <div className="stat">
              <span className="stat-number">98%</span>
              <span className="stat-label">SATISFAÇÃO</span>
            </div>
            <div className="stat">
              <span className="stat-number">4.9★</span>
              <span className="stat-label">AVALIAÇÕES</span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="hero-scroll-indicator">
        <a href="#sobre">
          <span>ROLAR PARA EXPLORAR</span>
          <i className="fas fa-angle-double-down"></i>
        </a>
      </div>
    </section>
  );
}

export default Hero;