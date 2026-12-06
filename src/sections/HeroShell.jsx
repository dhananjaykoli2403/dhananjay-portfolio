import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Download } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { GradientButton } from '../components/ui/GradientButton';
import { GlassCard } from '../components/ui/GlassCard';
import { BrandIcon } from '../components/ui/BrandIcon';

const socialLinks = [
  { label: 'GitHub', href: PROFILE.contact.github, icon: 'Github' },
  { label: 'LinkedIn', href: PROFILE.contact.linkedin, icon: 'Linkedin' },
];

export function HeroShell() {
  const reduceMotion = useReducedMotion();

  const handlePortraitMove = (event) => {
    if (reduceMotion || event.pointerType !== 'mouse') return;

    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    event.currentTarget.style.setProperty('--portrait-rotate-x', `${((0.5 - y) * 8).toFixed(2)}deg`);
    event.currentTarget.style.setProperty('--portrait-rotate-y', `${((x - 0.5) * 8).toFixed(2)}deg`);
  };

  const resetPortrait = (event) => {
    event.currentTarget.style.setProperty('--portrait-rotate-x', '0deg');
    event.currentTarget.style.setProperty('--portrait-rotate-y', '0deg');
  };

  return (
    <section id="home" className="hero-section scroll-mt-20 px-5 py-14 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[minmax(0,1.25fr)_minmax(300px,0.75fr)] lg:gap-16">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="min-w-0"
        >
          <p className="hero-eyebrow inline-flex items-center gap-3 text-xs font-semibold tracking-[0.19em] text-[#9dbaff] uppercase sm:text-sm">
            <span className="hero-eyebrow-line" aria-hidden="true" />
            Computer Science &amp; Business Systems Student
          </p>
          <p className="mt-8 text-base font-medium text-[#C4C4D0] sm:text-lg">Hi, I&apos;m</p>
          <h1 className="font-display mt-3 max-w-4xl text-[2.85rem] leading-[1.02] font-bold tracking-[-0.055em] text-white sm:text-6xl lg:text-[4.5rem] xl:text-[5.1rem]">
            Dhananjay
            <span className="hero-name-accent block">Uttam Koli</span>
          </h1>

          <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-base font-medium leading-relaxed sm:text-lg">
            <span className="text-white">Aspiring Developer</span>
            <span className="hidden h-1 w-1 rounded-full bg-[#60A5FA] sm:block" aria-hidden="true" />
            <span className="text-[#9A9CA9]">Second-year engineering student</span>
          </div>
          <p className="mt-5 max-w-xl text-base leading-8 text-[#C4C4D0] sm:text-[1.05rem]">
            I&apos;m a second-year engineering student passionate about software development, technology, problem-solving, and building practical digital solutions.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <GradientButton href="#projects" variant="primary">
              View My Projects
              <ArrowDown className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5" aria-hidden="true" />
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
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-4 text-sm font-semibold text-[#C4C4D0] transition-colors hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA]"
            >
              Let&apos;s Connect
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="hero-social-row mt-9 flex flex-wrap items-center gap-3">
            <span className="mr-1 text-xs font-medium tracking-wide text-[#9A9CA9]">FIND ME</span>
            {socialLinks.map(({ label, href, icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="hero-social-link inline-flex items-center gap-2 rounded-lg px-2.5 py-2 text-sm font-medium text-[#C4C4D0] transition-colors hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA]"
              >
                <BrandIcon name={icon} className="h-4 w-4" />
                {label}
                <ArrowUpRight className="h-3 w-3 text-[#777c8b]" aria-hidden="true" />
              </a>
            ))}
          </div>
        </motion.div>

        <motion.aside
          initial={reduceMotion ? false : { opacity: 0, scale: 0.97, y: 14 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.7, delay: reduceMotion ? 0 : 0.12, ease: [0.22, 1, 0.36, 1] }}
          aria-label="Dhananjay Koli profile presentation"
          className="mx-auto w-full max-w-[390px] lg:max-w-[410px]"
        >
          <GlassCard className="portrait-card overflow-hidden rounded-[2rem] p-3 sm:p-4" tilt={false}>
            <div
              className="profile-stage relative flex aspect-[4/4.7] items-center justify-center overflow-hidden rounded-[1.5rem] border border-white/[0.08] p-7 sm:p-8"
              onPointerMove={handlePortraitMove}
              onPointerLeave={resetPortrait}
            >
              <div className="portrait-glow portrait-glow-blue" aria-hidden="true" />
              <div className="portrait-glow portrait-glow-maroon" aria-hidden="true" />
              <div className="profile-frame-outline" aria-hidden="true" />
              <div className="profile-frame-outline profile-frame-outline-accent" aria-hidden="true" />
              <div className="portrait-corner portrait-corner-top" aria-hidden="true" />
              <div className="portrait-corner portrait-corner-bottom" aria-hidden="true" />

              <div className="profile-float relative z-10 flex h-full w-full items-center justify-center overflow-hidden rounded-[1.35rem] border border-white/10 bg-[#101116]/65">
                {PROFILE.photo ? (
                  <img
                    src={PROFILE.photo}
                    alt={PROFILE.name}
                    className="h-full w-full object-cover object-center"
                  />
                ) : (
                  <div className="profile-monogram relative flex h-full w-full items-center justify-center">
                    <span className="font-display relative z-10 select-none text-[9rem] leading-none font-semibold tracking-[-0.1em] text-white sm:text-[11rem]" aria-hidden="true">
                      {PROFILE.initials}
                    </span>
                    <span className="portrait-monogram-caption absolute bottom-7 left-7 text-[0.65rem] font-semibold tracking-[0.25em] text-[#c4c4d0] uppercase">
                      {PROFILE.shortName}
                    </span>
                  </div>
                )}
              </div>

              <span className="portrait-index absolute top-5 right-5 z-20 text-[0.65rem] font-semibold tracking-[0.22em] text-white/65">CSBS / 02</span>
            </div>
            <div className="flex items-end justify-between gap-4 px-4 py-5 sm:px-5">
              <div className="min-w-0">
                <p className="font-display truncate text-base font-semibold text-white sm:text-lg">{PROFILE.name}</p>
                <p className="mt-1 text-xs leading-relaxed text-[#9A9CA9] sm:text-sm">SY B.Tech · Aspiring Developer</p>
              </div>
              <span className="mb-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 text-[#60A5FA]" aria-hidden="true">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>
          </GlassCard>
        </motion.aside>
      </div>
    </section>
  );
}
