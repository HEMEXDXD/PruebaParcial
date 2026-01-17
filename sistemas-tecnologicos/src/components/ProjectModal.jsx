import React, { useMemo } from 'react';
import ImageCarousel from './ImageCarousel';
import './ProjectModal.css';

const ProjectModal = ({ project, onClose }) => {
  // Orden aleatorio cada vez que se abre
  const shuffledImages = useMemo(() => {
    return project ? [...project.images].sort(() => Math.random() - 0.5) : [];
  }, [project?.images]);

  if (!project) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>✕</button>

        <div className="modal-header">
          <ImageCarousel images={shuffledImages} />
          <div className="modal-badges">
            <span className={`badge status ${project.status.toLowerCase().replace(' ', '-')}`}>{project.status}</span>
            <span className={`badge impact ${project.impact.toLowerCase()}`}>{project.impact} impacto</span>
          </div>
        </div>

        <div className="modal-body">
          <h2>{project.name}</h2>
          <p className="area">{project.area}</p>
          <p className="long-desc">{project.longDesc}</p>

          <div className="tech-section">
            <h3>Tecnologías utilizadas</h3>
            <div className="tech-tags">
              {project.technologies.map(t => (
                <span key={t} className="tech-tag">{t}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;