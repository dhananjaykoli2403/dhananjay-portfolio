import {
  ArrowUpRight,
  Atom,
  Blocks,
  BookOpen,
  Boxes,
  Braces,
  BriefcaseBusiness,
  Code2,
  CodeXml,
  Coffee,
  Cpu,
  GitBranch,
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
import { ScrollReveal } from '../components/ui/ScrollReveal';
import {
  ACHIEVEMENT,
  EXPERIENCES,
  LEARNING_TOPICS,
  PROFILE,
  PROJECTS,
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
    <ScrollReveal className="mb-8 max-w-3xl sm:mb-10">
      <p className="text-xs font-semibold tracking-[0.14em] text-[#60A5FA] uppercase">
        {eyebrow}
      </p>
      <h2 className="font-display mt-3 text-3xl leading-tight font-semibold tracking-tight text-white sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-7 text-[#C4C4D0]">
          {description}
        </p>
      )}
    </ScrollReveal>
  );
}

export function AboutSection() {
  return (
    <SectionWrapper id="about" className="bg-[#171820]">
      <SectionHeading
        eyebrow="About me"
        title="Curious about how things work."
        description="I'm a second-year engineering student passionate about technology, software development, problem-solving, and building practical digital solutions."
      />

      <div className="grid gap-4 md:grid-cols-2">
        <ScrollReveal delay={0.06}>
          <GlassCard className="h-full p-6 sm:p-7">
            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#3B82F6]/12 text-[#60A5FA]">
                <GraduationCap className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#9A9CA9] uppercase">
                  Education
                </p>
                <h3 className="font-display mt-2 text-xl font-semibold text-white">
                  {PROFILE.education.year}
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#C4C4D0]">
                  Branch: {PROFILE.education.program}
                </p>
              </div>
            </div>
          </GlassCard>
        </ScrollReveal>

        <ScrollReveal delay={0.12}>
          <GlassCard className="h-full p-6 sm:p-7">
            <p className="text-xs font-semibold tracking-wider text-[#9A9CA9] uppercase">
              What I enjoy
            </p>
            <p className="mt-3 text-base leading-7 text-[#C4C4D0]">
              Learning new technologies, strengthening problem-solving skills, and turning ideas into useful software.
            </p>
          </GlassCard>
        </ScrollReveal>
      </div>
    </SectionWrapper>
  );
}

export function SkillsSection() {
  return (
    <SectionWrapper id="skills">
      <SectionHeading
        eyebrow="Technical skills"
        title="Building a strong foundation."
        description="A growing toolkit across programming, web development, and computer science."
      />

      <div className="grid gap-5 lg:grid-cols-2">
        {SKILL_GROUPS.map((group, groupIndex) => (
          <ScrollReveal key={group.title} delay={groupIndex * 0.08}>
            <GlassCard className="h-full p-5 sm:p-6">
              <h3 className="font-display text-lg font-semibold text-white">
                {group.title}
              </h3>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {group.skills.map((skill) => {
                  const Icon = ICONS[skill.icon] || Code2;
                  return (
                    <li
                      key={skill.name}
                      className="flex min-w-0 items-start gap-3 rounded-xl border border-white/[0.07] bg-[#171820] p-3.5"
                    >
                      <Icon className="mt-0.5 h-4 w-4 shrink-0 text-[#60A5FA]" aria-hidden="true" />
                      <span className="min-w-0">
                        <span className="block text-sm font-medium leading-5 text-white">
                          {skill.name}
                        </span>
                        <span className="mt-1 block text-xs leading-5 text-[#9A9CA9]">
                          {skill.status}
                        </span>
                      </span>
                    </li>
                  );
                })}
              </ul>
            </GlassCard>
          </ScrollReveal>
        ))}
      </div>
    </SectionWrapper>
  );
}

export function LearningSection() {
  return (
    <SectionWrapper id="learning" className="bg-[#171820]">
      <SectionHeading
        eyebrow="Currently learning"
        title="Always moving forward."
        description="Topics I'm exploring as part of my ongoing development."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {LEARNING_TOPICS.map((topic, index) => {
          const Icon = ICONS[topic.icon] || BookOpen;
          return (
            <ScrollReveal key={topic.title} delay={index * 0.06}>
              <GlassCard className="h-full p-5">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#800020]/20 text-[#D28AA2]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="font-display mt-5 text-lg font-semibold text-white">
                  {topic.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#C4C4D0]">
                  {topic.description}
                </p>
              </GlassCard>
            </ScrollReveal>
          );
        })}
      </div>
    </SectionWrapper>
  );
}

export function ExperienceSection() {
  return (
    <SectionWrapper id="experience">
      <SectionHeading
        eyebrow="Leadership & experience"
        title="Learning through community."
        description="Student leadership roles centered on technical activities, entrepreneurship, and teamwork."
      />

      <ol className="relative max-w-4xl space-y-5 before:absolute before:top-7 before:bottom-7 before:left-[17px] before:w-px before:bg-gradient-to-b before:from-[#60A5FA]/65 before:to-[#800020]/70">
        {EXPERIENCES.map((experience, index) => {
          const Icon = ICONS[experience.icon] || BriefcaseBusiness;
          return (
            <li key={experience.organization} className="relative pl-12">
              <span className="absolute top-7 left-[11px] z-10 h-3.5 w-3.5 rounded-full border-[3px] border-[#101116] bg-[#60A5FA]" aria-hidden="true" />
              <ScrollReveal delay={index * 0.08}>
                <GlassCard className="p-6 sm:p-7">
                  <div className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#3B82F6]/12 text-[#60A5FA]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold tracking-wider text-[#60A5FA] uppercase">
                        {experience.position}
                      </p>
                      <h3 className="font-display mt-2 text-xl font-semibold leading-snug text-white">
                        {experience.organization}
                      </h3>
                    </div>
                  </div>
                  <p className="mt-5 text-sm leading-6 text-[#C4C4D0]">
                    {experience.description}
                  </p>
                </GlassCard>
              </ScrollReveal>
            </li>
          );
        })}
      </ol>
    </SectionWrapper>
  );
}

export function AchievementsSection() {
  return (
    <SectionWrapper id="achievements" className="bg-[#171820]">
      <SectionHeading eyebrow="Achievement" title="A proud milestone." />

      <ScrollReveal delay={0.08}>
        <GlassCard className="flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:p-8">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#800020]/20 text-[#D28AA2]">
            <Trophy className="h-7 w-7" aria-hidden="true" />
          </span>
          <div>
            <span className="inline-flex rounded-full bg-[#3B82F6]/12 px-3 py-1 text-xs font-semibold tracking-wide text-[#93B7FF]">
              {ACHIEVEMENT.result}
            </span>
            <h3 className="font-display mt-3 text-2xl font-semibold text-white sm:text-3xl">
              {ACHIEVEMENT.event}
            </h3>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-[#C4C4D0]">
              {ACHIEVEMENT.description}
            </p>
          </div>
        </GlassCard>
      </ScrollReveal>
    </SectionWrapper>
  );
}

export function ProjectsSection() {
  return (
    <SectionWrapper id="projects">
      <SectionHeading
        eyebrow="Projects"
        title="Ideas in progress."
        description="A few project concepts I'm exploring as I continue to learn and build."
      />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {PROJECTS.map((project, index) => (
          <ScrollReveal key={project.name} delay={index * 0.06}>
            <GlassCard className="h-full p-6">
              <p className="text-xs font-semibold tracking-wider text-[#60A5FA] uppercase">
                Project 0{index + 1}
              </p>
              <h3 className="font-display mt-3 text-xl font-semibold text-white">
                {project.name}
              </h3>
              <p className="mt-2 text-sm leading-6 text-[#C4C4D0]">
                {project.description}
              </p>
              {project.technologies?.length > 0 && (
                <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies used">
                  {project.technologies.map((technology) => (
                    <li key={technology} className="rounded-full border border-white/10 px-2.5 py-1 text-xs text-[#C4C4D0]">
                      {technology}
                    </li>
                  ))}
                </ul>
              )}
              {(project.github || project.liveDemo) && (
                <div className="mt-5 flex gap-4 border-t border-white/[0.08] pt-4 text-sm font-medium">
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noreferrer" className="brand-underline text-[#C4C4D0] hover:text-white">
                      GitHub <ArrowUpRight className="inline h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                  {project.liveDemo && (
                    <a href={project.liveDemo} target="_blank" rel="noreferrer" className="brand-underline text-[#C4C4D0] hover:text-white">
                      Live demo <ArrowUpRight className="inline h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              )}
            </GlassCard>
          </ScrollReveal>
        ))}
      </div>
    </SectionWrapper>
  );
}

export function ContactSection() {
  const contactMethods = [
    {
      label: 'Email',
      detail: PROFILE.contact.email,
      href: `mailto:${PROFILE.contact.email}`,
      icon: Mail,
    },
    {
      label: 'Phone',
      detail: PROFILE.contact.phone,
      href: `tel:${PROFILE.contact.phone}`,
      icon: Phone,
    },
    {
      label: 'LinkedIn',
      detail: PROFILE.contact.linkedin.replace('https://www.', ''),
      href: PROFILE.contact.linkedin,
      icon: BriefcaseBusiness,
      external: true,
    },
    {
      label: 'GitHub',
      detail: PROFILE.contact.github.replace('https://', ''),
      href: PROFILE.contact.github,
      icon: Code2,
      external: true,
    },
  ];

  return (
    <SectionWrapper id="contact" className="bg-[#171820]">
      <SectionHeading
        eyebrow="Contact"
        title="Let's connect."
        description="Reach out by email, phone, or through my professional profiles."
      />

      <div className="grid gap-3 sm:grid-cols-2">
        {contactMethods.map((method, index) => {
          const Icon = method.icon;
          return (
            <ScrollReveal key={method.label} delay={index * 0.05}>
              <a
                href={method.href}
                target={method.external ? '_blank' : undefined}
                rel={method.external ? 'noreferrer' : undefined}
                className="portfolio-card portfolio-card-hover group flex min-w-0 items-center gap-4 rounded-2xl p-5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA] sm:p-6"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#3B82F6]/12 text-[#60A5FA]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold text-white">
                    {method.label}
                  </span>
                  <span className="mt-1 block break-all text-xs leading-5 text-[#C4C4D0]">
                    {method.detail}
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#9A9CA9] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </a>
            </ScrollReveal>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
