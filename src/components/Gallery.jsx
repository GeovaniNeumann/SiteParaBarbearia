import React, { useState, useEffect } from 'react';
import { galleryImages } from '../data/galleryData';
import '../styles/Gallery.css';

function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedImage, setSelectedImage] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  
  const categories = ['all', ...new Set(galleryImages.map(img => img.category))];

  const filteredImages = selectedCategory === 'all' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === selectedCategory);

  const openModal = (image, index) => {
    setSelectedImage(image);
    setCurrentIndex(index);
    setModalOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setModalOpen(false);
    setSelectedImage(null);
    document.body.style.overflow = 'auto';
  };

  const nextImage = () => {
    if (currentIndex < filteredImages.length - 1) {
      const newIndex = currentIndex + 1;
      setCurrentIndex(newIndex);
      setSelectedImage(filteredImages[newIndex]);
    }
  };

  const prevImage = () => {
    if (currentIndex > 0) {
      const newIndex = currentIndex - 1;
      setCurrentIndex(newIndex);
      setSelectedImage(filteredImages[newIndex]);
    }
  };

  // Fechar modal com tecla ESC e navegar com setas
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (modalOpen) {
        if (e.key === 'Escape') {
          closeModal();
        } else if (e.key === 'ArrowRight') {
          nextImage();
        } else if (e.key === 'ArrowLeft') {
          prevImage();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [modalOpen, currentIndex, filteredImages]);

  // Gerar estrelas aleatórias
  const stars = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    top: Math.random() * 100,
    left: Math.random() * 100,
    delay: Math.random() * 3,
    duration: 2 + Math.random() * 2
  }));

  return (
    <section id="galeria" className="gallery">
      {/* Estrelas decorativas */}
      <div className="gallery-stars">
        {stars.map(star => (
          <div 
            key={star.id}
            className="star"
            style={{
              top: `${star.top}%`,
              left: `${star.left}%`,
              animationDelay: `${star.delay}s`,
              animationDuration: `${star.duration}s`
            }}
          />
        ))}
      </div>

      <div className="container">
        <div className="gallery-header">
          <span className="section-tag">NOSSO TRABALHO</span>
          <h2 className="section-title">GALERIA DE <span>SUCESSOS</span></h2>
          <div className="section-divider"></div>
          <p className="section-subtitle">
            Conheça alguns dos nossos melhores trabalhos
          </p>
        </div>

        <div className="gallery-filters">
          {categories.map(category => (
            <button
              key={category}
              className={`filter-btn ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category === 'all' ? 'TODOS' : category.toUpperCase()}
            </button>
          ))}
        </div>

        <div className="gallery-grid">
          {filteredImages.map((image, index) => (
            <div 
              key={image.id} 
              className="gallery-item"
              onClick={() => openModal(image, index)}
            >
              <img src={image.url} alt={image.title} loading="lazy" />
              <div className="gallery-zoom-icon">
                <i className="fas fa-search-plus"></i>
              </div>
              <div className="gallery-overlay">
                <h3>{image.title}</h3>
                <p>{image.category}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal/Lightbox */}
      {modalOpen && selectedImage && (
        <div className="modal-overlay active" onClick={closeModal}>
          <div className="modal-container">
            <button className="modal-close" onClick={closeModal}>
              <i className="fas fa-times"></i>
            </button>

            {currentIndex > 0 && (
              <button className="modal-nav modal-prev" onClick={(e) => {
                e.stopPropagation();
                prevImage();
              }}>
                <i className="fas fa-chevron-left"></i>
              </button>
            )}

            {currentIndex < filteredImages.length - 1 && (
              <button className="modal-nav modal-next" onClick={(e) => {
                e.stopPropagation();
                nextImage();
              }}>
                <i className="fas fa-chevron-right"></i>
              </button>
            )}

            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <img 
                src={selectedImage.url} 
                alt={selectedImage.title} 
                className="modal-image"
              />
              <div className="modal-info">
                <div className="modal-counter">
                  {currentIndex + 1} / {filteredImages.length}
                </div>
                <h3 className="modal-title">{selectedImage.title}</h3>
                <p className="modal-category">{selectedImage.category}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Gallery;