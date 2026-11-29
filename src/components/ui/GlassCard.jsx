import { motion } from 'framer-motion';

/**
 * Reusable solid-surface card with a restrained blue hover border.
 */
export function GlassCard({
  children,
  className = '',
  hover = true,
  ...props
}) {
  return (
    <motion.div
      whileHover={hover ? { y: -2, transition: { duration: 0.22 } } : undefined}
      className={`glass-card relative rounded-2xl transition-colors duration-300 hover:border-[#60A5FA]/35 ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
}
