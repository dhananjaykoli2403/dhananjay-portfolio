import { motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  BriefcaseBusiness,
  Download,
  GitFork,
  Sparkles,
} from 'lucide-react';
import heroArtwork from '../assets/hero.png';
import { PROFILE } from '../data/portfolio';
import { GlassCard } from '../components/ui/GlassCard';
import { GradientButton } from '../components/ui/GradientButton';

export function HeroShell() {
  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100svh-5rem)] items-center px-6 py-14 sm:px-10 sm:py-16"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#60A5FA]/20 bg-[#17121B]/75 px-4 py-1.5 text-xs font-medium text-[#C4C4D0]">
            <Sparkles className="h-3.5 w-3.5 text-[#60A5FA]" aria-hidden="true" />
            <span>Curious by nature. Building one step at a time.</span>
          </div>

          <p className="mb-2 font-mono text-sm tracking-[0.18em] text-[#60A5FA] uppercase">
            Hello, I&apos;m
          </p>
          <h1 className="font-display max-w-3xl text-4xl leading-[1.08] font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            <span className="text-gradient-brand">{PROFILE.name}</span>
          </h1>

          <p className="mt-5 max-w-2xl font-mono text-xs leading-relaxed tracking-wide text-[#C4C4D0] sm:text-sm">
            {PROFILE.role}
          </p>

          <h2 className="font-display mt-7 max-w-2xl text-2xl leading-tight font-semibold text-white sm:text-3xl">
            {PROFILE.headline}
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#C4C4D0] sm:text-lg">
            {PROFILE.tagline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <GradientButton href="#projects" variant="primary">
              Explore My Work
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </GradientButton>
            <GradientButton
              href={`${import.meta.env.BASE_URL}dhananjay-uttam-koli-resume.html`}
              download="Dhananjay-Uttam-Koli-Resume.html"
              variant="secondary"
            >
              Download Resume
              <Download className="h-4 w-4" aria-hidden="true" />
            </GradientButton>
            <GradientButton href="#contact" variant="secondary">
              Let&apos;s Connect
            </GradientButton>
          </div>

          <div className="mt-7 flex items-center gap-2">
            <span className="mr-1 font-mono text-[10px] tracking-[0.12em] text-[#9995A2] uppercase">
              Find me
            </span>
            <a
              href={PROFILE.contact.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#17121B]/75 text-[#C4C4D0] transition-colors hover:border-[#60A5FA]/40 hover:text-[#60A5FA] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA]"
            >
              <GitFork className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.contact.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#17121B]/75 text-[#C4C4D0] transition-colors hover:border-[#60A5FA]/40 hover:text-[#60A5FA] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA]"
            >
              <BriefcaseBusiness className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#about"
              className="ml-3 inline-flex items-center gap-2 text-sm text-[#9995A2] transition-colors hover:text-white"
            >
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
              More about me
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.975 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <GlassCard className="overflow-hidden p-5 sm:p-7">
            <div className="relative mx-auto mb-6 flex aspect-square w-full max-w-[330px] items-center justify-center overflow-hidden rounded-[1.7rem] border border-white/10 bg-[linear-gradient(145deg,#17121B_0%,#1D263D_58%,#4A001F_130%)] sm:mb-7">
              <div className="absolute inset-4 rounded-[1.35rem] border border-[#60A5FA]/20" />
              <div className="absolute -top-12 -right-12 h-44 w-44 rounded-full bg-[#3B82F6]/15 blur-3xl" />
              <div className="absolute -bottom-16 -left-10 h-48 w-48 rounded-full bg-[#800020]/20 blur-3xl" />
              <img
                src={heroArtwork}
                alt=""
                className="absolute inset-0 h-full w-full object-contain opacity-85 [filter:hue-rotate(-48deg)_saturate(0.9)]"
              />
              <div className="relative flex h-32 w-32 items-center justify-center rounded-[2rem] border border-white/20 bg-[#100D12]/80 shadow-[0_18px_44px_-22px_rgba(0,0,0,0.9)] backdrop-blur-sm sm:h-36 sm:w-36">
                <span className="font-display bg-gradient-brand bg-clip-text text-6xl font-bold tracking-[-0.08em] text-transparent sm:text-7xl">
                  {PROFILE.initials}
                </span>
              </div>
              <span className="absolute top-5 left-5 rounded-lg border border-white/10 bg-[#100D12]/70 px-2.5 py-1 font-mono text-[10px] text-[#C4C4D0]">
                {'{ }'}
              </span>
              <span className="absolute right-5 bottom-5 rounded-lg border border-white/10 bg-[#100D12]/70 px-2.5 py-1 font-mono text-[10px] text-[#C4C4D0]">
                01 / build
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="font-mono text-[10px] tracking-[0.16em] text-[#60A5FA] uppercase">
                Current focus
              </span>
              <span className="rounded-full border border-[#800020]/40 bg-[#800020]/15 px-3 py-1 font-mono text-[10px] tracking-wide text-[#D8A4B3]">
                Student · Developer
              </span>
            </div>
            <h2 className="font-display mt-3 text-xl leading-snug font-semibold text-white sm:text-2xl">
              Learning the craft of building useful software.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#C4C4D0]">
              Growing my foundations in programming and computer science while exploring how thoughtful technology can solve practical problems.
            </p>

            <div className="my-6 h-px bg-white/10" />
            <div>
              <p className="font-mono text-[10px] tracking-[0.14em] text-[#9995A2] uppercase">
                Education
              </p>
              <p className="mt-1 text-sm font-medium text-white">
                {PROFILE.education.year}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#C4C4D0]">
                {PROFILE.education.program}
              </p>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}
