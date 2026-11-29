import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Atom,
  BriefcaseBusiness,
  BadgeCheck,
  Blocks,
  BookOpen,
  Boxes,
  Braces,
  Code2,
  CodeXml,
  Coffee,
  Cpu,
  ExternalLink,
  GitBranch,
  GitFork,
  GraduationCap,
  Layers3,
  Lightbulb,
  Mail,
  Network,
  PanelsTopLeft,
  Phone,
  Trophy,
  Workflow,
} from 'lucide-react';
import { SectionWrapper } from '../components/ui/SectionWrapper';
import { GlassCard } from '../components/ui/GlassCard';
import {
  ACHIEVEMENT,
  EXPERIENCES,
  LEARNING_TOPICS,
  PROFILE,
  SKILL_GROUPS,
} from '../data/portfolio';

const ICONS = {
  Atom,
  Blocks,
  Boxes,
  Braces,
  Code2,
  CodeXml,
  Coffee,
  Cpu,
  GitBranch,
  Lightbulb,
  Layers3,
  Network,
  PanelsTopLeft,
  Workflow,
};

function SectionHeading({ eyebrow, title, description }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.45 }}
      className="mb-10 max-w-3xl"
    >
      <p className="font-mono text-xs tracking-[0.18em] text-[#60A5FA] uppercase">
        {eyebrow}
      </p>
      <h2 className="font-display mt-3 text-3xl leading-tight font-bold tracking-tight text-white sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-sm leading-relaxed text-[#C4C4D0] sm:text-base">
          {description}
        </p>
      )}
    </motion.div>
  );
}

export function AboutSection() {
  return (
    <SectionWrapper id="about">
      <SectionHeading
        eyebrow="01 / About"
        title="A curious engineer in progress."
        description="I enjoy exploring how technology works and how software can turn ideas into practical, useful experiences. I'm building my skills step by step through learning, problem-solving, and student initiatives."
      />

      <GlassCard hover={false} className="relative overflow-hidden p-6 sm:p-8">
        <div className="absolute top-0 left-0 h-full w-1 bg-gradient-to-b from-[#3B82F6] to-[#800020]" />
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-7">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#60A5FA]/25 bg-[#3B82F6]/10 text-[#C4C4D0]">
            <GraduationCap className="h-7 w-7" aria-hidden="true" />
          </div>
          <div className="flex-1">
            <p className="font-mono text-xs tracking-[0.16em] text-[#60A5FA] uppercase">
              Education
            </p>
            <h3 className="font-display mt-2 text-xl font-semibold text-white sm:text-2xl">
              {PROFILE.education.year}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#C4C4D0] sm:text-base">
              {PROFILE.education.program}
            </p>
          </div>
          <span className="w-fit rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-xs text-[#C4C4D0]">
            B.Tech
          </span>
        </div>
      </GlassCard>
    </SectionWrapper>
  );
}

export function SkillsSection() {
  return (
    <SectionWrapper id="skills" className="pt-10 md:pt-12">
      <SectionHeading
        eyebrow="02 / Technical Skills"
        title="Tools I'm learning and using."
        description="A growing foundation in programming and computer science. Skill labels reflect my current learning stage, without inflated proficiency scores."
      />

      <div className="grid gap-8 lg:grid-cols-2">
        {SKILL_GROUPS.map((group, groupIndex) => (
          <div key={group.title}>
            <h3 className="mb-4 flex items-center gap-3 text-sm font-semibold text-white">
              <span className="h-px w-7 bg-gradient-brand" aria-hidden="true" />
              {group.title}
            </h3>
            <div className="grid gap-3 sm:grid-cols-2">
              {group.skills.map((skill, index) => {
                const Icon = ICONS[skill.icon] || Code2;
                return (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.35, delay: index * 0.045 + groupIndex * 0.06 }}
                  >
                    <GlassCard className="h-full p-4">
                      <div className="flex items-start gap-3">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#60A5FA]/20 bg-[#3B82F6]/10 text-[#C4C4D0]">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <div className="min-w-0 pt-0.5">
                          <h4 className="text-sm font-semibold leading-snug text-white">
                            {skill.name}
                          </h4>
                          <span className="mt-2 inline-flex rounded-full border border-white/10 bg-white/[0.035] px-2.5 py-1 font-mono text-[10px] leading-tight text-[#BFC0CA]">
                            {skill.status}
                          </span>
                        </div>
                      </div>
                      <div
                        aria-hidden="true"
                        className="mt-4 h-px w-full bg-gradient-to-r from-[#60A5FA]/40 via-white/10 to-transparent"
                      />
                    </GlassCard>
                  </motion.div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}

export function LearningSection() {
  return (
    <SectionWrapper id="learning">
      <SectionHeading
        eyebrow="03 / Currently Learning"
        title="What I'm Learning"
        description="Topics I'm exploring now as part of my ongoing development. These are learning interests, not completed qualifications."
      />

      <div className="grid gap-4 sm:grid-cols-2">
        {LEARNING_TOPICS.map((topic, index) => {
          const Icon = ICONS[topic.icon] || BookOpen;
          return (
            <motion.div
              key={topic.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
            >
              <GlassCard className="h-full p-6 sm:p-7">
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#C2748A]/25 bg-[#800020]/15 text-[#D28AA2]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <span className="font-mono text-[10px] tracking-widest text-[#9995A2] uppercase">
                      Learning focus
                    </span>
                    <h3 className="font-display mt-1 text-lg font-semibold text-white">
                      {topic.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#C4C4D0]">
                      {topic.description}
                    </p>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}

export function ExperienceSection() {
  return (
    <SectionWrapper id="experience" className="pt-10 md:pt-12">
      <SectionHeading
        eyebrow="04 / Leadership"
        title="Leadership & Experience"
        description="Learning through student communities, teamwork, and technology-focused activities."
      />

      <div className="relative space-y-4 before:absolute before:top-5 before:bottom-5 before:left-5 before:w-px before:bg-gradient-to-b before:from-[#60A5FA]/65 before:via-[#1D263D]/60 before:to-[#800020]/65 sm:space-y-5">
        {EXPERIENCES.map((experience, index) => {
          const Icon = ICONS[experience.icon] || Lightbulb;
          return (
            <motion.div
              key={experience.organization}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="relative pl-14"
            >
              <span className="absolute top-5 left-0 flex h-10 w-10 items-center justify-center rounded-full border border-[#60A5FA]/30 bg-[#17121B] text-[#C4C4D0] shadow-[0_8px_20px_-14px_rgba(59,130,246,0.65)]">
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
              <GlassCard className="p-5 sm:p-7">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.14em] text-[#60A5FA] uppercase">
                      {experience.position}
                    </p>
                    <h3 className="font-display mt-2 text-lg font-semibold text-white sm:text-xl">
                      {experience.organization}
                    </h3>
                  </div>
                  <span className="w-fit rounded-full border border-[#800020]/40 bg-[#800020]/15 px-3 py-1 font-mono text-[10px] tracking-wide text-[#D9A6B7]">
                    Student leadership
                  </span>
                </div>
                <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[#C4C4D0]">
                  {experience.description}
                </p>
              </GlassCard>
            </motion.div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}

export function AchievementsSection() {
  return (
    <SectionWrapper id="achievements" className="pt-10 md:pt-12">
      <SectionHeading
        eyebrow="05 / Achievement"
        title="A milestone worth celebrating."
        description="A team challenge that put collaboration and fast problem-solving into practice."
      />

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.45 }}
      >
        <GlassCard
          hover={false}
          className="relative overflow-hidden border-[#60A5FA]/20 bg-gradient-to-br from-[#1D263D]/45 via-[#17121B]/95 to-[#800020]/25 p-6 sm:p-9"
        >
          <div className="pointer-events-none absolute -top-24 -right-20 h-56 w-56 rounded-full bg-[#3B82F6]/10 blur-2xl" />
          <div className="relative grid gap-7 sm:grid-cols-[auto_1fr] sm:items-center sm:gap-8">
            <div className="relative mx-auto flex h-24 w-24 items-center justify-center rounded-3xl border border-[#D4AF37]/30 bg-gradient-to-br from-[#D4AF37]/15 to-[#800020]/15 text-[#E6C877] shadow-[0_0_40px_-16px_rgba(212,175,55,0.6)] sm:mx-0 sm:h-28 sm:w-28">
              <Trophy className="h-12 w-12" strokeWidth={1.4} aria-hidden="true" />
              <span className="absolute -right-2 -bottom-2 flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#17121B] bg-gradient-to-br from-[#3B82F6] to-[#800020] text-white">
                <BadgeCheck className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
            <div className="text-center sm:text-left">
              <span className="inline-flex rounded-full border border-[#D4AF37]/35 bg-[#D4AF37]/10 px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.16em] text-[#E6C877] uppercase">
                {ACHIEVEMENT.result}
              </span>
              <h3 className="font-display mt-4 text-2xl font-bold text-white sm:text-3xl">
                {ACHIEVEMENT.event}
              </h3>
              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#C4C4D0] sm:text-base">
                {ACHIEVEMENT.description}
              </p>
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </SectionWrapper>
  );
}

export function ProjectsSection() {
  return (
    <SectionWrapper id="projects">
      <SectionHeading
        eyebrow="06 / Projects"
        title="Ideas, taking shape."
        description="This space is ready for project stories as I build and document work worth sharing."
      />

      <GlassCard hover={false} className="relative overflow-hidden p-6 sm:p-8">
        <div className="absolute top-0 right-0 h-40 w-40 rounded-full bg-[#800020]/10 blur-3xl" />
        <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#800020]/35 bg-[#800020]/15 text-[#D28AA2]">
            <Blocks className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h3 className="font-display text-lg font-semibold text-white">
              Building my foundation
            </h3>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#C4C4D0]">
              I'm developing my technical skills and exploring practical software ideas. Project details will be added here as the work is ready to share.
            </p>
          </div>
        </div>
      </GlassCard>
    </SectionWrapper>
  );
}

export function ContactSection() {
  const contactMethods = [
    {
      label: 'Email Me',
      detail: PROFILE.contact.email,
      href: `mailto:${PROFILE.contact.email}`,
      icon: Mail,
    },
    {
      label: 'Call Me',
      detail: PROFILE.contact.phone,
      href: `tel:${PROFILE.contact.phone}`,
      icon: Phone,
    },
    {
      label: 'LinkedIn',
      detail: 'View my profile',
      href: PROFILE.contact.linkedin,
      icon: BriefcaseBusiness,
      external: true,
    },
    {
      label: 'GitHub',
      detail: 'Explore my GitHub',
      href: PROFILE.contact.github,
      icon: GitFork,
      external: true,
    },
  ];

  return (
    <SectionWrapper id="contact">
      <SectionHeading
        eyebrow="07 / Contact"
        title="Let's start a conversation."
        description="Have an idea, a question, or an opportunity to learn together? Choose the best way to reach me."
      />

      <div className="grid gap-3 sm:grid-cols-2">
        {contactMethods.map((method, index) => {
          const Icon = method.icon;
          return (
            <motion.a
              key={method.label}
              href={method.href}
              target={method.external ? '_blank' : undefined}
              rel={method.external ? 'noreferrer' : undefined}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: index * 0.05 }}
              whileHover={{ y: -3 }}
              className="glass-card group flex min-w-0 items-center gap-4 rounded-2xl p-5 transition-colors hover:border-[#60A5FA]/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA] sm:p-6"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#60A5FA]/20 bg-[#3B82F6]/10 text-[#C4C4D0] transition-colors group-hover:text-white">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-semibold text-white">
                  {method.label}
                </span>
                <span className="mt-1 block truncate text-xs text-[#9995A2]">
                  {method.detail}
                </span>
              </span>
              {method.external ? (
                <ExternalLink className="h-4 w-4 shrink-0 text-[#9995A2] transition-colors group-hover:text-[#C4C4D0]" aria-hidden="true" />
              ) : (
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#9995A2] transition-colors group-hover:text-[#C4C4D0]" aria-hidden="true" />
              )}
            </motion.a>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
