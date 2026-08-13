import { Code, Globe, Database, Wrench } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import './Skills.css';

export default function Skills() {
  const { skills } = portfolioData;

  const categories = [
    {
      key: 'languages',
      title: 'Programming Languages',
      icon: <Code size={20} className="text-primary" />,
      items: skills.languages
    },
    {
      key: 'webDev',
      title: 'Web Development',
      icon: <Globe size={20} className="text-primary" />,
      items: skills.webDev
    },
    {
      key: 'databases',
      title: 'Database Management',
      icon: <Database size={20} className="text-primary" />,
      items: skills.databases
    },
    {
      key: 'tools',
      title: 'Tools & Workflows',
      icon: <Wrench size={20} className="text-primary" />,
      items: skills.tools
    }
  ];

  return (
    <section className="section" id="skills">
      <div className="container">
        <h2 className="section-title">My Skills</h2>
        <p className="section-subtitle">
          A representation of the languages, frameworks, databases, and development tools I work with.
        </p>

        <div className="skills-grid">
          {categories.map((category) => (
            <div key={category.key} className="glass-card skills-category-card">
              <h3 className="skills-category-title">
                {category.icon}
                <span>{category.title}</span>
              </h3>
              
              <div className="skills-badge-list">
                {category.items && category.items.length > 0 ? (
                  category.items.map((skill, idx) => (
                    <div key={idx} className="skill-badge">
                      <span className="skill-badge-name">{skill.name}</span>
                      <span className="skill-badge-level">{skill.level}</span>
                    </div>
                  ))
                ) : (
                  <p className="terminal-font" style={{ color: 'var(--text-tertiary)', fontSize: '0.9rem' }}>
                    No skills configured in this category.
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
