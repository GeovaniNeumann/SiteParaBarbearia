// src/components/About.jsx
import React from 'react';
import '../styles/About.css';

function About() {
  const features = [
    {
      icon: '🚀',
      title: 'Alta Conversão',
      description: 'Layout planejado estrategicamente para transformar visitantes em agendamentos reais.'
    },
    {
      icon: '📱',
      title: '100% Responsivo',
      description: 'Experiência impecável em qualquer dispositivo, do smartphone ao desktop de última geração.'
    },
    {
      icon: '🎨',
      title: 'Design Exclusivo',
      description: 'Identidade visual premium com dourado e preto fosco, elevando o valor percebido da marca.'
    }
  ];

  return (
    <section id="sobre" className="about">
      <div className="container">
        <div className="about-header">
          <span className="section-tag">SOLUÇÃO DIGITAL</span>
          <h2 className="section-title">O SITE QUE SUA <span>BARBEARIA MERECE</span></h2>
          <div className="section-divider"></div>
          <p className="section-subtitle">
            Tecnologia de ponta para negócios que não aceitam o comum.
          </p>
        </div>
        
        <div className="about-content">
          <div className="about-text">
            <h3>POSICIONE SUA MARCA NO TOPO</h3>
            <p>
              Este não é apenas um site, é uma <strong>máquina de vendas</strong>. Desenvolvido para 
              barbearias que buscam o público de alto padrão, este template combina estética 
              luxuosa com uma performance técnica superior.
            </p>
            <p>
              Ao adquirir este projeto, você leva um código limpo, otimizado para o Google (SEO) 
              e totalmente customizável para refletir a história e os valores do seu negócio.
            </p>
            <div className="about-features">
              {features.map((feature, index) => (
                <div key={index} className="feature">
                  <div className="feature-icon">{feature.icon}</div>
                  <div className="feature-content">
                    <h4>{feature.title}</h4>
                    <p>{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="about-image">
            <img 
              src="https://i.ibb.co/V0Yzyjsx/Sem-nome-800-x-600-px-3.png" 
              alt="Preview do Template Neumann"
            />
            <div className="image-badge">
              <span>PREMIUM</span>
              <p>UI/UX Design</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;