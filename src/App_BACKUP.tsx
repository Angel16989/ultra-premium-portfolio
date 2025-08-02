import { useState } from 'react'
import './App.css'

function App() {
  const [activeSection, setActiveSection] = useState('home')
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId)
    const element = document.getElementById(sectionId)
    element?.scrollIntoView({ behavior: 'smooth' })
    setIsMenuOpen(false)
  }

  return (
    <div className="portfolio">
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-logo">
            <h2>Rasik Tiwari</h2>
          </div>
          <div className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
            <a onClick={() => scrollToSection('home')} className={activeSection === 'home' ? 'active' : ''}>Home</a>
            <a onClick={() => scrollToSection('about')} className={activeSection === 'about' ? 'active' : ''}>About</a>
            <a onClick={() => scrollToSection('skills')} className={activeSection === 'skills' ? 'active' : ''}>Skills</a>
            <a onClick={() => scrollToSection('projects')} className={activeSection === 'projects' ? 'active' : ''}>Projects</a>
            <a onClick={() => scrollToSection('experience')} className={activeSection === 'experience' ? 'active' : ''}>Experience</a>
            <a onClick={() => scrollToSection('contact')} className={activeSection === 'contact' ? 'active' : ''}>Contact</a>
          </div>
          <div className="nav-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            <span className="bar"></span>
            <span className="bar"></span>
            <span className="bar"></span>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-content">
          <h1 className="hero-title">
            Hi, I'm <span className="highlight">Rasik Tiwari</span> 👋
          </h1>
          <p className="hero-subtitle">Future IT Helpdesk Pro & Cybersecurity Enthusiast</p>
          <p className="hero-description">
            Currently studying for Google IT Support, AZ-900, and Security+ certifications while gaining hands-on experience through TechSkills Job Ready Program.
          </p>
          <div className="hero-buttons">
            <a href="/personal_details/Rasik Tiwari Resume (1).docx" download="Rasik_Tiwari_Resume.docx" className="btn-primary">
              Download Resume
            </a>
            <button onClick={() => scrollToSection('projects')} className="btn-secondary">
              Projects (Coming Soon)
            </button>
          </div>
        </div>
        <div className="hero-image">
          <div className="profile-photo">
            <img src="/personal_details/me pro.jpeg" alt="Rasik Tiwari" className="profile-img" />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about">
        <div className="container">
          <h2 className="section-title">About Me</h2>
          <div className="about-content">
            <div className="about-text">
              <p>
                I'm a final-year <strong>Bachelor of IT student</strong> at Kent Institute Australia, having transferred from 
                <strong> SISTC Sydney</strong>. Currently participating in the <strong>TechSkills Job Ready Program</strong> at Greenlight MSP, 
                where I'm gaining simulated experience in enterprise IT environments and modern cloud technologies.
              </p>
              <p>
                I'm actively learning <strong>Intune, PowerShell, Entra, Active Directory, Azure, and GitHub</strong> while working toward my 
                Google IT Support, AZ-900, and Security+ certifications. I'm passionate about practical learning and exploring cybersecurity — 
                <strong>currently building portfolio projects that will be uploaded soon!</strong>
              </p>
              <div className="stats">
                <div className="stat">
                  <h3>3</h3>
                  <p>Certifications Studying</p>
                </div>
                <div className="stat">
                  <h3>4+</h3>
                  <p>Projects In Progress</p>
                </div>
                <div className="stat">
                  <h3>2025</h3>
                  <p>Expected Graduation</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="skills">
        <div className="container">
          <h2 className="section-title">Skills</h2>
          <div className="skills-grid">
            <div className="skill-category">
              <h3>IT Support & Security</h3>
              <div className="skill-list">
                <span className="skill-tag">IT Support</span>
                <span className="skill-tag">MFA</span>
                <span className="skill-tag">Active Directory (Basics)</span>
                <span className="skill-tag">Microsoft 365</span>
                <span className="skill-tag">Ticketing Systems</span>
                <span className="skill-tag">Troubleshooting</span>
              </div>
            </div>
            <div className="skill-category">
              <h3>Microsoft & Cloud</h3>
              <div className="skill-list">
                <span className="skill-tag">Intune Deployment</span>
                <span className="skill-tag">PowerShell Scripting</span>
                <span className="skill-tag">Hyper-V</span>
                <span className="skill-tag">Entra ID</span>
                <span className="skill-tag">Azure (Learning)</span>
                <span className="skill-tag">Group Policy</span>
              </div>
            </div>
            <div className="skill-category">
              <h3>Tools & Productivity</h3>
              <div className="skill-list">
                <span className="skill-tag">GitHub</span>
                <span className="skill-tag">Notion</span>
                <span className="skill-tag">Canva</span>
                <span className="skill-tag">Jira</span>
                <span className="skill-tag">Documentation</span>
                <span className="skill-tag">Project Management</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="projects">
        <div className="container">
          <h2 className="section-title">Projects <span className="coming-soon-badge">In Progress</span></h2>
          <div className="projects-grid">
            <div className="project-card">
              <div className="project-image">
                <div className="project-placeholder">CyberShield GymSec</div>
                <div className="status-badge">In Progress</div>
              </div>
              <div className="project-content">
                <h3>CyberShield GymSec</h3>
                <p>IoT gym security simulation project focusing on smart gym infrastructure security assessment and vulnerability testing</p>
                <div className="project-tech">
                  <span>IoT Security</span>
                  <span>Network Analysis</span>
                  <span>Cybersecurity</span>
                </div>
                <div className="project-links">
                  <button className="btn-small disabled">Coming Soon</button>
                  <button className="btn-small disabled">GitHub Soon</button>
                </div>
              </div>
            </div>
            
            <div className="project-card">
              <div className="project-image">
                <div className="project-placeholder">DogSave</div>
                <div className="status-badge">In Progress</div>
              </div>
              <div className="project-content">
                <h3>DogSave</h3>
                <p>Web-based animal record management system for tracking and managing animal rescue operations and adoption processes</p>
                <div className="project-tech">
                  <span>Web Development</span>
                  <span>Database Design</span>
                  <span>Record Management</span>
                </div>
                <div className="project-links">
                  <button className="btn-small disabled">Coming Soon</button>
                  <button className="btn-small disabled">GitHub Soon</button>
                </div>
              </div>
            </div>
            
            <div className="project-card">
              <div className="project-image">
                <div className="project-placeholder">SmartEdu SMS</div>
                <div className="status-badge">In Progress</div>
              </div>
              <div className="project-content">
                <h3>SmartEdu SMS</h3>
                <p>Group academic system project - collaborative student management system with modern web technologies and team-based development</p>
                <div className="project-tech">
                  <span>Group Project</span>
                  <span>Academic System</span>
                  <span>Team Development</span>
                </div>
                <div className="project-links">
                  <button className="btn-small disabled">Coming Soon</button>
                  <button className="btn-small disabled">GitHub Soon</button>
                </div>
              </div>
            </div>
            
            <div className="project-card">
              <div className="project-image">
                <div className="project-placeholder">StarTech College</div>
                <div className="status-badge">In Progress</div>
              </div>
              <div className="project-content">
                <h3>StarTech College Infrastructure</h3>
                <p>Simulated IT infrastructure setup project with complete network planning, cost analysis, and deployment strategy</p>
                <div className="project-tech">
                  <span>IT Infrastructure</span>
                  <span>Network Planning</span>
                  <span>Cost Analysis</span>
                </div>
                <div className="project-links">
                  <button className="btn-small disabled">Coming Soon</button>
                  <button className="btn-small disabled">GitHub Soon</button>
                </div>
              </div>
            </div>
          </div>
          <div className="github-notice">
            <p>🚀 <strong>GitHub Portfolio Coming Soon!</strong> All projects are currently in development and will be uploaded with detailed documentation.</p>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="experience">
        <div className="container">
          <h2 className="section-title">Experience</h2>
          <div className="experience-timeline">
            <div className="experience-item">
              <div className="experience-date">2024 - Present</div>
              <div className="experience-content">
                <h3>IT Trainee <span className="simulated-tag">Simulated Role</span></h3>
                <h4>Greenlight MSP (TechSkills Job Ready Program)</h4>
                <p>Gaining hands-on experience in device deployment and policy configuration through simulated enterprise environment. Learning modern IT practices and cloud technologies.</p>
              </div>
            </div>
            <div className="experience-item">
              <div className="experience-date">2023 - 2025</div>
              <div className="experience-content">
                <h3>Subway Trainer</h3>
                <h4>Subway</h4>
                <p>Team leadership role with responsibility for staff supervision and basic technical troubleshooting. Developed strong communication and problem-solving skills.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Education & Certifications Section */}
      <section id="education" className="education">
        <div className="container">
          <h2 className="section-title">Education & Certifications</h2>
          <div className="education-grid">
            <div className="education-card">
              <h3>Bachelor of Information Technology</h3>
              <h4>Kent Institute Australia (2024-2025)</h4>
              <h4>SISTC Sydney (2023-2024)</h4>
              <p>Comprehensive IT education covering networking, cybersecurity, cloud technologies, and modern IT infrastructure management.</p>
            </div>
            <div className="education-card">
              <h3>Certifications <span className="studying-badge">Currently Studying</span></h3>
              <div className="cert-list">
                <div className="cert-item studying">
                  <span className="cert-status">📚</span>
                  <span>Google IT Support Professional Certificate</span>
                </div>
                <div className="cert-item studying">
                  <span className="cert-status">📚</span>
                  <span>Microsoft AZ-900 (Azure Fundamentals)</span>
                </div>
                <div className="cert-item studying">
                  <span className="cert-status">📚</span>
                  <span>CompTIA Security+ (SY0-701)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <div className="container">
          <h2 className="section-title">Get In Touch</h2>
          <div className="contact-content">
            <div className="contact-info">
              <h3>Let's connect!</h3>
              <p>I'm actively seeking opportunities in IT support and cybersecurity. Feel free to reach out for collaborations or just to chat about tech!</p>
              <div className="contact-details">
                <div className="contact-item">
                  <strong>📧 Email:</strong> rasiktiwari80@gmail.com
                </div>
                <div className="contact-item">
                  <strong>📞 Phone:</strong> 0422 484 005
                </div>
                <div className="contact-item">
                  <strong>🌐 LinkedIn:</strong> <a href="https://linkedin.com/in/rasik-tiwari-2a3859236" target="_blank" rel="noopener noreferrer">Rasik Tiwari</a>
                </div>
                <div className="contact-item">
                  <strong>🐱 GitHub:</strong> <a href="https://github.com/Rasik3331" target="_blank" rel="noopener noreferrer">Rasik3331</a>
                </div>
                <div className="contact-item">
                  <strong>🐦 X (Twitter):</strong> <a href="https://twitter.com/rasik211144" target="_blank" rel="noopener noreferrer">@rasik211144</a>
                </div>
                <div className="contact-item">
                  <strong>📍 Location:</strong> Bomaderry, NSW, Australia
                </div>
              </div>
            </div>
            <form className="contact-form" action="https://formspree.io/f/xwpqnlzw" method="POST">
              <div className="form-group">
                <input type="text" name="name" placeholder="Your Name" required />
              </div>
              <div className="form-group">
                <input type="email" name="email" placeholder="Your Email" required />
              </div>
              <div className="form-group">
                <textarea name="message" placeholder="Your Message" rows={5} required></textarea>
              </div>
              <button type="submit" className="btn-primary">Send Message</button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>&copy; 2025 Rasik Tiwari. All rights reserved.</p>
          <div className="social-links">
            <a href="https://github.com/Rasik3331" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <span>🐱</span> GitHub
            </a>
            <a href="https://linkedin.com/in/rasik-tiwari-2a3859236" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <span>🌐</span> LinkedIn
            </a>
            <a href="https://twitter.com/rasik211144" target="_blank" rel="noopener noreferrer" aria-label="X (Twitter)">
              <span>🐦</span> X (Twitter)
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
