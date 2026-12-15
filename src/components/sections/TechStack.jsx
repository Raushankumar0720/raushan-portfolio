import { motion } from 'framer-motion';
import SectionHeader from '../layout/SectionHeader';
import Card from '../ui/Card';
import { techCategories } from '../../data/techStack';
import './TechStack.css';

function SkillChip({ name, icon: Icon, color }) {
  return (
    <motion.div
      className="skill-chip"
      whileHover={{ y: -2 }}
      transition={{ duration: 0.15 }}
    >
      <Icon className="skill-icon" style={{ color }} />
      <span>{name}</span>
    </motion.div>
  );
}

export default function TechStack() {
  return (
    <section id="techstack" className="section">
      <div className="container">
        <SectionHeader
          number="03"
          title="Tech Stack"
          subtitle="Core languages, frameworks, and infrastructure I ship with."
        />

        <div className="techstack-grid">
          {techCategories.map((cat, catIndex) => (
            <Card key={cat.title} delay={catIndex * 0.1} className="techstack-card">
              <div className="techstack-card-header">
                <span className="techstack-emoji">{cat.icon}</span>
                <div>
                  <h3>{cat.title}</h3>
                  <p className="techstack-card-desc">{cat.description}</p>
                </div>
              </div>

              <div className="techstack-skills">
                {cat.skills.map((skill) => (
                  <SkillChip key={skill.name} {...skill} />
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
