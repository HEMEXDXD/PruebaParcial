import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="home">
      {/* Fondo animado elegante */}
      <div className="aurora-bg"></div>

      {/* Contenido por encima */}
      <div className="hero">
        <h1>Sistema de Proyectos Tecnológicos</h1>
        <p className="lead">
          Explora, filtra y descubre los proyectos innovadores desarrollados por nuestra comunidad académica.
        </p>
      </div>

      <div className="university-info">
        <h3>Información del Estudiante</h3>
        <p><strong>Universidad:</strong> Universidad Internacional SEK</p>
        <p><strong>Nombre:</strong> Mateo Alulema</p>
        <p><strong>Semestre:</strong> 5to semestre</p>
        <p><strong>Carrera:</strong> Desarrollo de Software</p>
      </div>

      <div className="section">
        <h2>¿Qué encontrarás aquí?</h2>
        <p>
          Proyectos tecnológicos son iniciativas que aplican conocimientos científicos y técnicos para resolver problemas reales.
          Desde inteligencia artificial hasta IoT, cada proyecto refleja el talento y la creatividad de nuestros estudiantes e investigadores.
        </p>
      </div>

      <div className="section">
        <h2>Tecnologías detrás de esta plataforma</h2>
        <ul>
          <li>⚛️ React – Interfaces dinámicas y responsivas</li>
          <li>🔥 Firebase Hosting – Despliegue rápido y confiable</li>
          <li>🤖 Inteligencia Artificial – Asistencia en código y diseño</li>
        </ul>
      </div>

      <Link to="/catalogo" className="btn-primary">Explorar Proyectos</Link>
    </div>
  );
};

export default Home;