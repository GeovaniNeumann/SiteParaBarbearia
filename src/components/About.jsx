import React from 'react';
import '../styles/About.css';

function About() {
  const features = [
    {
      icon: '⚔️',
      title: 'Tradiçāo Nórdica',
      description: 'Inspirados nos guerreiros do norte, trazemos a força e autenticidade para cada corte.'
    },
    {
      icon: '✂️',
      title: 'Técnicas Modernas',
      description: 'Dominamos as últimas tendências sem perder a essência do verdadeiro barbeiro.'
    },
    {
      icon: '🏆',
      title: 'Experiência Premium',
      description: 'Ambiente exclusivo, música e atendimento personalizado para você.'
    }
  ];

  return (
    <section id="sobre" className="about">
      <div className="container">
        <div className="about-header">
          <span className="section-tag">NOSSA HISTÓRIA</span>
          <h2 className="section-title">MAIS QUE UMA <span>BARBEARIA</span></h2>
          <div className="section-divider"></div>
          <p className="section-subtitle">
            Um espaço onde a tradição se encontra com a modernidade
          </p>
        </div>
        
        <div className="about-content">
          <div className="about-text">
            <h3>UMA JORNADA DE PAIXÃO E DEDICAÇÃO</h3>
            <p>
              Fundada em 2024, a Vikings Barbearia nasceu do sonho de criar um espaço único onde 
              o cuidado masculino é elevado a outro nível. Nossa missão é proporcionar não apenas 
              um corte de cabelo, mas uma experiência completa de bem-estar e estilo.
            </p>
            <p>
              Com profissionais altamente capacitados e produtos de primeira linha, garantimos 
              resultados excepcionais que realçam sua personalidade e confiança.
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
              src="https://i.ibb.co/Y40kKm5f/Sem-nome-Post-para-Instagram-45-6.png" 
              alt="Barbearia Vikings"
            />
            <div className="image-badge">
              <span>10+</span>
              <p>Anos de Experiência</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;