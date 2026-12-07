import { Suspense, lazy } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Download } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { GradientButton } from '../components/ui/GradientButton';
import { BrandIcon } from '../components/ui/BrandIcon';

const HeroScene = lazy(() => import('./HeroScene').then((module) => ({ default: module.HeroScene })));

const socialLinks = [
  { label: 'GitHub', href: PROFILE.contact.github, icon: 'Github' },
  { label: 'LinkedIn', href: PROFILE.contact.linkedin, icon: 'Linkedin' },
];

export function HeroShell() {
  const reduceMotion = useReducedMotion();
  const motionDuration = reduceMotion ? 0 : 0.68;

  return (
    <section id="home" className="hero-section scroll-mt-20 px-5 py-14 sm:px-8 sm:py-20 lg:px-10 lg:py-16">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(320px,0.9fr)] lg:gap-10 xl:gap-16">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: motionDuration, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 min-w-0"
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

        <motion.aside
          initial={reduceMotion ? false : { opacity: 0, scale: 0.96, y: 14 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.82, delay: reduceMotion ? 0 : 0.12, ease: [0.22, 1, 0.36, 1] }}
          aria-label="Interactive 3D abstract software visualization"
          className="mx-auto w-full max-w-[450px] lg:max-w-none"
        >
          <div className="hero-visual">
            <Suspense fallback={null}>
              <HeroScene reduceMotion={Boolean(reduceMotion)} />
            </Suspense>
            <div className="hero-visual-top">
              <span className="text-[0.62rem] font-semibold tracking-[0.2em] text-[#a8bbdf]">INTERACTIVE SOFTWARE</span>
              <span className="hero-visual-index">3D / 01</span>
            </div>
            <span className="hero-floating-label hero-floating-label-one">FULL STACK · BUILDING</span>
            <span className="hero-floating-label hero-floating-label-two">SYSTEM DESIGN · LEARNING</span>
            <div className="hero-visual-bottom">
              <div className="min-w-0">
                <p className="text-[0.6rem] font-semibold tracking-[0.18em] text-[#8490aa] uppercase">Current focus</p>
                <p className="mt-1 truncate font-display text-sm font-semibold text-white sm:text-base">{PROFILE.name}</p>
              </div>
              <span className="shrink-0 rounded-full border border-[#00E5FF]/20 bg-[#00E5FF]/[0.06] px-2.5 py-1 text-[0.62rem] font-semibold tracking-wide text-[#a8f5ff]">CSBS · SY B.Tech</span>
            </div>
          </div>
        </motion.aside>
      </div>
    </section>
  );
}
