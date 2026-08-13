import { Award, BookOpen } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import './Education.css';

export default function Education() {
  const { education } = portfolioData;

  return (
    <section className="section" id="education">
      <div className="container">
        <h2 className="section-title">Education</h2>
        <p className="section-subtitle">
          My academic records, coursework, and current university enrollment status.
        </p>

        <div className="timeline-container">
          {education.map((item, idx) => (
            <div key={idx} className="timeline-item">
              {/* Timeline Node */}
              <div className="timeline-node"></div>
              
              {/* Education Content Card */}
              <div className="glass-card education-card">
                <div className="education-header">
                  <div>
                    <h3 className="education-inst">{item.institution}</h3>
                    <h4 className="education-major">{item.degree}</h4>
                    <span className="education-dept">{item.department}</span>
                  </div>
                  
                  <span className="education-date">
                    {item.startYear} — {item.endYear} (Expected)
                  </span>
                </div>

                <ul className="education-details">
                  {item.details.map((detail, dIdx) => (
                    <li key={dIdx} className="education-details-item">
                      <BookOpen size={16} />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
