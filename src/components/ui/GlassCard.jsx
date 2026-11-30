export function GlassCard({
  children,
  className = '',
  hover = true,
  tilt = true,
  ...props
}) {
  const handlePointerMove = (event) => {
    if (!tilt || event.pointerType !== 'mouse') return;

    const card = event.currentTarget;
    const bounds = card.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    const rotateX = (0.5 - y) * 5;
    const rotateY = (x - 0.5) * 5;

    card.style.setProperty('--tilt-x', `${rotateY.toFixed(2)}deg`);
    card.style.setProperty('--tilt-y', `${rotateX.toFixed(2)}deg`);
    card.style.setProperty('--pointer-x', `${(x * 100).toFixed(1)}%`);
    card.style.setProperty('--pointer-y', `${(y * 100).toFixed(1)}%`);
  };

  const resetPointer = (event) => {
    const card = event.currentTarget;
    card.style.setProperty('--tilt-x', '0deg');
    card.style.setProperty('--tilt-y', '0deg');
    card.style.setProperty('--pointer-x', '50%');
    card.style.setProperty('--pointer-y', '50%');
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
      className={`portfolio-card rounded-2xl ${hover ? 'portfolio-card-hover' : ''} ${tilt ? 'portfolio-card-tilt' : ''} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
