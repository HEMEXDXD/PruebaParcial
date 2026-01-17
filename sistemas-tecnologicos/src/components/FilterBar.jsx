import React from 'react';
import './FilterBar.css';

const FilterBar = ({ filters, setFilters }) => {
  const areas = ['', 'Software', 'IA', 'IoT', 'Web', 'Redes', 'Seguridad'];
  const estados = ['', 'Propuesto', 'En Desarrollo', 'Finalizado'];
  const impactos = ['', 'Alto', 'Medio', 'Bajo'];

  const handleClick = (key, value) => {
    setFilters({ ...filters, [key]: value });
  };

  return (
    <div className="filter-bar">
      <div className="filter-group">
        <span className="filter-label">Área</span>
        <div className="pill-group">
          {areas.map(a => (
            <button
              key={a}
              className={`pill ${filters.area === a ? 'active' : ''}`}
              onClick={() => handleClick('area', a)}
            >
              {a || 'Todas'}
            </button>
          ))}
        </div>
      </div>

      <div className="filter-group">
        <span className="filter-label">Estado</span>
        <div className="pill-group">
          {estados.map(s => (
            <button
              key={s}
              className={`pill ${filters.status === s ? 'active' : ''}`}
              onClick={() => handleClick('status', s)}
            >
              {s || 'Todos'}
            </button>
          ))}
        </div>
      </div>

      <div className="filter-group">
        <span className="filter-label">Impacto</span>
        <div className="pill-group">
          {impactos.map(i => (
            <button
              key={i}
              className={`pill ${filters.impact === i ? 'active' : ''}`}
              onClick={() => handleClick('impact', i)}
            >
              {i || 'Todos'}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FilterBar;