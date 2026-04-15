  import React, { useState, useEffect } from 'react';
  import '../styles/Footer.css';

  function Footer() {
    const [currentYear, setCurrentYear] = useState(2025);

    useEffect(() => {
      setCurrentYear(new Date().getFullYear());
    }, []);

    return (
      <footer className="footer-premium">
        {/* Elementos decorativos de fundo */}
        <div className="footer-bg-decorations">
          <div className="top-gradient"></div>
          <div className="bottom-gradient"></div>
          <div className="gold-bubble bubble-1"></div>
          <div className="gold-bubble bubble-2"></div>
          <div className="gold-bubble bubble-3"></div>
        </div>

        <div className="footer-container-premium">
          <div className="footer-grid">
            {/* Coluna 1 - Logo e Redes Sociais */}
            <div className="footer-col">
              <div className="logo-wrapper">
                <div className="logo-premium">
                  <img 
                    src="https://i.ibb.co/svZ3j990/Sem-nome-Post-para-Instagram-45-7-removebg-preview.png" 
                    alt="Vikings Barbearia"
                    className="logo-img-premium"
                  />
                  <div className="logo-text-premium">
                    VIKINGS
                    <span>BARBEARIA</span>
                  </div>
                </div>
                <div className="gold-line"></div>
              </div>
              <p className="footer-description-premium">
                Onde guerreiros renovam sua essência. Tradição, qualidade e estilo em cada detalhe.
              </p>
              <div className="social-icons-premium">
                <a href="#" target="_blank" rel="noopener noreferrer" className="social-icon-circle">
                  <i className="fab fa-instagram"></i>
                </a>
                <a href="#" target="_blank" rel="noopener noreferrer" className="social-icon-circle">
                  <i className="fab fa-facebook-f"></i>
                </a>
                <a href="#" target="_blank" rel="noopener noreferrer" className="social-icon-circle">
                  <i className="fab fa-whatsapp"></i>
                </a>
                <a href="#" target="_blank" rel="noopener noreferrer" className="social-icon-circle">
                  <i className="fab fa-tiktok"></i>
                </a>
              </div>
            </div>

            {/* Coluna 2 - Links Rápidos */}
            <div className="footer-col">
              <h4 className="footer-title">
                Links Rápidos
                <span className="title-underline"></span>
              </h4>
              <ul className="footer-links-list">
                <li>
                  <a href="#home" className="footer-link-item">
                    <i className="fas fa-chevron-right link-icon"></i>
                    <span>Início</span>
                  </a>
                </li>
                <li>
                  <a href="#sobre" className="footer-link-item">
                    <i className="fas fa-chevron-right link-icon"></i>
                    <span>Sobre</span>
                  </a>
                </li>
                <li>
                  <a href="#galeria" className="footer-link-item">
                    <i className="fas fa-chevron-right link-icon"></i>
                    <span>Galeria</span>
                  </a>
                </li>
                <li>
                  <a href="#agendamento" className="footer-link-item">
                    <i className="fas fa-chevron-right link-icon"></i>
                    <span>Agendamento</span>
                  </a>
                </li>
              </ul>
            </div>

            {/* Coluna 3 - Serviços */}
            <div className="footer-col">
              <h4 className="footer-title">
                Serviços
                <span className="title-underline"></span>
              </h4>
              <ul className="footer-links-list">
                <li>
                  <a href="#agendamento" className="footer-link-item">
                    <i className="fas fa-cut link-icon"></i>
                    <span>Corte Tradicional</span>
                  </a>
                </li>
                <li>
                  <a href="#agendamento" className="footer-link-item">
                    <i className="fas fa-cut link-icon"></i>
                    <span>Barba Completa</span>
                  </a>
                </li>
                <li>
                  <a href="#agendamento" className="footer-link-item">
                    <i className="fas fa-cut link-icon"></i>
                    <span>Combo Premium</span>
                  </a>
                </li>
                <li>
                  <a href="#agendamento" className="footer-link-item">
                    <i className="fas fa-cut link-icon"></i>
                    <span>Navalha Especial</span>
                  </a>
                </li>
              </ul>
            </div>

            {/* Coluna 4 - Contato (sem ícones, texto centralizado) */}
            <div className="footer-col">
              <h4 className="footer-title">
                Contato
                <span className="title-underline"></span>
              </h4>
              <div className="contact-info-centered">
                <p>(47) 98438-0373</p>
                <p>contato@vikingsbarbearia.com</p>
                <p>Rua dos Navegadores, 777 - Centro</p>
                <p>Joinville - SC, 89201-000</p>
              </div>
            </div>
          </div>

          {/* Linha divisória */}
          <div className="divider-wrapper">
            <div className="divider-line"></div>
            <div className="divider-icon">
              <i className="fas fa-axe-battle"></i>
            </div>
          </div>

          {/* Copyright */}
          <div className="copyright-wrapper">
            <p className="copyright-text">
              &copy; {currentYear} Vikings Barbearia. Todos os direitos reservados.
            </p>
            <p className="developer-text">
              Desenvolvido por 
              <a 
                href="https://portifolio-geovani.vercel.app/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="developer-link"
              >
                Geovani Neumann
              </a>
            </p>
          </div>
        </div>
      </footer>
    );
  }

  export default Footer;