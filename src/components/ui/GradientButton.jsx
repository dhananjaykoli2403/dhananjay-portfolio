import { useReducedMotion } from 'framer-motion';

export function GradientButton({
  children,
  variant = 'primary',
  href,
  className = '',
  onClick,
  ...props
}) {
  const reduceMotion = useReducedMotion();

  const moveButton = (event) => {
    if (reduceMotion || event.pointerType !== 'mouse') return;

    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    event.currentTarget.style.setProperty('--mag-x', `${(x * 5).toFixed(2)}px`);
    event.currentTarget.style.setProperty('--mag-y', `${(y * 5).toFixed(2)}px`);
  };

  const resetButton = (event) => {
    event.currentTarget.style.setProperty('--mag-x', '0px');
    event.currentTarget.style.setProperty('--mag-y', '0px');
  };

  const baseClasses =
    'cta-button group inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA] focus-visible:ring-offset-2 focus-visible:ring-offset-[#101116]';

  const variantClasses =
    variant === 'primary'
      ? 'cta-button-primary shadow-[0_8px_24px_-16px_rgba(59,130,246,0.8)]'
      : 'cta-button-secondary';

  const classNameCombined = `${baseClasses} ${variantClasses} ${className}`;

  if (href) {
    return (
      <a
        href={href}
        onClick={onClick}
        onPointerMove={moveButton}
        onPointerLeave={resetButton}
        className={classNameCombined}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      onPointerMove={moveButton}
      onPointerLeave={resetButton}
      className={classNameCombined}
      {...props}
    >
      {children}
    </button>
  );
}
