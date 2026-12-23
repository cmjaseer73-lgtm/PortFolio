import { ArrowUp, Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[var(--bd)] bg-[var(--bg2)] py-12">
      <div className="wrap">
        <div className="flex flex-wrap items-center justify-between gap-8">
          <div>
            <div className="mb-3 grid h-10 w-10 place-items-center rounded-xl bg-[image:var(--g)] font-bold text-white">
              {PORTFOLIO_DATA.name.initials}
            </div>
            <div className="font-semibold">{PORTFOLIO_DATA.name.full}</div>
            <div className="text-sm text-[var(--mut)]">{PORTFOLIO_DATA.name.role}</div>
          </div>

          <nav className="flex flex-wrap gap-5 text-sm text-[var(--mut)]" aria-label="Footer">
            {PORTFOLIO_DATA.navLinks
              .filter((link) => link.href !== '#home')
              .map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="transition hover:text-[var(--tx)]"
                >
                  {link.label}
                </a>
              ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={PORTFOLIO_DATA.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="grid h-10 w-10 place-items-center rounded-full border border-[var(--bd)] bg-[var(--card)] text-[var(--mut)] transition hover:border-[var(--bd-strong)] hover:text-[var(--tx)]"
            >
              <GithubIcon className="h-4 w-4" />
            </a>
            <a
              href={PORTFOLIO_DATA.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="grid h-10 w-10 place-items-center rounded-full border border-[var(--bd)] bg-[var(--card)] text-[var(--mut)] transition hover:border-[var(--bd-strong)] hover:text-[var(--tx)]"
            >
              <LinkedinIcon className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${PORTFOLIO_DATA.email}`}
              aria-label="Email"
              className="grid h-10 w-10 place-items-center rounded-full border border-[var(--bd)] bg-[var(--card)] text-[var(--mut)] transition hover:border-[var(--bd-strong)] hover:text-[var(--tx)]"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--bd)] pt-6 text-xs text-[var(--mut)]">
          <span>
            © {new Date().getFullYear()} {PORTFOLIO_DATA.name.full}. All rights reserved.
          </span>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="grid h-10 w-10 place-items-center rounded-full border border-[var(--bd)] bg-[var(--card)] text-[var(--tx)] transition hover:border-[var(--bd-strong)] hover:bg-[image:var(--g)] hover:text-white"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
