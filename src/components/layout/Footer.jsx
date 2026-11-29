import { BriefcaseBusiness, GitFork, Mail } from 'lucide-react';
import { PROFILE, SOCIAL_LINKS } from '../../data/portfolio';

const SOCIAL_ICONS = { BriefcaseBusiness, GitFork, Mail };

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.08] bg-[#100D12]/90 px-6 py-8 sm:px-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <span className="bg-gradient-brand flex h-9 w-9 shrink-0 items-center justify-center rounded-xl font-mono text-sm font-semibold text-white shadow-[0_8px_24px_-16px_rgba(59,130,246,0.55)]">
            {PROFILE.initials}
          </span>
          <div>
            <p className="text-sm font-semibold text-white">{PROFILE.name}</p>
            <p className="mt-1 text-xs text-[#9995A2]">
              Building, Learning &amp; Growing.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {SOCIAL_LINKS.map((link) => {
            const Icon = SOCIAL_ICONS[link.icon];
            const external = link.href.startsWith('https://');
            return (
              <a
                key={link.label}
                href={link.href}
                target={external ? '_blank' : undefined}
                rel={external ? 'noreferrer' : undefined}
                aria-label={link.label}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-[#C4C4D0] transition-colors hover:border-[#60A5FA]/35 hover:bg-[#3B82F6]/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA]"
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
              </a>
            );
          })}
        </div>

        <p className="font-mono text-[10px] text-[#9995A2] sm:text-right">
          © {year} {PROFILE.name}
        </p>
      </div>
    </footer>
  );
}
