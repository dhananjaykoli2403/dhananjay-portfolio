import { useEffect } from 'react';
import { useMotionValue } from 'framer-motion';

export function useDocumentScrollProgress() {
  const progress = useMotionValue(0);

  useEffect(() => {
    const updateProgress = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      progress.set(Math.min(1, Math.max(0, window.scrollY / maxScroll)));
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });

    const resizeObserver = typeof ResizeObserver === 'undefined'
      ? null
      : new ResizeObserver(updateProgress);
    resizeObserver?.observe(document.body);

    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
      resizeObserver?.disconnect();
    };
  }, [progress]);

  return progress;
}
