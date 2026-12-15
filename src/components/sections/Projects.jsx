import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaArrowUpRightFromSquare, FaGithub, FaYoutube, FaXmark, FaLayerGroup, FaGear, FaCode } from 'react-icons/fa6';
import SectionHeader from '../layout/SectionHeader';
import { StatusBadge } from '../ui/Badge';
import { projects, projectCategories, statusConfig } from '../../data/projects';
import './Projects.css';

// Animated thumbnail carousel for projects with multiple screenshots
function AnimatedThumbnail({ thumbnails, title }) {
  const [idx, setIdx] = useState(0);
  const [fading, setFading] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    if (!thumbnails || thumbnails.length <= 1) return;
    timerRef.current = setInterval(() => {
      setFading(true);
      setTimeout(() => {
        setIdx((prev) => (prev + 1) % thumbnails.length);
        setFading(false);
      }, 350);
    }, 2500);
    return () => clearInterval(timerRef.current);
  }, [thumbnails]);

  return (
    <div className="project-thumb-animated">
      <img
        key={idx}
        src={thumbnails[idx]}
        alt={`${title} screenshot ${idx + 1}`}
        className={`project-thumbnail-img primary animated-thumb ${fading ? 'fade-out' : 'fade-in'}`}
        loading="lazy"
      />
      {thumbnails.length > 1 && (
        <div className="animated-thumb-dots">
          {thumbnails.map((_, i) => (
            <span key={i} className={`animated-thumb-dot ${i === idx ? 'active' : ''}`} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);

  const handleLinkClick = (e, status, url) => {
    e.stopPropagation(); // Don't trigger modal click
    if (status === 'in-progress') {
      e.preventDefault();
      alert('Currently In Progress');
    } else if (status === 'planned') {
      e.preventDefault();
      alert('Available Soon');
    } else if (!url) {
      e.preventDefault();
      alert('Link not available for this project');
    }
  };

  const filtered = activeFilter === 'all'
    ? projects
    : projects.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <SectionHeader
          number="02"
          title="Projects"
          subtitle="Selected full-stack systems, hackathon builds, and UI studies."
        />

        {/* Filter Tabs */}
        <div className="projects-filters">
          {projectCategories.map((cat) => (
            <motion.button
              key={cat.id}
              className={`projects-filter-btn ${activeFilter === cat.id ? 'active' : ''}`}
              onClick={() => setActiveFilter(cat.id)}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
            >
              {cat.label}
              {activeFilter === cat.id && (
                <motion.div
                  className="filter-indicator"
                  layoutId="filter-indicator"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </motion.button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="projects-grid">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: -20 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
              >
                <div className="project-card-tilt">
                  <div 
                    className="project-card" 
                    onClick={() => setSelectedProject(project)}
                    style={{ cursor: 'zoom-in' }}
                  >
                    {/* Thumbnail */}
                    <div className="project-thumbnail">
                      {project.thumbnails && project.thumbnails.length > 0 ? (
                        <AnimatedThumbnail thumbnails={project.thumbnails} title={project.title} />
                      ) : project.thumbnail ? (
                        <>
                          <img 
                            src={project.thumbnail} 
                            alt={`${project.title} default`}
                            className="project-thumbnail-img primary"
                            loading="lazy"
                          />
                          {project.thumbnailHover && (
                            <img 
                              src={project.thumbnailHover} 
                              alt={`${project.title} hover`}
                              className="project-thumbnail-img hover"
                              loading="lazy"
                            />
                          )}
                        </>
                      ) : (
                        <div className="project-thumbnail-placeholder">
                          <span className="project-thumbnail-icon">
                            {project.category === 'ui-clone' ? '🎨' :
                             project.category === 'frontend' ? '⚛️' :
                             project.category === 'backend' ? '⚙️' : '🚀'}
                          </span>
                          <span className="project-thumbnail-text mono">{project.title}</span>
                        </div>
                      )}
                      <StatusBadge status={project.status} config={statusConfig[project.status]} />
                      <span className="project-category-badge">{
                        project.category === 'ui-clone' ? 'UI Clone' :
                        project.category === 'frontend' ? 'Frontend' :
                        project.category === 'backend' ? 'Backend' : 'Full Stack'
                      }</span>
                    </div>

                    {/* Content */}
                    <div className="project-content">
                      <h3 className="project-title">{project.title}</h3>
                      <p className="project-desc">{project.description}</p>

                      {/* Tech Tags */}
                      <div className="project-tags">
                        {project.techStack.slice(0, 3).map((tech) => (
                          <span key={tech} className="project-tag mono">{tech}</span>
                        ))}
                        {project.techStack.length > 3 && <span className="project-tag mono">+{project.techStack.length - 3}</span>}
                      </div>

                      {/* Quick Links */}
                      <div className="project-links">
                        {project.links.live && (
                          <a 
                            href={project.links.live} 
                            onClick={(e) => handleLinkClick(e, project.status, project.links.live)}
                            target={project.status === 'live' ? "_blank" : undefined} 
                            rel="noopener noreferrer" 
                            className="project-link project-link-primary"
                            title="Live Demo"
                          >
                            <FaArrowUpRightFromSquare />
                          </a>
                        )}
                        {project.links.github && (
                          <a 
                            href={project.links.github} 
                            onClick={(e) => handleLinkClick(e, project.status, project.links.github)}
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="project-link"
                            title="Source Code"
                          >
                            <FaGithub />
                          </a>
                        )}
                        {project.links.youtube && (
                          <a 
                            href={project.links.youtube} 
                            onClick={(e) => handleLinkClick(e, project.status, project.links.youtube)}
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="project-link project-link-youtube"
                            title="Video Demo"
                          >
                            <FaYoutube />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="project-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              className="project-modal-content"
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 50, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                className="project-modal-close"
                onClick={() => setSelectedProject(null)}
              >
                <FaXmark />
              </button>

              <div className="project-modal-inner">
                {/* Visual Header */}
                <div className="project-modal-header">
                  <div className="project-modal-hero">
                    <span className="project-modal-icon">
                      {selectedProject.category === 'ui-clone' ? '🎨' :
                       selectedProject.category === 'frontend' ? '⚛️' :
                       selectedProject.category === 'backend' ? '⚙️' : '🚀'}
                    </span>
                    <div className="project-modal-title-group">
                      <h2 className="project-modal-title">{selectedProject.title}</h2>
                      <div className="project-modal-meta">
                        <StatusBadge status={selectedProject.status} config={statusConfig[selectedProject.status]} />
                        <span className="project-modal-category mono">
                          {selectedProject.category.toUpperCase()}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Body Grid */}
                <div className="project-modal-body">
                  <div className="project-modal-main">
                    <section className="project-modal-section">
                      <h4 className="mono section-label">OVERVIEW</h4>
                      <p className="project-modal-description">{selectedProject.description}</p>
                    </section>

                    {selectedProject.architecture && selectedProject.architecture.length > 0 && (
                      <section className="project-modal-section">
                        <h4 className="mono section-label">SYSTEM ARCHITECTURE</h4>
                        <div
                          style={{
                            display: 'flex',
                            flexWrap: 'wrap',
                            alignItems: 'center',
                            gap: '0.45rem',
                            marginTop: '0.25rem',
                          }}
                        >
                          {selectedProject.architecture.map((step, idx) => (
                            <span
                              key={idx}
                              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}
                            >
                              <span className="tech-chip mono">{step}</span>
                              {idx < selectedProject.architecture.length - 1 && (
                                <span className="mono" style={{ color: 'var(--accent)', fontWeight: 700 }}>
                                  →
                                </span>
                              )}
                            </span>
                          ))}
                        </div>
                      </section>
                    )}

                    <section className="project-modal-section">
                      <h4 className="mono section-label">CHALLENGES &amp; SOLUTIONS</h4>
                      <ul className="project-modal-list">
                        {(selectedProject.challenges && selectedProject.challenges.length > 0
                          ? selectedProject.challenges
                          : [
                              'Recreated pixel-accurate layout, spacing, and typography across desktop and mobile breakpoints.',
                              'Structured clean, reusable CSS/UI components with smooth hover and transition states.',
                              'Verified cross-browser rendering and responsive fluid layout.',
                            ]
                        ).map((item, idx) => (
                          <li key={idx}>{item}</li>
                        ))}
                      </ul>
                    </section>

                    {selectedProject.decisions && selectedProject.decisions.length > 0 && (
                      <section className="project-modal-section">
                        <h4 className="mono section-label">ENGINEERING DECISIONS &amp; TRADE-OFFS</h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                          {selectedProject.decisions.map((d, idx) => (
                            <div
                              key={idx}
                              style={{
                                padding: '0.75rem 0.9rem',
                                borderRadius: '10px',
                                background: 'var(--bg-tertiary)',
                                border: '1px solid var(--card-border)',
                              }}
                            >
                              <div
                                style={{
                                  fontSize: '0.85rem',
                                  fontWeight: 600,
                                  color: 'var(--text-primary)',
                                  marginBottom: '0.2rem',
                                }}
                              >
                                {d.title}
                              </div>
                              <div
                                style={{
                                  fontSize: '0.8rem',
                                  color: 'var(--text-secondary)',
                                  lineHeight: 1.55,
                                }}
                              >
                                {d.detail}
                              </div>
                            </div>
                          ))}
                        </div>
                      </section>
                    )}
                  </div>

                  <aside className="project-modal-sidebar">
                    <div className="project-modal-panel">
                      <h4 className="mono section-label"><FaCode /> STACK</h4>
                      <div className="project-modal-tech">
                        {selectedProject.techStack.map(tech => (
                          <span key={tech} className="tech-chip mono">{tech}</span>
                        ))}
                      </div>
                    </div>

                    <div className="project-modal-panel">
                      <h4 className="mono section-label"><FaLayerGroup /> ACTIONS</h4>
                      <div className="project-modal-actions">
                        {selectedProject.links.live && (
                          <a 
                            href={selectedProject.links.live} 
                            onClick={(e) => handleLinkClick(e, selectedProject.status, selectedProject.links.live)}
                            target={selectedProject.status === 'live' ? "_blank" : undefined}
                            rel="noopener noreferrer"
                            className="project-modal-btn primary"
                          >
                            <FaArrowUpRightFromSquare /> View Live Site
                          </a>
                        )}
                        {selectedProject.links.github && (
                          <a 
                            href={selectedProject.links.github} 
                            onClick={(e) => handleLinkClick(e, selectedProject.status, selectedProject.links.github)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="project-modal-btn outline"
                          >
                            <FaGithub /> Source Code
                          </a>
                        )}
                        {selectedProject.links.youtube && (
                          <a 
                            href={selectedProject.links.youtube} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="project-modal-btn youtube"
                          >
                            <FaYoutube /> Video Demo
                          </a>
                        )}
                      </div>
                    </div>
                  </aside>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
