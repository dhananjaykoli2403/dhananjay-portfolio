import {
  ArrowDownRight,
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
import { BrandIcon } from '../components/ui/BrandIcon';
import {
  ACHIEVEMENTS,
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
  Trophy,
  Workflow,
};

const SKILLS = SKILL_GROUPS.flatMap((group) =>
  group.skills.map((skill) => ({ ...skill, group: group.title })),
);

function SectionHeading({ eyebrow, title, description }) {
  return (
    <ScrollReveal className="section-heading mb-9 max-w-3xl sm:mb-12">
      <p className="section-eyebrow text-xs font-semibold tracking-[0.16em] text-[#60A5FA] uppercase">
        {eyebrow}
      </p>
      <h2 className="font-display mt-3 text-3xl leading-[1.12] font-semibold tracking-[-0.04em] text-white sm:text-4xl lg:text-[2.8rem]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 max-w-2xl text-base leading-7 text-[#C4C4D0]">
          {description}
        </p>
      )}
    </ScrollReveal>
  );
}

export function AboutSection() {
  return (
    <SectionWrapper id="about" className="section-surface section-theme-about">
      <SectionHeading
        eyebrow="A little about me"
        title="Curious by nature. Building with purpose."
        description="I'm a second-year engineering student who enjoys learning how technology works and turning what I learn into useful digital solutions."
      />

      <div className="grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
        <ScrollReveal>
          <GlassCard className="about-story h-full p-6 sm:p-8" tilt={false}>
            <span className="about-mark mb-6 flex h-12 w-12 items-center justify-center rounded-2xl text-[#e9b8ff]">
              <Lightbulb className="h-5 w-5" aria-hidden="true" />
            </span>
            <p className="max-w-2xl text-lg leading-8 text-[#e0e0e8] sm:text-xl sm:leading-9">
              My interests span software development, problem-solving, and the ideas that make technology useful in everyday life.
            </p>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-[#9A9CA9] sm:text-base">
              I&apos;m currently exploring full stack development, data structures and algorithms, and system design while strengthening my programming foundations through hands-on learning.
            </p>
            <a href="#projects" className="brand-underline mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#c8d8ff] transition-colors hover:text-white">
              See what I&apos;m building
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </GlassCard>
        </ScrollReveal>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
          <ScrollReveal delay={0.06}>
            <GlassCard className="h-full p-5 sm:p-6">
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#3B82F6]/12 text-[#60A5FA]">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold tracking-wider text-[#9A9CA9] uppercase">Education</p>
                  <h3 className="font-display mt-2 text-lg font-semibold text-white">{PROFILE.education.year}</h3>
                  <p className="mt-1 text-sm leading-6 text-[#C4C4D0]">{PROFILE.education.program}</p>
                </div>
              </div>
            </GlassCard>
          </ScrollReveal>

          <ScrollReveal delay={0.12}>
            <GlassCard className="h-full p-5 sm:p-6">
              <p className="text-xs font-semibold tracking-wider text-[#9A9CA9] uppercase">What I enjoy</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {['Software development', 'Problem-solving', 'Practical ideas'].map((interest) => (
                  <span key={interest} className="rounded-full border border-white/[0.09] bg-white/[0.025] px-3 py-1.5 text-xs text-[#D1D1DC]">
                    {interest}
                  </span>
                ))}
              </div>
            </GlassCard>
          </ScrollReveal>
        </div>
      </div>
    </SectionWrapper>
  );
}

export function SkillsSection() {
  return (
    <SectionWrapper id="skills" className="section-theme-skills">
      <SectionHeading
        eyebrow="My toolkit"
        title="Building a strong foundation."
        description="A growing toolkit across programming, web development, and computer science. I&apos;m learning and improving with every project."
      />

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {SKILLS.map((skill, index) => {
          const Icon = ICONS[skill.icon] || Code2;
          return (
            <ScrollReveal key={skill.name} delay={(index % 3) * 0.055}>
              <GlassCard className="skill-card flex h-full min-h-[116px] items-center gap-4 p-4 sm:p-5">
                <span className="skill-icon flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#3B82F6]/10 text-[#78aaff] transition-colors">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold leading-5 text-white">{skill.name}</span>
                  <span className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-[#9A9CA9]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#8eaef2]" aria-hidden="true" />
                    {skill.status}
                  </span>
                </span>
                <span className="skill-index self-start pt-1 text-[0.65rem] font-medium tracking-widest text-[#737786]" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </GlassCard>
            </ScrollReveal>
          );
        })}
      </div>
    </SectionWrapper>
  );
}

export function LearningSection() {
  return (
    <SectionWrapper id="learning" className="section-surface section-theme-learning">
      <SectionHeading
        eyebrow="On my learning path"
        title="Always moving forward."
        description="Topics I'm exploring as part of my ongoing development."
      />

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {LEARNING_TOPICS.map((topic, index) => {
          const Icon = ICONS[topic.icon] || BookOpen;
          return (
            <ScrollReveal key={topic.title} delay={index * 0.055}>
              <GlassCard className="h-full p-5 sm:p-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#14B8A6]/15 text-[#77ead8]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="font-display mt-5 text-lg font-semibold text-white">{topic.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#C4C4D0]">{topic.description}</p>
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
    <SectionWrapper id="experience" className="section-theme-experience">
      <SectionHeading
        eyebrow="Leadership & experience"
        title="Learning through community."
        description="Student leadership roles centered on technical activities, entrepreneurship, and teamwork."
      />

      <ol className="experience-list relative max-w-4xl space-y-4">
        {EXPERIENCES.map((experience, index) => {
          const Icon = ICONS[experience.icon] || BriefcaseBusiness;
          return (
            <li key={experience.organization} className="experience-item relative pl-10 sm:pl-14">
              <span className="experience-node absolute top-7 left-[7px] z-10 flex h-6 w-6 items-center justify-center rounded-full border border-[#67a4ff]/35 bg-[#050816]" aria-hidden="true">
                <span className="h-2 w-2 rounded-full bg-[#60A5FA]" />
              </span>
              <ScrollReveal delay={index * 0.08}>
                <GlassCard className="p-5 sm:p-7">
                  <div className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#3B82F6]/12 text-[#60A5FA]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold tracking-wider text-[#8eb7ff] uppercase">{experience.position}</p>
                      <h3 className="font-display mt-2 text-lg font-semibold leading-snug text-white sm:text-xl">{experience.organization}</h3>
                    </div>
                  </div>
                  <p className="mt-5 text-sm leading-7 text-[#C4C4D0] sm:pl-[3.75rem]">{experience.description}</p>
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
    <SectionWrapper id="achievements" className="section-surface section-theme-achievements">
      <SectionHeading
        eyebrow="Recognition & leadership"
        title="Milestones from building together."
        description="A hackathon achievement and student leadership experiences that have shaped my journey."
      />

      <div className="grid gap-4 md:grid-cols-3">
        {ACHIEVEMENTS.map((achievement, index) => {
          const Icon = ICONS[achievement.icon] || Trophy;
          return (
            <ScrollReveal key={achievement.title} delay={index * 0.07}>
              <div className="achievement-frame h-full rounded-2xl p-px">
                <GlassCard className="achievement-card flex h-full flex-col rounded-[calc(1rem-1px)] p-5 sm:p-6" tilt={false}>
                  <span className="achievement-trophy flex h-12 w-12 items-center justify-center rounded-2xl text-[#86efac]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="runner-up-badge mt-5 inline-flex w-fit rounded-full px-3 py-1 text-[0.66rem] font-bold tracking-[0.1em] text-[#d5e5ff] uppercase">
                    {achievement.result}
                  </span>
                  <h3 className="font-display mt-3 text-xl font-semibold leading-snug text-white">{achievement.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-[#C4C4D0]">{achievement.description}</p>
                </GlassCard>
              </div>
            </ScrollReveal>
          );
        })}
      </div>
    </SectionWrapper>
  );
}

export function ProjectsSection() {
  return (
    <SectionWrapper id="projects" className="section-theme-projects">
      <SectionHeading
        eyebrow="Selected projects"
        title="Ideas, made practical."
        description="A few projects I'm exploring as I continue to learn, solve problems, and build."
      />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {PROJECTS.map((project, index) => (
          <ScrollReveal key={project.name} delay={index * 0.06}>
            <GlassCard className="project-card h-full overflow-hidden p-2.5 sm:p-3">
              <div className={`project-art project-art-${index + 1} relative flex min-h-[170px] items-end overflow-hidden rounded-[1.15rem] p-5 sm:min-h-[190px]`} aria-hidden="true">
                <span className="project-art-number absolute top-4 right-5 font-display text-sm font-medium tracking-widest">0{index + 1}</span>
                <span className="project-art-rule absolute top-6 left-5 h-px w-10" />
                <span className="project-art-title font-display relative z-10 max-w-full break-words text-[2.2rem] leading-[0.95] font-semibold tracking-[-0.06em] text-white/90 sm:text-[2.65rem]">
                  {project.name}
                </span>
                <span className="project-art-disc absolute -right-9 -bottom-24 h-48 w-48 rounded-full border border-white/[0.12]" />
                <span className="project-art-disc project-art-disc-inner absolute -right-2 -bottom-17 h-36 w-36 rounded-full border border-white/[0.09]" />
              </div>
              <div className="px-4 pt-5 pb-4 sm:px-5 sm:pt-6 sm:pb-5">
                <div className="flex items-center justify-between gap-4">
                  <p className="text-[0.68rem] font-semibold tracking-[0.16em] text-[#fda4af] uppercase">Project 0{index + 1}</p>
                  <span className="h-px flex-1 bg-gradient-to-r from-white/[0.13] to-transparent" aria-hidden="true" />
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#6b7180]" aria-hidden="true" />
                </div>
                <h3 className="font-display mt-3 text-xl font-semibold text-white">{project.name}</h3>
                <p className="mt-2 min-h-12 text-sm leading-6 text-[#C4C4D0]">{project.description}</p>
                {project.technologies?.length > 0 && (
                  <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies used">
                    {project.technologies.map((technology) => (
                      <li key={technology} className="rounded-full border border-white/10 px-2.5 py-1 text-xs text-[#C4C4D0]">{technology}</li>
                    ))}
                  </ul>
                )}
                {!project.technologies?.length && (
                  <p className="mt-4 text-xs text-[#8490aa]">Technology details are not listed yet.</p>
                )}
                {project.features?.length > 0 && (
                  <div className="mt-5 border-t border-white/[0.08] pt-4">
                    <p className="text-[0.68rem] font-semibold tracking-[0.14em] text-[#9A9CA9] uppercase">Features</p>
                    <ul className="mt-3 grid gap-x-4 gap-y-2 sm:grid-cols-2">
                      {project.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2 text-xs leading-5 text-[#C4C4D0]">
                          <span className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full bg-[#60A5FA]" aria-hidden="true" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {(project.github || project.liveDemo) && (
                  <div className="mt-5 flex gap-4 border-t border-white/[0.08] pt-4 text-sm font-medium">
                    {project.github && <a href={project.github} target="_blank" rel="noreferrer" className="brand-underline text-[#C4C4D0] hover:text-white">GitHub <ArrowUpRight className="inline h-3.5 w-3.5" aria-hidden="true" /></a>}
                    {project.liveDemo && <a href={project.liveDemo} target="_blank" rel="noreferrer" className="brand-underline text-[#C4C4D0] hover:text-white">Live demo <ArrowUpRight className="inline h-3.5 w-3.5" aria-hidden="true" /></a>}
                  </div>
                )}
              </div>
            </GlassCard>
          </ScrollReveal>
        ))}
      </div>

      <ScrollReveal delay={0.12} className="mt-7">
        <a href={PROFILE.contact.github} target="_blank" rel="noreferrer" className="github-project-link inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/[0.1] px-4 py-2.5 text-sm font-semibold text-[#d8d8e1] transition-colors hover:border-[#60A5FA]/35 hover:text-white">
          Explore my GitHub profile
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </ScrollReveal>
    </SectionWrapper>
  );
}

export function EducationSection() {
  return (
    <SectionWrapper id="education" className="section-surface section-theme-education">
      <SectionHeading
        eyebrow="Education"
        title="Building a foundation for what comes next."
        description="My academic path in computer science and business systems."
      />

      <ScrollReveal>
        <GlassCard className="education-card flex max-w-3xl flex-col gap-5 p-6 sm:flex-row sm:items-center sm:p-8">
          <span className="education-mark flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-[#a5c8ff]">
            <GraduationCap className="h-6 w-6" aria-hidden="true" />
          </span>
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] text-[#9db8ec] uppercase">Current academic program</p>
            <h3 className="font-display mt-2 text-xl font-semibold leading-snug text-white sm:text-2xl">{PROFILE.education.year}</h3>
            <p className="mt-2 text-sm leading-6 text-[#C4C4D0]">{PROFILE.education.program}</p>
          </div>
        </GlassCard>
      </ScrollReveal>
    </SectionWrapper>
  );
}

export function ContactSection() {
  const contactMethods = [
    { label: 'Email', detail: PROFILE.contact.email, href: `mailto:${PROFILE.contact.email}`, icon: Mail },
    { label: 'Phone', detail: PROFILE.contact.phone, href: `tel:${PROFILE.contact.phone}`, icon: Phone },
    { label: 'LinkedIn', detail: PROFILE.contact.linkedin.replace('https://www.', ''), href: PROFILE.contact.linkedin, icon: 'Linkedin', external: true },
    { label: 'GitHub', detail: PROFILE.contact.github.replace('https://', ''), href: PROFILE.contact.github, icon: 'Github', external: true },
  ];

  return (
    <SectionWrapper id="contact" className="section-surface section-theme-contact contact-section">
      <SectionHeading
        eyebrow="Get in touch"
        title="Let's make something useful."
        description="Have an idea, a project, or an opportunity to discuss? I'd be glad to hear from you."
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
                className="contact-card group flex min-w-0 items-center gap-4 rounded-2xl p-5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA] sm:p-6"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#3B82F6]/12 text-[#60A5FA] transition-transform group-hover:scale-105">
                  {typeof Icon === 'string' ? <BrandIcon name={Icon} className="h-5 w-5" /> : <Icon className="h-5 w-5" aria-hidden="true" />}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold text-white">{method.label}</span>
                  <span className="mt-1 block break-all text-xs leading-5 text-[#C4C4D0]">{method.detail}</span>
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
