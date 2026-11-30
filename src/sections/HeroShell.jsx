import { motion, useReducedMotion } from 'framer-motion';
import { BriefcaseBusiness, Download, GitFork, MoveRight } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { GradientButton } from '../components/ui/GradientButton';
import { GlassCard } from '../components/ui/GlassCard';

const socialLinks = [
  { label: 'GitHub', href: PROFILE.contact.github, icon: GitFork },
  { label: 'LinkedIn', href: PROFILE.contact.linkedin, icon: BriefcaseBusiness },
];

export function HeroShell() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="scroll-mt-20 px-5 py-14 sm:px-8 sm:py-16 lg:px-10 lg:py-24"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[minmax(0,1.35fr)_minmax(280px,0.65fr)] lg:gap-16">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.4, ease: 'easeOut' }}
          className="min-w-0"
        >
          <p className="text-sm font-medium text-[#60A5FA] sm:text-base">Hi, I&apos;m</p>
          <h1 className="font-display mt-5 max-w-4xl text-4xl leading-[1.08] font-bold tracking-[-0.045em] text-white sm:text-5xl lg:text-6xl xl:text-7xl">
            Dhananjay <span className="text-gradient-brand">Uttam Koli</span>
          </h1>
          <p className="mt-5 text-lg font-medium leading-relaxed text-[#C4C4D0] sm:text-xl">
            Computer Science &amp; Business Systems Student
            <span className="mx-2 text-[#800020]" aria-hidden="true">/</span>
            <span className="text-[#60A5FA]">Aspiring Developer</span>
          </p>
          <p className="mt-6 max-w-2xl text-base leading-8 text-[#C4C4D0] sm:text-lg">
            {PROFILE.tagline}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <GradientButton href="#projects" variant="primary">
              Explore My Work
              <MoveRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
            </GradientButton>
            <GradientButton
              href={`${import.meta.env.BASE_URL}dhananjay-uttam-koli-resume.html`}
              download="Dhananjay-Uttam-Koli-Resume.html"
              variant="secondary"
            >
              <Download className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5" aria-hidden="true" />
              Download Resume
            </GradientButton>
            <a
              href="#contact"
              className="inline-flex min-h-12 items-center justify-center rounded-xl px-4 text-sm font-semibold text-[#C4C4D0] transition-colors hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA]"
            >
              Contact Me
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
            <span className="text-sm text-[#9A9CA9]">Find me on</span>
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="brand-underline group inline-flex items-center gap-2 rounded-sm text-sm font-medium text-[#C4C4D0] transition-colors hover:text-[#60A5FA] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA]"
              >
                <Icon className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5" aria-hidden="true" />
                {label}
              </a>
            ))}
          </div>
        </motion.div>

        <motion.aside
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.4, delay: reduceMotion ? 0 : 0.08 }}
          aria-label="Profile"
          className="mx-auto w-full max-w-[340px] lg:max-w-[360px]"
        >
          <GlassCard className="overflow-hidden rounded-[2rem] p-3 sm:p-4">
            <div className="profile-stage relative flex aspect-[4/5] items-center justify-center overflow-hidden rounded-[1.5rem] border border-white/[0.07] p-6">
              <div className="profile-frame-outline" aria-hidden="true" />
              <div className="profile-frame-outline profile-frame-outline-accent" aria-hidden="true" />
              <div className="profile-float relative z-10 flex h-full w-full items-center justify-center overflow-hidden rounded-[1.25rem]">
                {PROFILE.photo ? (
                  <img
                    src={PROFILE.photo}
                    alt={PROFILE.name}
                    className="h-full w-full object-cover object-center"
                  />
                ) : (
                  <span className="font-display text-8xl font-semibold tracking-[-0.08em] text-gradient-brand sm:text-9xl">
                    {PROFILE.initials}
                  </span>
                )}
              </div>
            </div>
            <div className="px-4 py-5 sm:px-5">
              <p className="text-base font-semibold text-white">{PROFILE.name}</p>
              <p className="mt-1 text-sm leading-relaxed text-[#9A9CA9]">
                SY B.Tech | Computer Science and Business Systems
              </p>
            </div>
          </GlassCard>
        </motion.aside>
      </div>
    </section>
  );
}
