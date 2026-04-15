// src/components/WhatsAppButton.jsx
import React, { useState, useEffect } from 'react';
import '../styles/WhatsAppButton.css';

function WhatsAppButton() {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  // Mostrar botão apenas após rolar a página
  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const handleClick = () => {
    window.open('https://wa.me/5547984380373?text=Olá! Gostaria de mais informações sobre os serviços da Vikings Barbearia.', '_blank');
  };

  return (
    <div className={`whatsapp-float ${isVisible ? 'visible' : ''}`}>
      <div 
        className={`whatsapp-button ${isHovered ? 'hovered' : ''}`}
        onClick={handleClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Efeito de onda/pulso */}
        <div className="whatsapp-pulse"></div>
        <div className="whatsapp-pulse delay-1"></div>
        <div className="whatsapp-pulse delay-2"></div>
        
        {/* Ícone principal */}
        <div className="whatsapp-icon">
          <i className="fab fa-whatsapp"></i>
        </div>
        
        {/* Tooltip */}
        <div className="whatsapp-tooltip">
          <span>Fale conosco!</span>
          <div className="tooltip-arrow"></div>
        </div>
        
        {/* Efeito de notificação */}
        <div className="notification-badge">
          <span>1</span>
        </div>
      </div>
    </div>
  );
}

export default WhatsAppButton;