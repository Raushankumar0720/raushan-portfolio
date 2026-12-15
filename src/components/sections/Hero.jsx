import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaArrowUpRightFromSquare } from 'react-icons/fa6';
import AnimatedText from '../ui/AnimatedText';
import Button from '../ui/Button';
import ResumeModal from '../ui/ResumeModal';
import { socialLinks } from '../../data/socialLinks';
import Magnetic from '../ui/Magnetic';
import { PERSONAL } from '../../utils/constants';
import './Hero.css';

const heroProof = [
  { value: '2', label: 'Live SaaS Apps' },
  { value: '3', label: 'Merged OSS PRs' },
  { value: '2×', label: 'Hackathon Podium' },
];

export default function Hero() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  return (
    <section id="home" className="hero section">
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
        resumeUrl={PERSONAL.resumeUrl}
      />

      <div className="container hero-content">
        <motion.div
          className="hero-left"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <div className="hero-status">
            <span className="hero-status-dot" />
            <span className="mono">Open to Remote &amp; Onsite Roles · Ahmedabad, IN</span>
          </div>

          <h1 className="hero-name">
            <AnimatedText text="Raushan Kumar." delay={0.15} />
            <span className="sr-only"> — Full Stack Engineer</span>
          </h1>

          <p className="hero-role">
            Full Stack Engineer <span className="hero-role-sep">·</span>{' '}
            <span>TypeScript, React, Node.js &amp; PostgreSQL</span>
          </p>

          <p className="hero-bio">
            I build <strong>concurrency-safe backends</strong> and{' '}
            <strong>fast React interfaces</strong> — from PostgreSQL row-locked
            ticketing systems (<strong>TicketForge</strong>) to real-time sync
            engines (<strong>BYND</strong>).
          </p>

          <div className="hero-cta">
            <Button
              variant="primary"
              size="lg"
              href="#projects"
              icon={<FaArrowUpRightFromSquare />}
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
            >
              View Projects
            </Button>
            <Button
              variant="outline"
              size="lg"
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
            >
              Hire Me
            </Button>
            <Button
              variant="ghost"
              size="md"
              onClick={() => setIsResumeOpen(true)}
            >
              View Resume
            </Button>
          </div>

          <div className="hero-socials">
            {socialLinks.map((link) => (
              <Magnetic key={link.name} strength={0.25}>
                <motion.a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`hero-social-btn ${link.label.toLowerCase()}`}
                  title={link.name}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <link.icon />
                </motion.a>
              </Magnetic>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="hero-right"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.15 }}
        >
          <div className="hero-profile-card">
            <div className="hero-portrait-frame">
              <img
                src="/profile.jpg"
                alt="Raushan Kumar"
                className="hero-portrait-img"
              />
            </div>
            <div className="hero-proof-grid">
              {heroProof.map((item) => (
                <div key={item.label} className="hero-proof-item">
                  <span className="hero-proof-val mono">{item.value}</span>
                  <span className="hero-proof-label">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
