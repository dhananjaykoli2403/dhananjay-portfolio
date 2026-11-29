import { motion } from 'framer-motion';

/**
 * Reusable blue primary and maroon-accent secondary CTA button.
 */
export function GradientButton({
  children,
  variant = 'primary',
  href,
  className = '',
  onClick,
  ...props
}) {
  const baseClasses =
    'inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-medium tracking-wide transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA] focus-visible:ring-offset-2 focus-visible:ring-offset-[#100D12] cursor-pointer';

  const variantClasses =
    variant === 'primary'
      ? 'bg-[linear-gradient(135deg,#3B82F6,#2563EB)] text-white shadow-[0_12px_28px_-16px_rgba(59,130,246,0.72)] hover:shadow-[0_14px_30px_-14px_rgba(59,130,246,0.78)]'
      : 'border border-[#800020]/45 bg-[#17121B]/90 text-white/90 hover:border-[#60A5FA]/45 hover:bg-[#1B1720] hover:text-white';

  const Component = href ? motion.a : motion.button;

  return (
    <Component
      href={href}
      onClick={onClick}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`${baseClasses} ${variantClasses} ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
