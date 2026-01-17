import React, { useState } from 'react';
import ProjectCard from './ProjectCard';
import ProjectModal from './ProjectModal';
import FilterBar from './FilterBar';
import projectsData from '../data/projects';

const ProjectList = () => {
  const [filters, setFilters] = useState({ area: '', status: '', impact: '' });
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = projectsData.filter(p => {
    return (
      (filters.area ? p.area === filters.area : true) &&
      (filters.status ? p.status === filters.status : true) &&
      (filters.impact ? p.impact === filters.impact : true)
    );
  });

  return (
    <div>
      <h2 style={{ textAlign: 'center', marginBottom: '1rem' }}>
        Explorando {filteredProjects.length} proyectos
      </h2>
      <FilterBar filters={filters} setFilters={setFilters} />

      <div className="project-grid">
        {filteredProjects.map(project => (
          <div key={project.id} onClick={() => setSelectedProject(project)} style={{ cursor: 'pointer' }}>
            <ProjectCard project={project} />
          </div>
        ))}
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
};

export default ProjectList;