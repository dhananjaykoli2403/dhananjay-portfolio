import { useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight, Code2, Database, GitBranch, Globe2, Layers3, Terminal, Workflow } from 'lucide-react';
import { ACHIEVEMENT, LEARNING_TOPICS, PROFILE, PROJECTS, SKILL_GROUPS } from '../data/portfolio';

const LEARNING_ORDER = ['C++', 'Data Structures & Algorithms', 'System Design', 'Full Stack Development', 'SQL', 'Git & GitHub'];
const LEARNING = LEARNING_ORDER.map((name) => LEARNING_TOPICS.find((topic) => topic.title === name)).filter(Boolean);

const TECH_SKILLS = [
  ...SKILL_GROUPS[0].skills.map(({ name }) => name),
  'React.js', 'Node.js', 'Express.js', 'PostgreSQL', 'Supabase', 'Git & GitHub', 'VS Code',
];

const SKILL_ICONS = [Code2, Terminal, Globe2, Code2, Code2, Layers3, Terminal, Workflow, Database, Database, GitBranch, Code2];

const STAGES = [
  { id: 'about', label: 'About Me', title: '01 / About Me', accent: '#00e5ff', direction: 'left' },
  { id: 'skills', label: 'Technical Skills', title: '02 / Technical Skills', accent: '#58a6ff', direction: 'orbit' },
  { id: 'learning', label: 'Currently Learning', title: '03 / Currently Learning', accent: '#a78bfa', direction: 'right' },
  { id: 'experience', label: 'Experience', title: '04 / Experience', accent: '#e879f9', direction: 'left' },
  { id: 'projects', label: 'Projects', title: '05 / Projects', accent: '#fb923c', direction: 'right' },
  { id: 'achievements', label: 'Achievements', title: '06 / Achievements', accent: '#34d399', direction: 'top' },
  { id: 'education', label: 'Education', title: '07 / Education', accent: '#38bdf8', direction: 'left' },
  { id: 'contact', label: 'Contact', title: '08 / Contact', accent: '#d946ef', direction: 'right' },
];

const ENTRY_VECTORS = {
  left: { x: -88, y: 18, rotateY: -16 },
  right: { x: 88, y: 18, rotateY: 16 },
  top: { x: 0, y: -72, rotateY: -8 },
  orbit: { x: 0, y: 48, rotateY: 0 },
};

function StageContent({ stageId }) {
  if (stageId === 'about') {
    return (
      <div className="orbital-about-content">
        <h3 className="orbital-person-name">{PROFILE.shortName}</h3>
        <p className="orbital-card-copy">SY B.Tech · Computer Science and Business Systems</p>
        <div className="orbital-role-list"><span>Aspiring Full Stack Developer</span><span>Learning System Design</span></div>
      </div>
    );
  }

  if (stageId === 'skills') {
    return (
      <div className="orbital-skill-orbit" aria-label="Programming languages, technologies and tools">
        <h2 className="sr-only">Technical Skills</h2>
        {TECH_SKILLS.map((skill, index) => {
          const Icon = SKILL_ICONS[index % SKILL_ICONS.length];
          const angle = (-90 + (360 / TECH_SKILLS.length) * index) * (Math.PI / 180);
          const orbitPosition = { left: `${50 + Math.cos(angle) * 43}%`, top: `${50 + Math.sin(angle) * 43}%` };
          return (
            <motion.div key={skill} className="orbital-skill-token" style={orbitPosition}>
              <Icon className="orbital-skill-icon" aria-hidden="true" />
              <span>{skill}</span>
            </motion.div>
          );
        })}
      </div>
    );
  }

  if (stageId === 'learning') {
    return <ul className="orbital-learning-list">{LEARNING.map((topic) => <li key={topic.title}>{topic.title}</li>)}</ul>;
  }

  if (stageId === 'experience') {
    return (
      <div className="orbital-item-list">
        <div className="orbital-item"><span className="orbital-item-role">Technical Head</span><strong>ByteARQ</strong></div>
        <div className="orbital-item"><span className="orbital-item-role">Associate NEC</span><strong>E-Cell KITCOEK</strong></div>
      </div>
    );
  }

  if (stageId === 'projects') {
    return (
      <div className="orbital-project-list">
        {PROJECTS.map((project) => (
          <a key={project.name} href={project.github} target="_blank" rel="noreferrer" className="orbital-project-link">
            <span>{project.name}</span><ArrowUpRight aria-hidden="true" />
          </a>
        ))}
      </div>
    );
  }

  if (stageId === 'achievements') {
    return <div className="orbital-achievement"><span className="orbital-achievement-result">{ACHIEVEMENT.result}</span><h3>{ACHIEVEMENT.title}</h3></div>;
  }

  if (stageId === 'education') {
    return <div className="orbital-education"><span>{PROFILE.education.year}</span><h3>{PROFILE.education.program}</h3></div>;
  }

  return (
    <div className="orbital-contact-list">
      <a href={PROFILE.contact.github} target="_blank" rel="noreferrer" className="orbital-contact-link">
        <span>GitHub</span><span>{PROFILE.contact.github.replace('https://', '')}</span><ArrowUpRight aria-hidden="true" />
      </a>
      <a href={PROFILE.contact.linkedin} target="_blank" rel="noreferrer" className="orbital-contact-link">
        <span>LinkedIn</span><span>Connect on LinkedIn</span><ArrowUpRight aria-hidden="true" />
      </a>
    </div>
  );
}

export function OrbitalExperience() {
  const sequenceRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: sequenceRef, offset: ['start start', 'end end'] });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 92, damping: 27, mass: 0.42 });
  const progress = reduceMotion ? scrollYProgress : smoothProgress;
  const [activeIndex, setActiveIndex] = useState(() => Math.min(STAGES.length - 1, Math.max(0, Math.round(progress.get() * (STAGES.length - 1)))));
  const [scrollDirection, setScrollDirection] = useState(1);
  const previousIndex = useRef(activeIndex);

  useMotionValueEvent(progress, 'change', (value) => {
    const nextIndex = Math.min(STAGES.length - 1, Math.max(0, Math.round(value * (STAGES.length - 1))));
    if (nextIndex !== previousIndex.current) {
      setScrollDirection(nextIndex > previousIndex.current ? 1 : -1);
      previousIndex.current = nextIndex;
      setActiveIndex(nextIndex);
    }
  });

  const activeStage = STAGES[activeIndex];
  const entry = ENTRY_VECTORS[activeStage.direction];
  const enterFrom = { ...entry, x: entry.x * scrollDirection, y: entry.y * scrollDirection };

  return (
    <section ref={sequenceRef} className="orbital-sequence" aria-label="Portfolio information orbiting the central 3D animation" style={{ '--orbital-stage-count': STAGES.length }}>
      {STAGES.map((stage, index) => (
        <span key={stage.id} id={stage.id} className="orbital-anchor" style={{ top: `${(index / STAGES.length) * 100}%`, height: `${100 / STAGES.length}%` }} aria-label={stage.label} />
      ))}

      <div className="orbital-pin" style={{ '--stage-accent': activeStage.accent }}>
        <div className="orbital-vignette" aria-hidden="true" />
        <div className="orbital-heading" aria-hidden="true">
          <span className="orbital-heading-index">{String(activeIndex + 1).padStart(2, '0')} <i /> 08</span>
          <span className="orbital-heading-title">{activeStage.label}</span>
          <span className="orbital-heading-hint">Scroll to rotate through my story</span>
        </div>

        <AnimatePresence initial={false} mode="wait">
          {activeStage.id === 'skills' ? (
            <motion.div
              key="skills-orbit"
              className="orbital-skills-transition"
              initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 48, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -32, scale: 0.97 }}
              transition={{ duration: reduceMotion ? 0 : 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <StageContent stageId="skills" />
            </motion.div>
          ) : (
            <motion.article
              key={activeStage.id}
              className={`orbital-stage-card orbital-stage-card--${activeStage.direction} orbital-stage-card--${activeStage.id}`}
              aria-live="polite"
              aria-atomic="true"
              initial={reduceMotion ? { opacity: 1 } : { opacity: 0, x: enterFrom.x, y: enterFrom.y, scale: 0.88, rotateY: enterFrom.rotateY, rotateX: activeStage.direction === 'top' ? -9 : 4 }}
              animate={{ opacity: 1, x: 0, y: 0, scale: 1, rotateY: 0, rotateX: 0 }}
              exit={reduceMotion ? { opacity: 1 } : { opacity: 0, x: -enterFrom.x * 0.32, y: -enterFrom.y * 0.32, scale: 0.94, rotateY: -enterFrom.rotateY * 0.35 }}
              transition={{ duration: reduceMotion ? 0 : 0.56, ease: [0.22, 1, 0.36, 1] }}
              style={{ '--stage-accent': activeStage.accent }}
            >
              <h2 className="sr-only">{activeStage.label}</h2>
              <StageContent stageId={activeStage.id} />
            </motion.article>
          )}
        </AnimatePresence>

        <nav className="orbital-stage-nav" aria-label="Portfolio stages">
          {STAGES.map((stage, index) => (
            <a key={stage.id} href={`#${stage.id}`} aria-label={`Jump to ${stage.label}`} aria-current={activeIndex === index ? 'step' : undefined} className="orbital-stage-dot" style={{ '--stage-accent': stage.accent }}>
              <span />
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}
