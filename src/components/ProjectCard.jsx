import { useState } from 'react';
import { ExternalLink, Info, X } from 'lucide-react';
import { Github } from './SocialIcons';
import './Projects.css';

export default function ProjectCard({ project }) {
  const [showModal, setShowModal] = useState(false);
  const { title, description, longDescription, image, technologies, githubUrl, liveUrl } = project;

  return (
    <>
      <div className="glass-card project-card">
        {/* Project Image */}
        <div className="project-card-image-wrapper">
          <img src={image} alt={title} className="project-card-img" loading="lazy" />
        </div>

        {/* Content Area */}
        <div className="project-card-content">
          {/* Tech Badges */}
          <div className="project-card-tags">
            {technologies.map((tech, idx) => (
              <span key={idx} className="project-card-tag">
                {tech}
              </span>
            ))}
          </div>

          <h3 className="project-card-title">{title}</h3>
          
          <p className="project-card-desc">{description}</p>

          {/* Details Trigger */}
          {longDescription && (
            <button
              onClick={() => setShowModal(true)}
              className="project-card-details-trigger"
              aria-label={`View detailed details for ${title}`}
            >
              <Info size={14} />
              <span>Details & Key Features</span>
            </button>
          )}

          {/* Footer Actions */}
          <div className="project-card-actions">
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary project-card-btn"
              aria-label={`View source code for ${title} on GitHub`}
            >
              <Github size={16} />
              <span>Code</span>
            </a>
            
            {liveUrl ? (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary project-card-btn"
                aria-label={`View live demo of ${title}`}
              >
                <ExternalLink size={16} />
                <span>Demo</span>
              </a>
            ) : (
              <button
                className="btn btn-secondary project-card-btn"
                disabled
                style={{ opacity: 0.5, cursor: 'not-allowed' }}
                title="Live demo not available"
              >
                <span>No Demo</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Details Modal */}
      {showModal && (
        <div className="project-modal-backdrop" onClick={() => setShowModal(false)}>
          <div className="project-modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="project-modal-body">
              <button
                onClick={() => setShowModal(false)}
                className="project-modal-close"
                aria-label="Close details"
              >
                <X size={20} />
              </button>
              
              <h3 className="project-card-title" style={{ fontSize: '1.8rem', marginBottom: '16px', color: 'var(--primary)' }}>
                {title}
              </h3>
              
              <div className="project-card-tags" style={{ marginBottom: '24px' }}>
                {technologies.map((tech, idx) => (
                  <span key={idx} className="project-card-tag">
                    {tech}
                  </span>
                ))}
              </div>

              <div style={{ maxHeight: '60vh', overflowY: 'auto', paddingRight: '8px' }}>
                <p style={{ fontSize: '1rem', color: 'var(--text-secondary)', lineHeight: '1.7', whiteSpace: 'pre-wrap' }}>
                  {longDescription}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
