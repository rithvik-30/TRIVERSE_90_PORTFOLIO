import { GraduationCap, Sparkles, Code2, Compass } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import './About.css';

export default function About() {
  const { personalInfo, about } = portfolioData;

  return (
    <section className="section" id="about">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <p className="section-subtitle">
          My academic foundation, software interests, and journey in computer science.
        </p>

        <div className="about-container">
          {/* Left Column: Bio & Academic Card */}
          <div className="about-left">
            <div className="glass-card">
              <h3 className="about-academic-title" style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                <Code2 size={22} className="text-primary" />
                My Bio
              </h3>
              <p className="about-bio">
                {personalInfo.bio}
              </p>
            </div>

            <div className="glass-card about-academic-card">
              <h3 className="about-academic-title" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <GraduationCap size={22} className="text-primary" />
                Academic Background
              </h3>
              <p className="about-academic-text" style={{ marginTop: '12px' }}>
                {about.academicGoals}
              </p>
            </div>
          </div>

          {/* Right Column: Interests & Technical Focus */}
          <div className="about-right">
            {/* Interests Card */}
            <div className="glass-card about-interests-card">
              <h3 className="about-card-title">
                <Compass size={20} className="text-primary" />
                Fields of Interest
              </h3>
              <ul className="about-list">
                {about.interests.map((interest, idx) => (
                  <li key={idx} className="about-list-item">
                    <Sparkles size={16} />
                    <span>{interest}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Technical Focus Card */}
            <div className="glass-card about-focus-card">
              <h3 className="about-card-title">
                <Code2 size={20} className="text-primary" />
                Current Technical Focus
              </h3>
              <div className="about-focus-grid">
                {about.technicalFocus.map((focus, idx) => (
                  <div key={idx} className="about-focus-item">
                    <span className="terminal-font" style={{ color: 'var(--primary)', fontWeight: 'bold' }}>&gt;</span>
                    <span>{focus}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
