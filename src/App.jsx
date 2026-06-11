import React, { useState } from 'react';
import './App.css';

function App() {
  const slides = [
    {
      id: 1,
      title: "Marcha por los Derechos Laborales",
      tag: "Historia",
      description: "Conmemoración pacífica en las principales avenidas del país, recordando las conquistas sociales del movimiento obrero.",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 2,
      title: "Fundación de la Central Obrera",
      tag: "Hito",
      description: "Un pilar institucional fundamental fundado en 1952 para centralizar la defensa de la clase trabajadora boliviana.",
      image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 3,
      title: "La Fuerza Minera de Bolivia",
      tag: "Legado",
      description: "Reconocimiento al sector que históricamente impulsó la economía y los derechos laborales en el país.",
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80"
    }
  ];

  const [currentSlide, setCurrentSlide] = useState(0);
  const [activeTab, setActiveTab] = useState('bienvenida');

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  return (
    <div className="app-container">
      {/* HEADER PREMIUM */}
      <header className="main-header">
        <div className="header-badge">1 de Mayo</div>
        <h1>Día del Trabajo en Bolivia</h1>
        <p className="header-subtitle">Historia, Legado y Homenaje al Movimiento Obrero</p>
      </header>

      {/* NAVBAR MODERNA */}
      <nav className="modern-navbar">
        {['bienvenida', 'historia', 'personajes', 'feriado'].map((tab) => (
          <button 
            key={tab}
            className={`nav-link ${activeTab === tab ? 'active' : ''}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </nav>

      {/* CONTENIDO EN GRID */}
      <main className="content-grid">
        
        {/* COLUMNA IZQUIERDA: CARRUSEL PROFESIONAL */}
        <section className="dashboard-card carrusel-card">
          <div className="card-header">
            <span className="card-category">Archivo Visual</span>
            <h2>Galería Histórica</h2>
          </div>
          
          <div className="interactive-slider">
            <div 
              className="slider-image-panel"
              style={{ backgroundImage: `url(${slides[currentSlide].image})` }}
            >
              <span className="slide-tag">{slides[currentSlide].tag}</span>
              
              <button className="nav-arrow prev" onClick={prevSlide} aria-label="Anterior">&#10094;</button>
              <button className="nav-arrow next" onClick={nextSlide} aria-label="Siguiente">&#10095;</button>
            </div>
            
            <div className="slider-info-panel">
              <h3>{slides[currentSlide].title}</h3>
              <p>{slides[currentSlide].description}</p>
            </div>
          </div>

          <div className="bullet-indicators">
            {slides.map((_, idx) => (
              <span 
                key={idx} 
                className={`bullet ${idx === currentSlide ? 'active' : ''}`}
                onClick={() => setCurrentSlide(idx)}
              ></span>
            ))}
          </div>
        </section>

        {/* COLUMNA DERECHA: INFORMACIÓN DETALLADA */}
        <section className="dashboard-card info-card">
          <div className="card-header">
            <span className="card-category">Biografía Destacada</span>
            <h2>Líderes Sindicales</h2>
          </div>

          <div className="profile-badge">
            <div className="profile-avatar">
              <span>JL</span>
            </div>
            <div className="profile-details">
              <h3>Juan Lechín Oquendo</h3>
              <p className="profile-role">Secretario Ejecutivo Histórico (COB)</p>
            </div>
          </div>

          <p className="profile-bio">
            Figura indispensable del sindicalismo boliviano. Lideró la FSTMB y la Central Obrera Boliviana, 
            siendo pieza clave en la Revolución de 1952 y en la consolidación de la jornada laboral justa.
          </p>

          <div className="divider-line"></div>

          <div className="highlight-box">
            <div className="box-icon">📅</div>
            <div className="box-content">
              <h4>Régimen del Feriado Nacional</h4>
              <p>El 1 de mayo es considerado feriado nacional obligatorio con suspensión de actividades públicas y privadas en todo el territorio del Estado Plurinacional.</p>
            </div>
          </div>
        </section>

      </main>

      {/* FOOTER CORPORATIVO */}
      <footer className="main-footer">
        <p>&copy; 2026 — Diseñado por RONALD ALBORTA.</p>
      </footer>
    </div>
  );
}

export default App;