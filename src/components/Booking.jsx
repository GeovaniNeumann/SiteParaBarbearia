import React, { useState } from 'react';
import '../styles/Booking.css';

function Booking() {
  const [formData, setFormData] = useState({
    nome: '',
    telefone: '',
    email: '',
    data: '',
    horario: '',
    servico: 'corte'
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const { nome, telefone, data, horario, servico } = formData;
    
    const servicos = {
      corte: 'Corte Tradicional Viking',
      barba: 'Barba Completa',
      combo: 'Combo Corte + Barba',
      navalha: 'Navalha Especial'
    };
    
    const mensagem = `🏰 *VIKINGS BARBEARIA* ⚔️%0A%0A📋 *NOVO AGENDAMENTO*%0A%0A👤 *Nome:* ${nome}%0A📱 *Telefone:* ${telefone}%0A✂️ *Serviço:* ${servicos[servico]}%0A📅 *Data:* ${data}%0A⏰ *Horário:* ${horario}%0A%0A⚔️ *Aguardamos sua confirmação!* ⚔️`;
    const numero = '5547984380373';
    
    setTimeout(() => {
      window.open(`https://wa.me/${numero}?text=${mensagem}`, '_blank');
      setIsSubmitting(false);
    }, 500);
  };

  return (
    <section id="agendamento" className="booking">
      <div className="container">
        <div className="booking-header">
          <span className="section-tag">AGENDAMENTO</span>
          <h2 className="section-title">RESERVE SEU <span>HORÁRIO</span></h2>
          <div className="section-divider"></div>
          <p className="section-subtitle">
            Garanta seu lugar e receba um atendimento exclusivo
          </p>
        </div>

        <div className="booking-container">
          <div className="booking-info">
            <div className="info-card">
              <h3>Informações Importantes</h3>
              <ul>
                <li>
                  <i className="fas fa-check-circle"></i>
                  <span>Confirme seu horário com 24h de antecedência</span>
                </li>
                <li>
                  <i className="fas fa-clock"></i>
                  <span>Chegue 10 minutos antes do horário agendado</span>
                </li>
                <li>
                  <i className="fas fa-ban"></i>
                  <span>Cancelamentos com até 2h de antecedência</span>
                </li>
                <li>
                  <i className="fas fa-credit-card"></i>
                  <span>Aceitamos todos os cartões e dinheiro</span>
                </li>
              </ul>
            </div>
            
            <div className="info-card">
              <h3>Horário de Funcionamento</h3>
              <ul className="schedule-list">
                <li className="schedule-item">
                  <span>Terça a Sexta</span>
                  <strong>09:00 - 20:00</strong>
                </li>
                <li className="schedule-item">
                  <span>Sábado</span>
                  <strong>09:00 - 18:00</strong>
                </li>
                <li className="schedule-item">
                  <span>Domingo</span>
                  <strong>10:00 - 16:00</strong>
                </li>
                <li className="schedule-item closed">
                  <span>Segunda</span>
                  <strong>Fechado</strong>
                </li>
              </ul>
            </div>

            <div className="contact-card">
              <div className="contact-item">
                <i className="fas fa-phone-alt"></i>
                <div>
                  <strong>Telefone</strong>
                  <span>(47) 98438-0373</span>
                </div>
              </div>
              <div className="contact-item">
                <i className="fas fa-map-marker-alt"></i>
                <div>
                  <strong>Endereço</strong>
                  <span>Rua dos Navegadores, 777 - Joinville/SC</span>
                </div>
              </div>
            </div>
          </div>

          <form className="booking-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Nome completo *</label>
              <input 
                type="text" 
                name="nome" 
                value={formData.nome}
                onChange={handleChange}
                required
                placeholder="Digite seu nome"
                className="form-input"
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>WhatsApp *</label>
                <input 
                  type="tel" 
                  name="telefone" 
                  value={formData.telefone}
                  onChange={handleChange}
                  required
                  placeholder="(47) 98438-0373"
                  className="form-input"
                />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input 
                  type="email" 
                  name="email" 
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="seu@email.com"
                  className="form-input"
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Data *</label>
                <input 
                  type="date" 
                  name="data" 
                  value={formData.data}
                  onChange={handleChange}
                  required
                  className="form-input"
                />
              </div>
              <div className="form-group">
                <label>Horário *</label>
                <input 
                  type="time" 
                  name="horario" 
                  value={formData.horario}
                  onChange={handleChange}
                  required
                  className="form-input"
                />
              </div>
            </div>

            <div className="form-group">
              <label>Serviço *</label>
              <select name="servico" value={formData.servico} onChange={handleChange} className="form-select">
                <option value="corte">Corte Tradicional Viking - R$ 45,00</option>
                <option value="barba">Barba de Guerreiro - R$ 35,00</option>
                <option value="combo">Combo Corte + Barba - R$ 70,00</option>
                <option value="navalha">Navalha Especial - R$ 55,00</option>
              </select>
            </div>

            <button type="submit" className="submit-btn" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <i className="fas fa-spinner fa-spin"></i>
                  <span>Enviando...</span>
                </>
              ) : (
                <>
                  <i className="fab fa-whatsapp"></i>
                  <span>Confirmar Agendamento</span>
                </>
              )}
            </button>
            <p className="form-note">
              Você será redirecionado ao WhatsApp para finalizar o agendamento
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Booking;