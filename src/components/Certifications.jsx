import { Award, ExternalLink, HelpCircle } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import './Certifications.css';

export default function Certifications() {
  const { certifications } = portfolioData;

  // Filter out empty placeholders (if student clears them) to test empty state
  const validCerts = certifications.filter(
    (cert) => cert.name && cert.name !== '' && !cert.name.includes('[CERTIFICATION_')
  );

  return (
    <section className="section" id="certifications">
      <div className="container">
        <h2 className="section-title">Certifications</h2>
        <p className="section-subtitle">
          Professional development, course certificates, and technical achievements.
        </p>

        {validCerts.length > 0 ? (
          <div className="certs-grid">
            {validCerts.map((cert, idx) => (
              <div key={idx} className="glass-card cert-card">
                <div className="cert-header">
                  <h3 className="cert-title">{cert.name}</h3>
                  <div className="cert-issuer">
                    <Award size={16} />
                    <span>{cert.issuer}</span>
                  </div>
                  <span className="cert-date">Earned: {cert.date}</span>
                </div>
                
                {cert.credentialUrl && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary cert-link-btn"
                    aria-label={`Verify credentials for ${cert.name}`}
                  >
                    <span>Verify Credential</span>
                    <ExternalLink size={14} />
                  </a>
                )}
              </div>
            ))}
          </div>
        ) : (
          /* Empty State Representation */
          <div className="glass-card certs-empty-state">
            <div className="certs-empty-icon flex-center">
              <Award size={32} />
            </div>
            
            <h3 className="certs-empty-title">No Certifications Yet</h3>
            
            <p className="certs-empty-desc">
              I am currently pursuing core academic coursework. Verified external course certifications from platforms like Coursera, edX, or Udemy will appear here once earned.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
