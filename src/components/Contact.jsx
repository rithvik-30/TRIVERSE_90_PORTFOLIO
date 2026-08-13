import { useState } from 'react';
import { Mail, CheckCircle, XCircle, AlertTriangle, Send } from 'lucide-react';
import { Github, Linkedin } from './SocialIcons';
import { portfolioData } from '../data/portfolioData';
import './Contact.css';

export default function Contact() {
  const { personalInfo, contactForm } = portfolioData;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null); // 'success' | 'demo-success' | 'error' | null
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
    // Clear validation error when typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const tempErrors = {};
    if (!formData.name.trim()) {
      tempErrors.name = 'Name is required.';
    } else if (formData.name.trim().length < 2) {
      tempErrors.name = 'Name must be at least 2 characters.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email) {
      tempErrors.email = 'Email is required.';
    } else if (!emailRegex.test(formData.email)) {
      tempErrors.email = 'Please enter a valid email address.';
    }

    if (!formData.message.trim()) {
      tempErrors.message = 'Message is required.';
    } else if (formData.message.trim().length < 10) {
      tempErrors.message = 'Message must be at least 10 characters.';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    setStatus(null);

    // Check if configuration endpoint is a placeholder
    const isConfigPlaceholder =
      !contactForm.endpoint ||
      contactForm.endpoint === 'YOUR_API_KEY_OR_ENDPOINT_HERE' ||
      contactForm.endpoint.includes('[') ||
      contactForm.endpoint.includes(']');

    if (isConfigPlaceholder) {
      // Simulate form submission to let the student test the flow locally
      setTimeout(() => {
        setLoading(false);
        setStatus('demo-success');
        setFormData({ name: '', email: '', message: '' });
      }, 1500);
      return;
    }

    // Real API Submission
    try {
      let url = '';
      let body = {};
      const headers = {
        'Content-Type': 'application/json',
        Accept: 'application/json'
      };

      if (contactForm.provider === 'web3forms') {
        url = 'https://api.web3forms.com/submit';
        body = JSON.stringify({
          access_key: contactForm.endpoint,
          name: formData.name,
          email: formData.email,
          message: formData.message,
          subject: `New Portfolio Message from ${formData.name}`
        });
      } else {
        // Formspree provider
        url = `https://formspree.io/f/${contactForm.endpoint}`;
        body = JSON.stringify(formData);
      }

      const response = await fetch(url, {
        method: 'POST',
        headers,
        body
      });

      const result = await response.json();

      if (response.ok && (result.success || result.ok)) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
      } else {
        throw new Error(result.message || 'Submission failed');
      }
    } catch (err) {
      console.error('Contact Form Error:', err);
      setStatus('error');
    } finally {
      setLoading(false);
    }
  };

  const isDemoSuccess = status === 'demo-success';

  return (
    <section className="section" id="contact">
      <div className="container">
        <h2 className="section-title">Get In Touch</h2>
        <p className="section-subtitle">
          Have an assignment, a project idea, or just want to chat? Reach out to me below!
        </p>

        <div className="contact-grid">
          {/* Left Column: Direct Links */}
          <div className="contact-info-cards">
            <a href={`mailto:${personalInfo.email}`} className="glass-card contact-info-card" id="contact-email-card">
              <div className="contact-info-icon">
                <Mail size={24} />
              </div>
              <div className="contact-info-details">
                <span className="contact-info-label">Email Me</span>
                <span className="contact-info-value">{personalInfo.email}</span>
              </div>
            </a>

            <a href={`https://github.com/${personalInfo.github}`} target="_blank" rel="noopener noreferrer" className="glass-card contact-info-card" id="contact-github-card">
              <div className="contact-info-icon">
                <Github size={24} />
              </div>
              <div className="contact-info-details">
                <span className="contact-info-label">GitHub</span>
                <span className="contact-info-value">github.com/{personalInfo.github === 'YOUR_GITHUB_USERNAME' ? 'Student' : personalInfo.github}</span>
              </div>
            </a>

            <a href={`https://linkedin.com/in/${personalInfo.linkedin}`} target="_blank" rel="noopener noreferrer" className="glass-card contact-info-card" id="contact-linkedin-card">
              <div className="contact-info-icon">
                <Linkedin size={24} />
              </div>
              <div className="contact-info-details">
                <span className="contact-info-label">LinkedIn</span>
                <span className="contact-info-value">linkedin.com/in/{personalInfo.linkedin === 'YOUR_LINKEDIN_USERNAME' ? 'Student' : personalInfo.linkedin}</span>
              </div>
            </a>
          </div>

          {/* Right Column: Contact Form */}
          <div className="glass-card contact-form-container">
            <form onSubmit={handleSubmit} className="contact-info-cards" style={{ gap: '20px' }} noValidate>
              
              {/* Form Instructions / Alert */}
              {(!status || isDemoSuccess) && (
                <div className="form-alert alert-warning">
                  <AlertTriangle size={18} style={{ flexShrink: 0 }} />
                  <div>
                    <strong>Form Setup Instruction:</strong> {contactForm.instructions}
                    <br />
                    Currently running in <em>demo mode</em>. The form will mock success on submit.
                  </div>
                </div>
              )}

              {/* Status Messages */}
              {status === 'success' && (
                <div className="form-alert alert-success">
                  <CheckCircle size={20} style={{ flexShrink: 0 }} />
                  <div>
                    <strong>Success!</strong> Your message has been sent successfully. I will get back to you soon.
                  </div>
                </div>
              )}

              {isDemoSuccess && (
                <div className="form-alert alert-success">
                  <CheckCircle size={20} style={{ flexShrink: 0 }} />
                  <div>
                    <strong>Demo Submission Success!</strong> Your input is valid. Once you update the <code>contactForm.endpoint</code> in <code>portfolioData.js</code>, this form will send real emails.
                  </div>
                </div>
              )}

              {status === 'error' && (
                <div className="form-alert alert-error">
                  <XCircle size={20} style={{ flexShrink: 0 }} />
                  <div>
                    <strong>Error!</strong> Something went wrong during submission. Please try again later or email me directly.
                  </div>
                </div>
              )}

              {/* Name Input */}
              <div className="form-group">
                <label htmlFor="name-input" className="form-label">Full Name</label>
                <input
                  type="text"
                  id="name-input"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  className="form-input"
                  disabled={loading}
                />
                {errors.name && <span className="terminal-font" style={{ color: 'var(--accent)', fontSize: '0.8rem' }}>{errors.name}</span>}
              </div>

              {/* Email Input */}
              <div className="form-group">
                <label htmlFor="email-input" className="form-label">Email Address</label>
                <input
                  type="email"
                  id="email-input"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className="form-input"
                  disabled={loading}
                />
                {errors.email && <span className="terminal-font" style={{ color: 'var(--accent)', fontSize: '0.8rem' }}>{errors.email}</span>}
              </div>

              {/* Message Textarea */}
              <div className="form-group">
                <label htmlFor="message-textarea" className="form-label">Message</label>
                <textarea
                  id="message-textarea"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Type your message here..."
                  className="form-input form-textarea"
                  disabled={loading}
                ></textarea>
                {errors.message && <span className="terminal-font" style={{ color: 'var(--accent)', fontSize: '0.8rem' }}>{errors.message}</span>}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="btn btn-primary"
                disabled={loading}
                style={{ width: '100%', gap: '8px' }}
                id="submit-contact-btn"
              >
                {loading ? (
                  <>
                    <span className="terminal-cursor" style={{ margin: 0, width: '12px', height: '12px' }}></span>
                    <span>Sending Message...</span>
                  </>
                ) : (
                  <>
                    <Send size={18} />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
