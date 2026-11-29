/**
 * Layered charcoal base with restrained maroon and blue ambient light.
 */
export function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#100D12]"
    >
      <div className="bg-grid-pattern absolute inset-0 opacity-55 [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_82%)]" />

      <div
        className="absolute -top-28 -left-28 h-[360px] w-[360px] rounded-full opacity-[0.3] blur-[85px] sm:-top-44 sm:-left-36 sm:h-[520px] sm:w-[520px] sm:blur-[110px]"
        style={{
          background:
            'radial-gradient(circle, rgba(59,130,246,0.26) 0%, rgba(29,38,61,0.16) 48%, transparent 76%)',
        }}
      />

      <div
        className="absolute top-20 -right-32 h-[350px] w-[350px] rounded-full opacity-[0.26] blur-[88px] sm:-right-44 sm:h-[500px] sm:w-[500px] sm:blur-[112px]"
        style={{
          background:
            'radial-gradient(circle, rgba(128,0,32,0.34) 0%, rgba(74,0,31,0.16) 52%, transparent 76%)',
        }}
      />

      <div
        className="absolute -bottom-64 left-[45%] h-[420px] w-[620px] -translate-x-1/2 rounded-full opacity-[0.16] blur-[100px] sm:h-[520px] sm:w-[760px] sm:blur-[125px]"
        style={{
          background:
            'linear-gradient(120deg, rgba(74,0,31,0.36) 0%, rgba(29,38,61,0.24) 100%)',
        }}
      />
    </div>
  );
}
