import {
  ArrowRight,
  Briefcase,
  Download,
  Eye,
  Layers,
  Mail,
  MapPin,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { useTypedText } from '../hooks/useTypedText';
import profileImage from '../assets/Muhammed Jaseer C M.png';

export default function Hero({ onOpenResume }) {
  const typedText = useTypedText(PORTFOLIO_DATA.titles);

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pb-16 pt-28"
    >
      <div className="orb o1" />
      <div className="orb o2" />
      <div className="grid-bg" />

      <div className="wrap relative z-10 w-full">
        <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="text-center lg:text-left">
            <div className="mb-5 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-semibold text-emerald-400">
                <span className="dot" />
                {PORTFOLIO_DATA.availability}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--bd)] bg-[var(--card)] px-3.5 py-1.5 text-xs font-medium text-[var(--mut)]">
                <MapPin className="h-3.5 w-3.5 text-[var(--a)]" />
                {PORTFOLIO_DATA.location}
              </span>
            </div>

            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              {PORTFOLIO_DATA.name.first}
              <br />
              <span className="grad">{PORTFOLIO_DATA.name.last}</span>
            </h1>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <span className="rounded-lg border border-[var(--bd)] bg-[var(--card)] px-3 py-1 text-sm font-semibold text-[var(--tx)]">
                {PORTFOLIO_DATA.name.role}
              </span>
              <span
                className="typed text-base font-medium text-[var(--a)] sm:text-lg"
                aria-label={PORTFOLIO_DATA.name.role}
              >
                {typedText}
              </span>
            </div>

            <p className="mx-auto mt-5 max-w-xl text-base text-[var(--mut)] sm:text-lg lg:mx-0">
              {PORTFOLIO_DATA.intro}
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <a className="btn p" href="#projects">
                View Projects
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                className="btn"
                href={PORTFOLIO_DATA.resumeUrl}
                download={PORTFOLIO_DATA.resumeFileName}
              >
                <Download className="h-4 w-4" />
                Download Resume
              </a>
              <button type="button" className="btn" onClick={onOpenResume}>
                <Eye className="h-4 w-4" />
                Preview Resume
              </button>
              <a className="btn" href="#contact">
                <Mail className="h-4 w-4" />
                Contact Me
              </a>
            </div>

            <div className="mt-6 flex items-center justify-center gap-3 lg:justify-start">
              <a
                href={PORTFOLIO_DATA.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--bd)] bg-[var(--card)] px-4 py-2 text-sm font-medium text-[var(--mut)] transition hover:border-[var(--bd-strong)] hover:text-[var(--tx)]"
              >
                <GithubIcon className="h-4 w-4" />
                GitHub
              </a>
              <a
                href={PORTFOLIO_DATA.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--bd)] bg-[var(--card)] px-4 py-2 text-sm font-medium text-[var(--mut)] transition hover:border-[var(--bd-strong)] hover:text-[var(--tx)]"
              >
                <LinkedinIcon className="h-4 w-4" />
                LinkedIn
              </a>
            </div>
          </div>

          <div className="order-first lg:order-none">
            <div className="avatar group">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-6 rounded-full bg-gradient-to-tr from-[#4f8cff]/30 to-[#8b5cf6]/30 blur-2xl opacity-75 transition-opacity duration-500 group-hover:opacity-100"
              />
              <div className="in shadow-[0_20px_60px_-15px_rgba(79,140,255,0.45)]">
                <img
                  src={profileImage}
                  alt={PORTFOLIO_DATA.name.full}
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Compact Recruiter Snapshot */}
        <div className="glass mt-14 grid gap-4 p-5 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex items-start gap-3">
            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[rgba(79,140,255,0.14)] text-[var(--a)]">
              <Briefcase className="h-4 w-4" />
            </div>
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-[var(--mut)]">
                Current Role
              </div>
              <div className="mt-0.5 text-sm font-semibold">Full Stack Developer</div>
              <div className="text-xs text-[var(--mut)]">Coperor Creatives, Calicut</div>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[rgba(139,92,246,0.14)] text-[var(--b)]">
              <Layers className="h-4 w-4" />
            </div>
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-[var(--mut)]">
                Main Stack
              </div>
              <div className="mt-0.5 text-sm font-semibold">{PORTFOLIO_DATA.mainStack}</div>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[rgba(79,140,255,0.14)] text-[var(--a)]">
              <MapPin className="h-4 w-4" />
            </div>
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-[var(--mut)]">
                Location
              </div>
              <div className="mt-0.5 text-sm font-semibold">{PORTFOLIO_DATA.location}</div>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-emerald-500/15 text-emerald-400">
              <span className="dot" />
            </div>
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-[var(--mut)]">
                Availability
              </div>
              <div className="mt-0.5 text-sm font-semibold">{PORTFOLIO_DATA.availability}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
