import { useState, useTransition } from 'react';
import { portfolioData } from '../data/portfolioData';
import ProjectCard from './ProjectCard';
import './Projects.css';

export default function Projects() {
  const { projects } = portfolioData;
  const [activeFilter, setActiveFilter] = useState('All');
  const [isPending, startTransition] = useTransition();

  // Dynamically compute active filters from the projects list
  const categories = Array.from(new Set(projects.map((p) => p.category).filter(Boolean)));
  const hasReact = projects.some((p) => p.technologies?.some((tech) => tech.toLowerCase().includes('react')));
  
  const filters = ['All'];
  categories.forEach((cat) => {
    filters.push(cat);
    // Add "React" helper filter right after "Web Development" if applicable
    if (cat === 'Web Development' && hasReact) {
      filters.push('React');
    }
  });
  if (hasReact && !filters.includes('React')) {
    filters.push('React');
  }

  const handleFilterClick = (filter) => {
    startTransition(() => {
      setActiveFilter(filter);
    });
  };

  // Filter project lists
  const filteredProjects = projects.filter((project) => {
    if (activeFilter === 'All') return true;
    
    // Check if category matches exactly, or if the technology stack contains the query (e.g. for "React")
    if (activeFilter.toLowerCase() === 'react') {
      return project.technologies?.some(tech => tech.toLowerCase().includes('react')) ?? false;
    }
    
    return project.category?.toLowerCase() === activeFilter.toLowerCase();
  });

  return (
    <section className="section" id="projects">
      <div className="container">
        <h2 className="section-title">My Projects</h2>
        <p className="section-subtitle">
          Explore my academic coding projects, open-source work, and application development experiments.
        </p>

        {/* Filter Pills */}
        <div className="projects-filter-container">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => handleFilterClick(filter)}
              className={`filter-btn ${activeFilter === filter ? 'active' : ''}`}
              aria-label={`Filter projects by ${filter}`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Projects Grid with fade animation during filter transition */}
        <div 
          className="projects-grid"
          style={{
            opacity: isPending ? 0.6 : 1,
            transition: 'opacity 0.2s ease-in-out'
          }}
        >
          {filteredProjects.length > 0 ? (
            filteredProjects.map((project) => (
              <div key={project.id} className="animate-fade-in">
                <ProjectCard project={project} />
              </div>
            ))
          ) : (
            <div className="glass-card flex-center" style={{ gridColumn: '1 / -1', minHeight: '200px' }}>
              <p className="terminal-font" style={{ color: 'var(--text-secondary)' }}>
                &gt; No projects found matching category "{activeFilter}". Check back later!
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
