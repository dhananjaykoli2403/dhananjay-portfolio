import { useEffect, useState } from 'react';

/**
 * Tracks vertical scroll progress (0..1) and whether the viewport has scrolled
 * past a given threshold.
 */
export function useScrollProgress(threshold = 24) {
  const [scrollState, setScrollState] = useState({
    progress: 0,
    isScrolled: false,
  });

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(scrollTop / docHeight, 1) : 0;

      setScrollState({
        progress,
        isScrolled: scrollTop > threshold,
      });
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [threshold]);

  return scrollState;
}
