import { useState } from 'react';
import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { useScrollProgress } from '../hooks/useScrollProgress';

export default function Navbar({ activeSection, theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const progress = useScrollProgress();

  return (
    <header
      className="fixed inset-x-0 top-0 z-40 border-b border-[var(--bd)] backdrop-blur-xl transition-colors"
      style={{
        background: 'var(--header-bg)',
        paddingTop: 'env(safe-area-inset-top, 0px)',
      }}
    >
      <div
        aria-hidden="true"
        className="h-[2.5px] bg-[image:var(--g)] transition-[width] duration-150"
        style={{ width: `${progress}%` }}
      />

      <div className="wrap">
        <nav className="flex h-[68px] items-center justify-between gap-4" aria-label="Main">
          <a
            href="#home"
            className="flex items-center gap-2.5 font-semibold tracking-tight"
            aria-label={`${PORTFOLIO_DATA.name.full} – Home`}
          >
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-[image:var(--g)] font-bold text-white shadow-md">
              {PORTFOLIO_DATA.name.initials}
            </span>
            <span className="hidden text-sm font-semibold sm:inline">
              {PORTFOLIO_DATA.name.full}
            </span>
          </a>

          <div className="hidden items-center gap-1 lg:flex">
            {PORTFOLIO_DATA.navLinks.map((link) => {
              const isActive = activeSection === link.href.slice(1);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`rounded-full px-3.5 py-2 text-sm font-medium transition ${
                    isActive
                      ? 'bg-[rgba(79,140,255,0.16)] text-[var(--a)]'
                      : 'text-[var(--mut)] hover:bg-[var(--card)] hover:text-[var(--tx)]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </div>

          <div className="hidden items-center gap-2.5 lg:flex">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              className="grid h-10 w-10 place-items-center rounded-full border border-[var(--bd)] bg-[var(--card)] text-[var(--tx)] transition hover:border-[var(--bd-strong)]"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <a
              href={PORTFOLIO_DATA.resumeUrl}
              download={PORTFOLIO_DATA.resumeFileName}
              className="btn p !px-4 !py-2 text-sm"
            >
              <Download className="h-4 w-4" />
              Download Resume
            </a>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              className="grid h-10 w-10 place-items-center rounded-xl border border-[var(--bd)] bg-[var(--card)] text-[var(--tx)]"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <button
              type="button"
              className="grid h-10 w-10 place-items-center rounded-xl border border-[var(--bd)] bg-[var(--card)] text-[var(--tx)]"
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        {menuOpen && (
          <div className="flex flex-col gap-1 border-t border-[var(--bd)] pb-5 pt-3 lg:hidden">
            {PORTFOLIO_DATA.navLinks.map((link) => {
              const isActive = activeSection === link.href.slice(1);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={`rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                    isActive
                      ? 'bg-[rgba(79,140,255,0.16)] text-[var(--a)]'
                      : 'text-[var(--mut)] hover:bg-[var(--card)] hover:text-[var(--tx)]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <a
              href={PORTFOLIO_DATA.resumeUrl}
              download={PORTFOLIO_DATA.resumeFileName}
              onClick={() => setMenuOpen(false)}
              className="btn p mt-2 w-full"
            >
              <Download className="h-4 w-4" />
              Download Resume
            </a>
          </div>
        )}
      </div>
    </header>
  );
}
