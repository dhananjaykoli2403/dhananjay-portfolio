import { useEffect, useState } from 'react';
import { motion, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { useDocumentScrollProgress } from '../../hooks/useDocumentScrollProgress';

const SECTION_THEMES = {
  home: { base: '#050816', glow: '#2563eb', accent: '#00e5ff' },
  about: { base: '#100819', glow: '#8b5cf6', accent: '#ec4899' },
  skills: { base: '#061523', glow: '#0ea5e9', accent: '#14b8a6' },
  learning: { base: '#07171b', glow: '#0891b2', accent: '#34d399' },
  experience: { base: '#0a1022', glow: '#3b82f6', accent: '#818cf8' },
  projects: { base: '#190b0d', glow: '#f97316', accent: '#fb7185' },
  achievements: { base: '#06150f', glow: '#10b981', accent: '#34d399' },
  education: { base: '#09101e', glow: '#4f46e5', accent: '#38bdf8' },
  contact: { base: '#0a071b', glow: '#6d28d9', accent: '#d946ef' },
};

const SECTION_IDS = Object.keys(SECTION_THEMES);

function initialTrack() {
  const lastIndex = Math.max(1, SECTION_IDS.length - 1);
  return SECTION_IDS.reduce((track, id, index) => {
    const theme = SECTION_THEMES[id];
    track.offsets.push(index / lastIndex);
    track.base.push(theme.base);
    track.glow.push(theme.glow);
    track.accent.push(theme.accent);
    return track;
  }, { offsets: [], base: [], glow: [], accent: [] });
}

export function ScrollAtmosphere() {
  const scrollYProgress = useDocumentScrollProgress();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 80, damping: 28, mass: 0.32 });
  const reduceMotion = useReducedMotion();
  const backgroundProgress = reduceMotion ? scrollYProgress : smoothProgress;
  const [track, setTrack] = useState(initialTrack);

  useEffect(() => {
    const measureSections = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const entries = SECTION_IDS
        .map((id) => ({ id, element: document.getElementById(id), theme: SECTION_THEMES[id] }))
        .filter((entry) => entry.element);

      if (entries.length < 2) return;

      const measured = entries.map(({ element, theme }) => ({
        offset: Math.max(0, Math.min(1, (element.getBoundingClientRect().top + window.scrollY) / maxScroll)),
        theme,
      }));

      const nextTrack = measured.reduce((result, entry) => {
        const lastOffset = result.offsets.at(-1);
        const offset = lastOffset === undefined
          ? entry.offset
          : Math.max(entry.offset, lastOffset + 0.0001);
        result.offsets.push(Math.min(1, offset));
        result.base.push(entry.theme.base);
        result.glow.push(entry.theme.glow);
        result.accent.push(entry.theme.accent);
        return result;
      }, { offsets: [], base: [], glow: [], accent: [] });

      setTrack(nextTrack);
    };

    measureSections();
    window.addEventListener('resize', measureSections, { passive: true });
    const resizeObserver = typeof ResizeObserver === 'undefined'
      ? null
      : new ResizeObserver(measureSections);
    resizeObserver?.observe(document.body);

    return () => {
      window.removeEventListener('resize', measureSections);
      resizeObserver?.disconnect();
    };
  }, []);

  const baseColor = useTransform(backgroundProgress, track.offsets, track.base);
  const glowColor = useTransform(backgroundProgress, track.offsets, track.glow);
  const accentColor = useTransform(backgroundProgress, track.offsets, track.accent);
  const drift = useTransform(backgroundProgress, [0, 1], reduceMotion ? ['0%', '0%'] : ['-3%', '5%']);

  return (
    <motion.div
      className="scroll-atmosphere"
      aria-hidden="true"
      style={{
        '--atmosphere-base': baseColor,
        '--atmosphere-glow': glowColor,
        '--atmosphere-accent': accentColor,
        '--atmosphere-drift': drift,
      }}
    />
  );
}
