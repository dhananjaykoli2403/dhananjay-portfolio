import { motion } from 'framer-motion';

/**
 * Standard section container providing consistent spacing, max-width,
 * and scroll-triggered reveal animation.
 */
export function SectionWrapper({
  id,
  children,
  className = '',
  containerClassName = '',
}) {
  return (
    <section
      id={id}
      className={`relative scroll-mt-24 px-6 py-16 sm:px-10 sm:py-20 md:py-24 ${className}`}
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className={`mx-auto w-full max-w-6xl ${containerClassName}`}
      >
        {children}
      </motion.div>
    </section>
  );
}
