// src/components/Header.jsx
import React, { useState, useEffect } from 'react';
import '../styles/Header.css';

function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    document.body.style.overflow = !isMenuOpen ? 'hidden' : 'auto';
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
    document.body.style.overflow = 'auto';
  };

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container header-container">
        <div className="logo">
          <img 
            src="https://i.ibb.co/R4NnRDRp/Sem-nome-250-x-100-px-4.png" 
            alt="Site Barbearia" 
            className="logo-img"
          />
          <div className="logo-text">
            <span className="logo-title">SITE</span>
            <span className="logo-subtitle">BARBEARIA</span>
          </div>
        </div>
        
        {/* Menu Desktop */}
        <nav className="nav-desktop">
          <a href="#home">INÍCIO</a>
          <a href="#sobre">SOBRE</a>
          <a href="#galeria">GALERIA</a>
          <a href="#agendamento">AGENDAR</a>
        </nav>

        {/* Botão Menu Mobile */}
        <button 
          className={`mobile-menu-btn ${isMenuOpen ? 'active' : ''}`} 
          onClick={toggleMenu}
          aria-label="Menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* Menu Mobile Overlay */}
        <div className={`mobile-menu-overlay ${isMenuOpen ? 'active' : ''}`}>
          <div className="mobile-menu-container">
            <div className="mobile-menu-header">
              <div className="mobile-logo">
                <img 
                  src="https://i.ibb.co/R4NnRDRp/Sem-nome-250-x-100-px-4.png" 
                  alt="Site Barbearia"
                />
                <span>SITE BARBEARIA</span>
              </div>
            </div>
            <nav className="mobile-nav">
              <a href="#home" onClick={closeMenu}>
                <i className="fas fa-cut"></i>
                <span>Início</span>
              </a>
              <a href="#sobre" onClick={closeMenu}>
                <i className="fas fa-users"></i>
                <span>Sobre</span>
              </a>
              <a href="#galeria" onClick={closeMenu}>
                <i className="fas fa-camera"></i>
                <span>Galeria</span>
              </a>
              <a href="#agendamento" onClick={closeMenu}>
                <i className="fas fa-calendar-check"></i>
                <span>Agendamento</span>
              </a>
            </nav>
            <div className="mobile-menu-footer">
              <a href="#agendamento" className="mobile-book-btn" onClick={closeMenu}>
                <i className="fab fa-whatsapp"></i>
                AGENDAR HORÁRIO
              </a>
              <div className="mobile-social">
                <a href="#" aria-label="Instagram"><i className="fab fa-instagram"></i></a>
                <a href="#" aria-label="Facebook"><i className="fab fa-facebook-f"></i></a>
                <a href="#" aria-label="WhatsApp"><i className="fab fa-whatsapp"></i></a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;