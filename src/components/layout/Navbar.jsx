import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../../data/portfolio';
import { useActiveSection } from '../../hooks/useActiveSection';

const SECTION_IDS = NAV_LINKS.map((link) => link.id);

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const activeSection = useActiveSection(SECTION_IDS, 'home');
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const updateScrolled = () => setIsScrolled(window.scrollY > 16);
    updateScrolled();
    window.addEventListener('scroll', updateScrolled, { passive: true });
    return () => window.removeEventListener('scroll', updateScrolled);
  }, []);

  const closeMenu = () => setMobileOpen(false);

  return (
    <header
      className={`sticky inset-x-0 top-0 z-50 border-b transition-[background-color,backdrop-filter,border-color,box-shadow] duration-300 ${
        isScrolled
          ? 'border-white/[0.09] bg-[#080c1b]/92 shadow-[0_12px_32px_-26px_rgba(0,0,0,0.9)] backdrop-blur-xl'
          : 'border-white/[0.04] bg-[#050816]/70 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex h-[4.5rem] max-w-6xl items-center justify-between px-5 sm:px-8 lg:px-10">
        <a
          href="#home"
          onClick={closeMenu}
          className="flex items-center gap-3 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA]"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-brand text-sm font-bold text-white">
            {PROFILE.initials}
          </span>
          <span className="font-display text-sm font-semibold tracking-tight text-white sm:text-base">
            {PROFILE.shortName}
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-0 xl:gap-0.5 lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                aria-current={isActive ? 'location' : undefined}
                className={`brand-underline relative rounded-lg px-2 py-2 text-[0.7rem] font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA] xl:px-2.5 xl:text-xs ${
                  isActive ? 'text-white' : 'text-[#C4C4D0] hover:text-white'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="active-nav-indicator"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute right-3 bottom-1 left-3 h-px rounded-full bg-gradient-brand"
                    aria-hidden="true"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <button
          type="button"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMobileOpen((open) => !open)}
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-[#0c1224] text-white transition-colors hover:border-[#00E5FF]/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF] lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <motion.div
        className="scroll-progress-indicator"
        style={{ scaleX: scrollYProgress }}
        aria-hidden="true"
      />

      <AnimatePresence initial={false}>
        {mobileOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={reduceMotion ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: reduceMotion ? 0 : 0.2, ease: 'easeOut' }}
            className="nav-panel mx-4 mb-3 rounded-2xl p-2 shadow-xl sm:mx-8 lg:hidden"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={closeMenu}
                  className={`block rounded-xl px-4 py-3 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA] ${
                    isActive
                      ? 'bg-white/[0.07] text-white'
                      : 'text-[#C4C4D0] hover:bg-white/[0.04] hover:text-white'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
