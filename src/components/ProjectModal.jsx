import { useEffect } from 'react';
import { CheckCircle2, ExternalLink, Sparkles, Target, X } from 'lucide-react';
import { GithubIcon } from './SocialIcons';
import ProjectScreenshot from './ProjectScreenshot';

export default function ProjectModal({ project, index, onClose }) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} details`}
      onClick={onClose}
    >
      <div
        className="glass max-h-[90vh] w-full max-w-3xl overflow-y-auto bg-[var(--bg2)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[var(--bd)] bg-[var(--bg2)]/95 px-6 py-4 backdrop-blur-md">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-[var(--a)]">
              {project.category}
            </span>
            <h3 className="text-xl font-bold">{project.title}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="grid h-9 w-9 place-items-center rounded-full border border-[var(--bd)] bg-[var(--card)] text-[var(--tx)] transition hover:border-[var(--bd-strong)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-6 p-6">
          <div className="aspect-[16/9] overflow-hidden rounded-xl border border-[var(--bd)] bg-[var(--bg)]">
            {project.image ? (
              <img
                src={project.image}
                alt={project.title}
                className="h-full w-full object-cover object-top"
              />
            ) : (
              <ProjectScreenshot kind={project.kind} index={index} />
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span className="chip" key={tech}>
                {tech}
              </span>
            ))}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-[var(--bd)] bg-[var(--card)] p-4">
              <div className="mb-1.5 flex items-center gap-2 text-sm font-semibold text-[var(--a)]">
                <Sparkles className="h-4 w-4" />
                Project Overview
              </div>
              <p className="m-0 text-sm text-[var(--mut)]">{project.overview}</p>
            </div>

            <div className="rounded-xl border border-[var(--bd)] bg-[var(--card)] p-4">
              <div className="mb-1.5 flex items-center gap-2 text-sm font-semibold text-[var(--b)]">
                <Target className="h-4 w-4" />
                Problem Solved
              </div>
              <p className="m-0 text-sm text-[var(--mut)]">{project.problemSolved}</p>
            </div>
          </div>

          <div>
            <h4 className="mb-2.5 text-sm font-semibold uppercase tracking-wider text-[var(--mut)]">
              Main Features
            </h4>
            <ul className="m-0 list-disc space-y-1.5 pl-5 text-sm text-[var(--tx)]">
              {project.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>

          {project.highlights && project.highlights.length > 0 && (
            <div>
              <h4 className="mb-2.5 text-sm font-semibold uppercase tracking-wider text-[var(--mut)]">
                Development Highlights
              </h4>
              <div className="grid gap-2 sm:grid-cols-2">
                {project.highlights.map((hl) => (
                  <div
                    key={hl}
                    className="flex items-start gap-2 rounded-lg border border-[var(--bd)] bg-[var(--card)] p-3 text-sm"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <span>{hl}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3 border-t border-[var(--bd)] pt-4">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn"
              >
                <GithubIcon className="h-4 w-4" />
                GitHub Repository
              </a>
            )}
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="btn p"
              >
                <ExternalLink className="h-4 w-4" />
                Live Demo
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
