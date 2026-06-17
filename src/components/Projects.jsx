import { useState } from 'react';
import { projects } from '../data/projects';
import { Card } from './shared/Card';
import { ProjectModal } from './ProjectModal';
import './Projects.css';

export function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <>
      <section id="casos" className="projects">
        <div className="projects-container">
          <div className="projects-header">
            <h2>Algunos de nuestros trabajos</h2>
          </div>
          <div className="projects-grid">
            {projects.map(project => (
              <Card 
                key={project.id}
                className="project-card"
                onClick={() => setSelectedProject(project)}
              >
                <div className="project-preview" style={{ backgroundColor: project.preview === 'ai-chat' ? '#f8f9fa' : '#eef1f4' }}>
                  <img src= {project.image} alt={project.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div className="project-info">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <ProjectModal 
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}
