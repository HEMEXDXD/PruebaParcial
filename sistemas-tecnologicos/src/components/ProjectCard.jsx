import React from 'react';
import './ProjectCard.css';
import { FaShieldAlt, FaRobot, FaNetworkWired, FaRecycle, FaCode, FaLeaf } from 'react-icons/fa';

const ProjectCard = ({ project }) => {
  const projectIcons = {
    "SmartFarm IoT": <FaLeaf size={120} color="#47a447" />,
    "SafeNet": <FaShieldAlt size={120} color="#f59e0b" />,
    "EduBot": <FaRobot size={120} color="#3b82f6" />,
    "RedSwift": <FaNetworkWired size={120} color="#6b7280" />,
    "EcoTrack": <FaRecycle size={120} color="#10b981" />,
    "CodeLearn": <FaCode size={120} color="#c0c0c0" />
  };

  const icon = projectIcons[project.name] || <FaCode size={120} color="#c0c0c0" />;

  return (
    <div className="project-card">
      {/* Iconos aún más grandes y centrados arriba del título */}
      <div className="card-header">
        {icon}
      </div>

      <div className="card-content">
        <h3>{project.name}</h3>
        <p className="area">{project.area}</p>
        <p className="description">{project.shortDesc}</p>
      </div>

      <div className="card-overlay">
        <span className={`badge impact ${project.impact.toLowerCase()}`}>{project.impact}</span>
        <span className={`badge status ${project.status.toLowerCase().replace(' ', '-')}`}>{project.status}</span>
      </div>
    </div>
  );
};

export default ProjectCard;