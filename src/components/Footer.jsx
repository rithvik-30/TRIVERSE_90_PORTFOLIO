import { Mail } from 'lucide-react';
import { Github, Linkedin } from './SocialIcons';
import { portfolioData } from '../data/portfolioData';
import './Footer.css';

export default function Footer() {
  const { personalInfo } = portfolioData;
  const currentYear = new Date().getFullYear();
  const displayName = personalInfo.name === '[YOUR_NAME]' ? 'Student Name' : personalInfo.name;

  return (
    <footer className="footer-container">
      <div className="footer-content">
        {/* Left Side - Tagline */}
        <div className="footer-brand">
          <h3 className="footer-logo">{displayName}</h3>
          <p className="footer-tagline">Computer Science Student & Frontend Developer</p>
        </div>

        {/* Right Side - Socials and Copyright */}
        <div className="footer-right">
          <div className="footer-links">
            <a
              href={`mailto:${personalInfo.email}`}
              className="footer-link"
              aria-label="Email Address"
              id="footer-email-link"
            >
              <Mail size={20} />
            </a>
            
            <a
              href={`https://github.com/${personalInfo.github}`}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
              aria-label="GitHub Profile"
              id="footer-github-link"
            >
              <Github size={20} />
            </a>

            <a
              href={`https://linkedin.com/in/${personalInfo.linkedin}`}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
              aria-label="LinkedIn Profile"
              id="footer-linkedin-link"
            >
              <Linkedin size={20} />
            </a>
          </div>

          <div className="footer-copyright">
            © {currentYear} {displayName}. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
