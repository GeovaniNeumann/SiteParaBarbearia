// src/App.jsx
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Gallery from './components/Gallery';
import Booking from './components/Booking';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton'; // Importe o componente

function App() {
  return (
    <div className="app">
      <Header />
      <Hero />
      <About />
      <Gallery />
      <Booking />
      <Footer />
      <WhatsAppButton /> {/* Adicione aqui */}
    </div>
  );
}

export default App;