import { SectionWrapper } from '../components/ui/SectionWrapper';
import { GlassCard } from '../components/ui/GlassCard';

/**
 * Lightweight section anchor placeholder to validate navigation,
 * scroll-spy, and section spacing before building full sections.
 */
export function SectionPlaceholder({ id, eyebrow, title, description }) {
  return (
    <SectionWrapper id={id}>
      <GlassCard hover={false} className="p-8 sm:p-10">
        <span className="font-mono text-xs tracking-widest text-[#60A5FA] uppercase">
          {eyebrow}
        </span>
        <h2 className="font-display mt-2 text-2xl font-bold text-white sm:text-3xl">
          {title}
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#C4C4D0] sm:text-base">
          {description}
        </p>
      </GlassCard>
    </SectionWrapper>
  );
}
