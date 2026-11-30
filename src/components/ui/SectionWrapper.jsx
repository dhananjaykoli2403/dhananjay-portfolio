export function SectionWrapper({
  id,
  children,
  className = '',
  containerClassName = '',
}) {
  return (
    <section
      id={id}
      className={`scroll-mt-24 px-5 py-14 sm:px-8 sm:py-16 lg:px-10 lg:py-20 ${className}`}
    >
      <div
        className={`mx-auto w-full max-w-6xl ${containerClassName}`}
      >
        {children}
      </div>
    </section>
  );
}
