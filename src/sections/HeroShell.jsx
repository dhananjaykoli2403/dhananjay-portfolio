import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Download } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { GradientButton } from '../components/ui/GradientButton';
import { BrandIcon } from '../components/ui/BrandIcon';

const socialLinks = [
  { label: 'GitHub', href: PROFILE.contact.github, icon: 'Github' },
  { label: 'LinkedIn', href: PROFILE.contact.linkedin, icon: 'Linkedin' },
];

export function HeroShell() {
  const reduceMotion = useReducedMotion();
  const motionDuration = reduceMotion ? 0 : 0.68;

  return (
    <section id="home" className="hero-section scroll-mt-20 px-5 py-14 sm:px-8 sm:py-20 lg:px-10 lg:py-16">
      <div className="mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(200px,0.62fr)_minmax(0,1fr)] lg:gap-8 xl:gap-12">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: motionDuration, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 min-w-0 lg:col-start-1"
        >
          <p className="hero-eyebrow inline-flex items-center gap-2.5 text-[0.65rem] font-semibold tracking-[0.15em] text-[#bdd0ff] uppercase sm:text-xs">
            <span className="hero-eyebrow-line" aria-hidden="true" />
            Computer Science &amp; Business Systems Student
          </p>

          <p className="mt-8 text-base font-medium text-[#b4bfd5] sm:text-lg">Hi, I&apos;m</p>
          <h1 className="font-display mt-3 max-w-4xl text-[3.15rem] leading-[0.99] font-bold tracking-[-0.065em] text-white sm:text-6xl lg:text-[4.35rem] xl:text-[5.15rem]">
            <motion.span
              className="block"
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: motionDuration, delay: reduceMotion ? 0 : 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              Dhananjay
            </motion.span>
            <motion.span
              className="hero-name-accent block"
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: motionDuration, delay: reduceMotion ? 0 : 0.16, ease: [0.22, 1, 0.36, 1] }}
            >
              Koli
            </motion.span>
          </h1>

          <p className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-1 text-lg font-semibold leading-relaxed text-white sm:text-xl">
            <span>Aspiring Full Stack Developer</span>
            <span className="hidden h-1 w-1 rounded-full bg-[#00E5FF] sm:block" aria-hidden="true" />
            <span className="text-[#aab5cb]">Learning System Design</span>
          </p>
          <p className="mt-5 max-w-xl text-base leading-8 text-[#b4bfd5] sm:text-[1.05rem]">
            I&apos;m a second-year engineering student who enjoys building useful digital experiences and solving practical problems. I&apos;m growing my full stack skills while learning how thoughtful software systems are designed.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <GradientButton href="#projects" variant="primary">
              View Projects
              <ArrowDown className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5" aria-hidden="true" />
            </GradientButton>
            <GradientButton href="#contact" variant="secondary">
              Contact Me
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </GradientButton>
            <a
              href={`${import.meta.env.BASE_URL}dhananjay-uttam-koli-resume.html`}
              download="Dhananjay-Uttam-Koli-Resume.html"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-3 text-sm font-semibold text-[#b4bfd5] transition-colors hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Resume
            </a>
          </div>

          <div className="hero-social-row mt-8 flex flex-wrap items-center gap-2.5">
            <span className="mr-1 text-[0.65rem] font-semibold tracking-[0.18em] text-[#8490aa]">FIND ME</span>
            {socialLinks.map(({ label, href, icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="hero-social-link inline-flex items-center gap-2 rounded-lg px-2.5 py-2 text-sm font-medium text-[#b4bfd5] transition-colors hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF]"
              >
                <BrandIcon name={icon} className="h-4 w-4" />
                {label}
                <ArrowUpRight className="h-3 w-3 text-[#73819e]" aria-hidden="true" />
              </a>
            ))}
          </div>
        </motion.div>

        <div className="hero-pillar-spacer hidden lg:block" aria-hidden="true" />

        <motion.aside
          initial={reduceMotion ? false : { opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.72, delay: reduceMotion ? 0 : 0.18, ease: [0.22, 1, 0.36, 1] }}
          aria-label="Current areas of learning"
          className="hero-focus-rail relative z-10 mx-auto flex w-full max-w-sm flex-col gap-4 lg:col-start-3 lg:mx-0 lg:max-w-none"
        >
          <div className="hero-focus-card rounded-2xl p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <p className="text-[0.62rem] font-bold tracking-[0.2em] text-[#91a6d1] uppercase">Current focus</p>
              <span className="hero-focus-light" aria-hidden="true" />
            </div>
            <h2 className="font-display mt-5 text-2xl font-semibold leading-tight text-white sm:text-3xl">System Design</h2>
            <p className="mt-3 text-sm leading-6 text-[#b4bfd5]">
              Exploring software architecture, scalability, system components, and how large applications work.
            </p>
          </div>

          <div className="hero-focus-footer rounded-2xl px-5 py-4">
            <p className="text-[0.62rem] font-semibold tracking-[0.18em] text-[#8490aa] uppercase">On the learning path</p>
            <p className="mt-2 font-display text-base font-semibold text-[#e4eaff]">Full Stack Development</p>
            <p className="mt-1 text-xs text-[#929fba]">{PROFILE.education.year} · {PROFILE.education.program}</p>
          </div>
        </motion.aside>
      </div>
      <a href="#about" className="hero-scroll-hint" aria-label="Scroll to learn more">
        <span>Scroll to explore</span>
        <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
      </a>
    </section>
  );
}
