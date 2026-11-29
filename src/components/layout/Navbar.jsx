import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../../data/portfolio';
import { useScrollProgress } from '../../hooks/useScrollProgress';
import { useActiveSection } from '../../hooks/useActiveSection';

const SECTION_IDS = NAV_LINKS.map((link) => link.id);

/**
 * Compact glass navigation with scroll progress indicator,
 * active section highlight, and responsive mobile drawer.
 */
export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { progress, isScrolled } = useScrollProgress(20);
  const activeSection = useActiveSection(SECTION_IDS, 'home');

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="fixed top-0 right-0 left-0 z-50">
      {/* Top scroll progress bar */}
      <div className="h-[2px] w-full bg-transparent">
        <div
          className="h-full bg-gradient-brand transition-all duration-150"
          style={{ width: `${progress * 100}%` }}
        />
      </div>

      <div className="mx-auto max-w-6xl px-4 pt-3 sm:px-6">
        <nav
          aria-label="Primary Navigation"
          className={`flex items-center justify-between rounded-2xl px-5 py-3 transition-all duration-300 ${
            isScrolled
              ? 'glass-panel shadow-[0_12px_34px_-18px_rgba(0,0,0,0.68)]'
              : 'border border-transparent bg-transparent'
          }`}
        >
          {/* Brand Monogram */}
          <a
            href="#home"
            className="group flex items-center gap-3 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA]"
          >
            <span className="bg-gradient-brand flex h-9 w-9 items-center justify-center rounded-xl font-mono text-sm font-semibold text-white shadow-[0_8px_24px_-14px_rgba(59,130,246,0.55)] transition-transform duration-300 group-hover:scale-105">
              {PROFILE.initials}
            </span>
            <span className="font-display hidden text-sm font-semibold tracking-wide text-white sm:inline-block">
              {PROFILE.shortName}
            </span>
          </a>

          {/* Desktop Links */}
          <ul className="hidden items-center gap-0.5 xl:flex">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                      className={`relative rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA] ${
                      isActive
                        ? 'text-white'
                        : 'text-[#C4C4D0] hover:text-[#60A5FA]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="navbar-active-pill"
                        transition={{
                          type: 'spring',
                          stiffness: 380,
                          damping: 32,
                        }}
                        className="bg-gradient-brand-soft absolute inset-0 -z-10 rounded-lg border border-[#60A5FA]/25"
                      />
                    )}
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="glass-panel flex h-10 w-10 items-center justify-center rounded-xl text-white transition-colors hover:border-[#60A5FA]/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA] xl:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="glass-panel mt-2 rounded-2xl p-4 xl:hidden"
            >
              <ul className="flex flex-col gap-1">
                {NAV_LINKS.map((link) => {
                  const isActive = activeSection === link.id;
                  return (
                    <li key={link.id}>
                      <a
                        href={`#${link.id}`}
                        onClick={handleNavClick}
                        className={`block rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                          isActive
                            ? 'bg-gradient-brand-soft border border-[#60A5FA]/25 text-white'
                            : 'text-[#C4C4D0] hover:bg-white/5 hover:text-[#60A5FA]'
                        }`}
                      >
                        {link.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
