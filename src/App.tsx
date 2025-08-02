import { useState, useEffect, useRef } from 'react'
import './App.css'

function App() {
  const [activeSection, setActiveSection] = useState('home')
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [typedText, setTypedText] = useState('')
  const [currentTextIndex, setCurrentTextIndex] = useState(0)
  const [isTyping, setIsTyping] = useState(true)
  const [showMatrix, setShowMatrix] = useState(false)
  const [darkMode, setDarkMode] = useState(false)
  const [konami, setKonami] = useState('')
  const canvasRef = useRef<HTMLCanvasElement>(null)

  // Admin Panel States
  const [isAdmin, setIsAdmin] = useState(false)
  const [showAdminPanel, setShowAdminPanel] = useState(false)
  const [hackerMode, setHackerMode] = useState(false) // Default to professional theme
  const [showLoginModal, setShowLoginModal] = useState(false)
  const [loginCredentials, setLoginCredentials] = useState({ username: '', password: '' })
  const [loginError, setLoginError] = useState('')

  const typingTexts = [
    "Future IT Helpdesk Pro & Cybersecurity Enthusiast",
    "Ethical Hacker in Training 🛡️",
    "Cloud Security Specialist",
    "Digital Forensics Explorer",
    "Network Defense Architect"
  ]

  const professionalTexts = [
    "IT Support Professional & Cloud Specialist",
    "Microsoft Certified Azure Specialist",
    "Enterprise IT Solutions Expert", 
    "Cybersecurity & Infrastructure Specialist",
    "Technology Support Professional"
  ]

  // Enhanced mouse tracking for particle effects
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  // Advanced typewriter effect - uses current theme texts
  useEffect(() => {
    const currentTexts = hackerMode ? typingTexts : professionalTexts
    const currentText = currentTexts[currentTextIndex]
    let timeout: number

    if (isTyping) {
      if (typedText.length < currentText.length) {
        timeout = setTimeout(() => {
          setTypedText(currentText.slice(0, typedText.length + 1))
        }, 100)
      } else {
        timeout = setTimeout(() => {
          setIsTyping(false)
        }, 2000)
      }
    } else {
      if (typedText.length > 0) {
        timeout = setTimeout(() => {
          setTypedText(typedText.slice(0, -1))
        }, 50)
      } else {
        setCurrentTextIndex((prev) => (prev + 1) % currentTexts.length)
        setIsTyping(true)
      }
    }

    return () => clearTimeout(timeout)
  }, [typedText, isTyping, currentTextIndex, hackerMode, typingTexts, professionalTexts])

  // Secret Admin Access - Triple click on logo
  useEffect(() => {
    let clickCount = 0
    const handleLogoClick = () => {
      clickCount++
      if (clickCount === 3) {
        setShowLoginModal(true)
        clickCount = 0
      }
      setTimeout(() => { clickCount = 0 }, 1000)
    }

    const logo = document.querySelector('.nav-logo')
    logo?.addEventListener('click', handleLogoClick)
    return () => logo?.removeEventListener('click', handleLogoClick)
  }, [])

  // Admin Login Function
  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (loginCredentials.username === 'rasiktiwari' && loginCredentials.password === 'Angel123') {
      setIsAdmin(true)
      setShowLoginModal(false)
      setShowAdminPanel(true)
      setLoginError('')
      setLoginCredentials({ username: '', password: '' })
    } else {
      setLoginError('Invalid credentials')
      setTimeout(() => setLoginError(''), 3000)
    }
  }

  // Admin Logout
  const handleAdminLogout = () => {
    setIsAdmin(false)
    setShowAdminPanel(false)
  }

  // Theme Toggle Function
  const toggleTheme = () => {
    setHackerMode(!hackerMode)
    setTypedText('')
    setCurrentTextIndex(0)
    setIsTyping(true)
  }

  // Apply theme to body element
  useEffect(() => {
    if (hackerMode) {
      document.body.className = 'hacker-theme'
      document.body.style.background = 'linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%)'
      document.body.style.color = '#00ff41'
      document.body.style.fontFamily = "'JetBrains Mono', 'Fira Code', 'Consolas', monospace"
    } else {
      document.body.className = 'professional-theme'
      document.body.style.background = '#ffffff'
      document.body.style.color = '#333333'
      document.body.style.fontFamily = "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
    }
    
    // Clean up on unmount
    return () => {
      document.body.className = ''
      document.body.style.background = ''
      document.body.style.color = ''
      document.body.style.fontFamily = ''
    }
  }, [hackerMode])

  // Konami Code Easter Egg
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      const konamiCode = 'ArrowUpArrowUpArrowDownArrowDownArrowLeftArrowRightArrowLeftArrowRightKeyBKeyA'
      const newKonami = konami + e.code
      
      if (konamiCode.startsWith(newKonami)) {
        setKonami(newKonami)
        if (newKonami === konamiCode) {
          setShowMatrix(true)
          setTimeout(() => setShowMatrix(false), 10000)
          setKonami('')
        }
      } else {
        setKonami('')
      }
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [konami])

  // Matrix Rain Effect
  useEffect(() => {
    if (!showMatrix || !canvasRef.current) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')!
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const chars = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン'
    const charArray = chars.split('')
    const fontSize = 14
    const columns = canvas.width / fontSize
    const drops: number[] = []

    for (let x = 0; x < columns; x++) {
      drops[x] = 1
    }

    const draw = () => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.05)'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      
      ctx.fillStyle = '#0F0'
      ctx.font = fontSize + 'px monospace'

      for (let i = 0; i < drops.length; i++) {
        const text = charArray[Math.floor(Math.random() * charArray.length)]
        ctx.fillText(text, i * fontSize, drops[i] * fontSize)

        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0
        }
        drops[i]++
      }
    }

    const interval = setInterval(draw, 33)
    return () => clearInterval(interval)
  }, [showMatrix])

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId)
    const element = document.getElementById(sectionId)
    element?.scrollIntoView({ behavior: 'smooth' })
    setIsMenuOpen(false)
  }

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
    document.body.classList.toggle('dark-mode')
  }

  const generateParticles = () => {
    const particles = []
    for (let i = 0; i < 5; i++) {
      particles.push(
        <div
          key={i}
          className="mouse-particle"
          style={{
            left: mousePosition.x + Math.random() * 20 - 10,
            top: mousePosition.y + Math.random() * 20 - 10,
            animationDelay: `${i * 0.1}s`
          }}
        />
      )
    }
    return particles
  }

  return (
    <div className={`portfolio ${darkMode ? 'dark-mode' : ''} ${hackerMode ? 'hacker-theme' : 'professional-theme'}`}>
      {/* Admin Login Modal */}
      {showLoginModal && (
        <div className="modal-overlay" onClick={() => setShowLoginModal(false)}>
          <div className="admin-login-modal" onClick={(e) => e.stopPropagation()}>
            <h3>🔐 Admin Access</h3>
            <form onSubmit={handleAdminLogin}>
              <div className="form-group">
                <input
                  type="text"
                  placeholder="Username"
                  value={loginCredentials.username}
                  onChange={(e) => setLoginCredentials({...loginCredentials, username: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <input
                  type="password"
                  placeholder="Password"
                  value={loginCredentials.password}
                  onChange={(e) => setLoginCredentials({...loginCredentials, password: e.target.value})}
                  required
                />
              </div>
              {loginError && <div className="login-error">{loginError}</div>}
              <div className="modal-buttons">
                <button type="submit" className="btn-primary">Login</button>
                <button type="button" onClick={() => setShowLoginModal(false)} className="btn-secondary">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Admin Control Panel */}
      {isAdmin && showAdminPanel && (
        <div className="admin-panel">
          <div className="admin-form">
            <div className="admin-header">
              <h4>🛠️ Admin Panel</h4>
              <button onClick={() => setShowAdminPanel(false)} className="minimize-btn">−</button>
            </div>
            <div className="admin-controls">
              <div className="theme-switch">
                <label>Theme Mode:</label>
                <button 
                  onClick={toggleTheme}
                  className={`theme-toggle-btn ${hackerMode ? 'hacker' : 'professional'}`}
                >
                  {hackerMode ? '💀 Hacker Mode' : '👔 Professional Mode'}
                </button>
              </div>
              <div className="admin-actions">
                <button onClick={handleAdminLogout} className="logout-btn">Logout</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Hidden Admin Access Button (when logged in but panel hidden) */}
      {isAdmin && !showAdminPanel && (
        <button 
          className="secret-admin-btn"
          onClick={() => setShowAdminPanel(true)}
          title="Admin Panel"
        >
          🔧
        </button>
      )}

      {/* Matrix Rain Easter Egg - only in hacker mode */}
      {showMatrix && hackerMode && (
        <canvas
          ref={canvasRef}
          className="matrix-canvas"
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            zIndex: 9999,
            pointerEvents: 'none'
          }}
        />
      )}

      {/* Mouse Particle Trail - only in hacker mode */}
      {hackerMode && (
        <div className="particle-container">
          {generateParticles()}
        </div>
      )}

      {/* Floating Action Buttons */}
      <div className="floating-controls">
        <button className="fab dark-mode-toggle" onClick={toggleDarkMode} title="Toggle Dark Mode">
          {darkMode ? '☀️' : '🌙'}
        </button>
        <button className="fab scroll-to-top" onClick={() => scrollToSection('home')} title="Back to Top">
          ⬆️
        </button>
        {hackerMode && (
          <button className="fab hacker-mode" onClick={() => setShowMatrix(true)} title="Hacker Mode (or try Konami Code!)">
            💀
          </button>
        )}
      </div>

      {/* Enhanced Navigation with Dynamic Theme */}
      <nav className={`navbar ${hackerMode ? 'cyber-nav' : 'professional-nav'}`}>
        <div className="nav-container">
          <div className={`nav-logo ${hackerMode ? 'glitch-text' : 'professional-logo'}`} data-text={hackerMode ? "RASIK.EXE" : "Rasik Tiwari"}>
            <h2>{hackerMode ? "RASIK.EXE" : "Rasik Tiwari"}</h2>
          </div>
          <div className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
            <a onClick={() => scrollToSection('home')} className={`nav-link ${activeSection === 'home' ? 'active' : ''}`}>
              {hackerMode && <span className="nav-icon">🏠</span>} Home
            </a>
            <a onClick={() => scrollToSection('about')} className={`nav-link ${activeSection === 'about' ? 'active' : ''}`}>
              {hackerMode && <span className="nav-icon">👨‍💻</span>} About
            </a>
            <a onClick={() => scrollToSection('skills')} className={`nav-link ${activeSection === 'skills' ? 'active' : ''}`}>
              {hackerMode && <span className="nav-icon">⚡</span>} Skills
            </a>
            <a onClick={() => scrollToSection('projects')} className={`nav-link ${activeSection === 'projects' ? 'active' : ''}`}>
              {hackerMode && <span className="nav-icon">🚀</span>} Projects
            </a>
            <a onClick={() => scrollToSection('experience')} className={`nav-link ${activeSection === 'experience' ? 'active' : ''}`}>
              {hackerMode && <span className="nav-icon">💼</span>} Experience
            </a>
            <a onClick={() => scrollToSection('contact')} className={`nav-link ${activeSection === 'contact' ? 'active' : ''}`}>
              {hackerMode && <span className="nav-icon">📡</span>} Contact
            </a>
          </div>
          <div className={`nav-toggle ${hackerMode ? 'cyber-toggle' : 'professional-toggle'}`} onClick={() => setIsMenuOpen(!isMenuOpen)}>
            <span className="bar"></span>
            <span className="bar"></span>
            <span className="bar"></span>
          </div>
        </div>
      </nav>

      {/* Dynamic Hero Section */}
      <section id="home" className={`hero ${hackerMode ? 'cyber-hero' : 'professional-hero'}`}>
        {hackerMode && <div className="cyber-grid"></div>}
        
        <div className="hero-content">
          {hackerMode ? (
            // Hacker Mode Terminal
            <div className="terminal-window">
              <div className="terminal-header">
                <div className="terminal-buttons">
                  <span className="btn red"></span>
                  <span className="btn yellow"></span>
                  <span className="btn green"></span>
                </div>
                <span className="terminal-title">rasik@cybersec:~$</span>
              </div>
              <div className="terminal-body">
                <div className="terminal-line">
                  <span className="prompt">rasik@cybersec:~$</span> whoami
                </div>
                <div className="terminal-output">
                  <h1 className="hero-title glitch-text" data-text="Rasik Tiwari">
                    Hi, I'm <span className="highlight neon-text">Rasik Tiwari</span> 
                    <span className="cursor-blink">_</span>
                  </h1>
                </div>
                <div className="terminal-line">
                  <span className="prompt">rasik@cybersec:~$</span> cat role.txt
                </div>
                <div className="terminal-output">
                  <p className="hero-subtitle typewriter">
                    {typedText}<span className="typing-cursor">|</span>
                  </p>
                </div>
                <div className="terminal-line">
                  <span className="prompt">rasik@cybersec:~$</span> ls -la certifications/
                </div>
                <div className="terminal-output">
                  <p className="hero-description">
                    📚 Currently studying: <span className="highlight">Google IT Support</span>, <span className="highlight">AZ-900</span>, <span className="highlight">Security+</span><br/>
                    🎯 Training at: <span className="highlight">TechSkills Job Ready Program</span><br/>
                    🛡️ Specializing in: <span className="highlight">Cybersecurity & IT Infrastructure</span>
                  </p>
                </div>
              </div>
            </div>
          ) : (
            // Professional Mode - Exact Original Layout
            <div className="professional-content">
              <h1 className="hero-title">
                Hi, I'm <span className="highlight">Rasik Tiwari</span> 👋
              </h1>
              <p className="hero-subtitle">
                {typedText}<span className="typing-cursor">|</span>
              </p>
              <p className="hero-description">
                Currently studying for Google IT Support, AZ-900, and Security+ certifications while gaining hands-on experience through TechSkills Job Ready Program.
              </p>
            </div>
          )}
          
          <div className={`hero-buttons ${hackerMode ? 'cyber-buttons' : ''}`}>
            <a href="/personal_details/Rasik Tiwari Resume (1).docx" download="Rasik_Tiwari_Resume.docx" className={`btn-primary ${hackerMode ? 'cyber-btn' : ''}`}>
              {hackerMode && <span className="btn-icon">📄</span>} Download Resume
              {hackerMode && <div className="btn-glow"></div>}
            </a>
            <button onClick={() => scrollToSection('projects')} className={`btn-secondary ${hackerMode ? 'cyber-btn' : ''}`}>
              {hackerMode && <span className="btn-icon">🔮</span>} {hackerMode ? 'Explore Projects' : 'Projects (Coming Soon)'}
              {hackerMode && <div className="btn-glow"></div>}
            </button>
            {hackerMode && (
              <button className="btn-tertiary cyber-btn" onClick={() => window.open('mailto:rasiktiwari80@gmail.com', '_blank')}>
                <span className="btn-icon">⚡</span> Quick Contact
                <div className="btn-glow"></div>
              </button>
            )}
          </div>
        </div>
        
        <div className={`hero-image ${hackerMode ? 'cyber-profile' : ''}`}>
          {hackerMode ? (
            <div className="holographic-frame">
              <div className="profile-photo">
                <img src="/personal_details/me pro.jpeg" alt="Rasik Tiwari" className="profile-img hologram" />
                <div className="scan-line"></div>
                <div className="profile-stats">
                  <div className="stat-item">
                    <span className="stat-value">99%</span>
                    <span className="stat-label">Uptime</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-value">3</span>
                    <span className="stat-label">Certs Studying</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-value">2025</span>
                    <span className="stat-label">Graduation</span>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            // Professional Mode - Original Simple Profile
            <div className="profile-photo">
              <img src="/personal_details/me pro.jpeg" alt="Rasik Tiwari" className="profile-img" />
            </div>
          )}
        </div>
        
        {/* Floating particles - only in hacker mode */}
        {hackerMode && (
          <div className="floating-particles">
            {[...Array(20)].map((_, i) => (
              <div key={i} className="particle" style={{ animationDelay: `${i * 0.5}s` }}></div>
            ))}
          </div>
        )}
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
                <div className="project-placeholder cybersecurity">
                  <div className="project-icon">🛡️</div>
                  <div className="project-name">CyberShield GymSec</div>
                  <div className="tech-stack">React • Node.js • Security</div>
                </div>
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
                <div className="project-placeholder animals">
                  <div className="project-icon">🐕</div>
                  <div className="project-name">DogSave</div>
                  <div className="tech-stack">Web Dev • Database • Management</div>
                </div>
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
                <div className="project-placeholder education">
                  <div className="project-icon">🎓</div>
                  <div className="project-name">SmartEdu SMS</div>
                  <div className="tech-stack">Education • SMS • Management</div>
                </div>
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
                <div className="project-placeholder education">
                  <div className="project-icon">🏢</div>
                  <div className="project-name">StarTech College</div>
                  <div className="tech-stack">Infrastructure • Planning • Analysis</div>
                </div>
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
              <h4>
                <a href="https://www.kent.edu.au" target="_blank" rel="noopener noreferrer" className="education-link">
                  Kent Institute Australia (2024-2025)
                </a>
              </h4>
              <h4>
                <a href="https://www.sistc.nsw.edu.au" target="_blank" rel="noopener noreferrer" className="education-link">
                  SISTC Sydney (2023-2024)
                </a>
              </h4>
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
              <div className="contact-card">
                <div className="contact-header">
                  <h3 className="contact-title">Let's Talk</h3>
                  <p className="contact-subtitle">Feel free to drop a message — I usually reply within 24 hours.</p>
                </div>
                
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Name</label>
                    <div className="input-wrapper">
                      <input 
                        type="text" 
                        name="name" 
                        className="form-input"
                        placeholder="Your full name" 
                        required 
                      />
                      <span className="input-icon">👤</span>
                    </div>
                  </div>
                  
                  <div className="form-group">
                    <label className="form-label">Email</label>
                    <div className="input-wrapper">
                      <input 
                        type="email" 
                        name="email" 
                        className="form-input"
                        placeholder="your.email@example.com" 
                        required 
                      />
                      <span className="input-icon">📧</span>
                    </div>
                  </div>
                </div>
                
                <div className="form-group">
                  <label className="form-label">Message</label>
                  <div className="textarea-wrapper">
                    <textarea 
                      name="message" 
                      className="form-textarea"
                      placeholder="Tell me about your project, opportunity, or just say hello..." 
                      rows={5} 
                      required
                    ></textarea>
                    <span className="input-icon">💬</span>
                  </div>
                </div>
                
                <button type="submit" className="btn btn-primary form-submit">
                  Send Message
                </button>
              </div>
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
