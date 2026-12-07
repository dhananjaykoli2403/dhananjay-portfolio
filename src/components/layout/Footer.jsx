import { Mail } from 'lucide-react';
import { PROFILE, SOCIAL_LINKS } from '../../data/portfolio';
import { BrandIcon } from '../ui/BrandIcon';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.08] bg-[#070b18] px-5 py-7 sm:px-8 lg:px-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <a href="#home" className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-brand text-sm font-bold text-white">
            {PROFILE.initials}
          </span>
          <span>
            <span className="block text-sm font-semibold text-white">{PROFILE.name}</span>
            <span className="mt-0.5 block text-xs text-[#9A9CA9]">Aspiring Full Stack Developer</span>
          </span>
        </a>

        <div className="flex items-center gap-2">
          {SOCIAL_LINKS.map((link) => {
            const Icon = link.icon === 'Mail' ? Mail : null;
            const external = link.href.startsWith('https://');
            return (
              <a
                key={link.label}
                href={link.href}
                target={external ? '_blank' : undefined}
                rel={external ? 'noreferrer' : undefined}
                aria-label={link.label}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-[#C4C4D0] transition-colors hover:border-[#60A5FA]/40 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA]"
              >
                {Icon ? <Icon className="h-4 w-4" aria-hidden="true" /> : <BrandIcon name={link.icon} className="h-4 w-4" />}
              </a>
            );
          })}
        </div>

        <p className="text-xs text-[#9A9CA9] sm:text-right">
          &copy; {year} {PROFILE.name}
        </p>
      </div>
    </footer>
  );
}
