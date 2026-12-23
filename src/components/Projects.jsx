import { useMemo, useState } from 'react';
import { ExternalLink, Eye } from 'lucide-react';
import { GithubIcon } from './SocialIcons';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import ProjectScreenshot from './ProjectScreenshot';
import ProjectModal from './ProjectModal';

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filterOptions = useMemo(() => {
    const categories = Array.from(new Set(PORTFOLIO_DATA.projects.map((p) => p.category)));
    const techs = ['React.js', 'TypeScript', 'Node.js', 'Firebase'];
    return ['All', ...categories, ...techs];
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return PORTFOLIO_DATA.projects;
    return PORTFOLIO_DATA.projects.filter(
      (project) =>
        project.category === activeFilter || project.stack.includes(activeFilter)
    );
  }, [activeFilter]);

  return (
    <section id="projects">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="eyebrow rv">Projects Showcase</div>
            <h2 className="sh rv !mb-0">
              Featured <span className="grad">applications</span>
            </h2>
          </div>

          <div className="rv flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
            {filterOptions.map((option) => {
              const isSelected = activeFilter === option;
              return (
                <button
                  key={option}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(option)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    isSelected
                      ? 'bg-[image:var(--g)] text-white shadow-md'
                      : 'border border-[var(--bd)] bg-[var(--card)] text-[var(--mut)] hover:border-[var(--bd-strong)] hover:text-[var(--tx)]'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>

        <div className="rv mt-10 grid gap-6 md:grid-cols-2">
          {filteredProjects.map((project, index) => (
            <article
              className="glass group flex flex-col overflow-hidden"
              key={project.title}
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[var(--bg2)]">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <>
                    <ProjectScreenshot kind={project.kind} index={index} />
                    <span className="absolute right-3 top-3 rounded-full bg-black/60 px-2.5 py-1 text-[11px] font-medium text-slate-300">
                      Preview Diagram
                    </span>
                  </>
                )}
                <span className="absolute left-3 top-3 rounded-full border border-white/15 bg-black/60 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
                  {project.category}
                </span>
              </div>

              <div className="flex flex-1 flex-col gap-3 p-6">
                <div>
                  <h3 className="text-xl font-semibold">{project.title}</h3>
                  <p className="mt-1.5 text-sm text-[var(--mut)]">{project.shortDescription}</p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span className="chip text-xs" key={tech}>
                      {tech}
                    </span>
                  ))}
                </div>

                <ul className="m-0 flex-1 list-disc space-y-1 pl-5 text-sm text-[var(--mut)]">
                  {project.points.slice(0, 3).map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>

                <div className="mt-2 flex flex-wrap items-center gap-2.5 border-t border-[var(--bd)] pt-4">
                  <button
                    type="button"
                    onClick={() => setSelectedProject({ project, index })}
                    className="btn p !px-4 !py-2 text-xs"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    View Details
                  </button>
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn !px-3.5 !py-2 text-xs"
                    >
                      <GithubIcon className="h-3.5 w-3.5" />
                      GitHub
                    </a>
                  )}
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn !px-3.5 !py-2 text-xs"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject?.project || null}
        index={selectedProject?.index || 0}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
