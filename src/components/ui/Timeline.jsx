import { motion } from 'framer-motion';
import { FaGraduationCap, FaTrophy, FaCode, FaRocket } from 'react-icons/fa6';
import './Timeline.css';

const timelineData = [
  {
    year: '2026',
    title: 'Production SaaS & Open Source',
    category: 'engineering',
    icon: <FaRocket />,
    desc: 'Shipped TicketForge (PostgreSQL FOR UPDATE locks, BullMQ, Razorpay webhooks, offline QR gate) and BYND. Merged OSS fixes in BerriAI/litellm (#42887), accordproject/apap (#357), and gods-eye-view (#722).',
  },
  {
    year: '2026',
    title: "2nd Place — CodingGita HackSprint '26",
    category: 'hackathon',
    icon: <FaTrophy />,
    desc: 'Built Digital Twin Autopilot in 30 hours using React, FastAPI, Groq LPU, and RAG across Telegram and WhatsApp with an instant Kill Switch dashboard.',
  },
  {
    year: '2025',
    title: "Full-Stack & HackIndia '25 Runner-Up",
    category: 'hackathon',
    icon: <FaCode />,
    desc: "Built end-to-end apps with TypeScript, React, Node.js, and MongoDB. Won 2nd Place (Best Innovation) at HackIndia '25 Ahmedabad with MediTrack.",
  },
  {
    year: '2025',
    title: 'B.E. in CSE — Swaminarayan University',
    category: 'education',
    icon: <FaGraduationCap />,
    desc: 'Started B.E. in Computer Science & Engineering (CGPA: 8.93/10 across Sem 1 & 2) alongside C++ Data Structures & Algorithms on LeetCode.',
  },
];

export default function Timeline() {
  return (
    <div className="timeline-container">
      <div className="timeline-line">
        <motion.div 
          className="timeline-line-progress"
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: false }}
          transition={{ duration: 1.5, ease: 'easeInOut' }}
        />
      </div>

      <div className="timeline-items">
        {timelineData.map((item, i) => (
          <motion.div 
            key={i} 
            className={`timeline-item ${i % 2 === 0 ? 'left' : 'right'}`}
            initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, margin: '-100px' }}
            transition={{ duration: 0.6, delay: i * 0.2 }}
          >
            <div className="timeline-dot">
              <div className="timeline-dot-inner">{item.icon}</div>
            </div>
            
            <div className="timeline-content card glass">
              <span className="timeline-year mono">{item.year}</span>
              <h3 className="timeline-title">{item.title}</h3>
              <p className="timeline-desc">{item.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
