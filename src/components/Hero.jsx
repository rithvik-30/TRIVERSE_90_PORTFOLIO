import { ArrowRight, Download, Terminal as TerminalIcon } from 'lucide-react';
import { Github, Linkedin } from './SocialIcons';
import { portfolioData } from '../data/portfolioData';
import './Hero.css';

export default function Hero() {
  const { personalInfo } = portfolioData;
  const name = personalInfo.name === '[YOUR_NAME]' ? 'Student Name' : personalInfo.name;
  
  const handleViewProjects = () => {
    const element = document.getElementById('projects');
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero-section section" id="home">
      <div className="hero-grid container">
        {/* Left column: Text content */}
        <div className="hero-content animate-fade-in-up">
          <div className="hero-badge">
            <TerminalIcon size={16} />
            <span>sys.init() completed</span>
          </div>
          
          <h1 className="hero-title">
            Hi, I'm <br />
            <span>{name}</span>
          </h1>
          
          <h2 className="hero-subtitle">
            {personalInfo.title}
          </h2>
          
          <p className="hero-description">
            {personalInfo.headline}
          </p>
          
          <div className="hero-actions">
            <button onClick={handleViewProjects} className="btn btn-primary" id="view-projects-btn">
              <span>View My Projects</span>
              <ArrowRight size={18} />
            </button>
            
            <a 
              href={`${personalInfo.resumeUrl}?t=${Date.now()}`} 
              download="Rithvik_Resume.docx" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn btn-secondary" 
              id="download-resume-btn"
            >
              <Download size={18} />
              <span>Download Resume</span>
            </a>
          </div>

          <div className="hero-socials">
            <a
              href={`https://github.com/${personalInfo.github}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-icon"
              aria-label="GitHub Profile"
              id="github-social-link"
            >
              <Github size={20} />
            </a>
            <a
              href={`https://linkedin.com/in/${personalInfo.linkedin}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-icon"
              aria-label="LinkedIn Profile"
              id="linkedin-social-link"
            >
              <Linkedin size={20} />
            </a>
          </div>
        </div>

        {/* Right column: Profile Photo Window */}
        <div className="animate-fade-in delay-2">
          <div className="terminal-wrapper">
            {/* Terminal Window Header */}
            <div className="terminal-header">
              <div className="terminal-dots">
                <span className="terminal-dot dot-red"></span>
                <span className="terminal-dot dot-yellow"></span>
                <span className="terminal-dot dot-green"></span>
              </div>
              <div className="terminal-title">profile.jpg</div>
              <div style={{ width: '48px' }}></div> {/* Spacer to align title */}
            </div>

            {/* Profile Image taking the entire square */}
            <div className="terminal-image-container">
              <img src="/profile.jpg" alt={name} className="terminal-full-img" />
              <div className="terminal-avatar-scanlines"></div>
              <div className="terminal-avatar-glow"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
