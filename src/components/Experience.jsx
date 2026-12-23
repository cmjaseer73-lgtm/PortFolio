import { Briefcase, Calendar } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export default function Experience() {
  return (
    <section id="experience">
      <div className="wrap">
        <div className="eyebrow rv">Professional Experience</div>
        <h2 className="sh rv">
          Where I’ve <span className="grad">contributed</span>
        </h2>

        <div className="tl">
          {PORTFOLIO_DATA.experience.map((item) => (
            <div className="ti rv" key={`${item.company}-${item.period}`}>
              <div className="glass p-6 sm:p-7">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="text-xl font-semibold">{item.role}</h3>
                    <div className="mt-1 flex items-center gap-2 text-sm font-semibold text-[var(--a)]">
                      <Briefcase className="h-4 w-4" />
                      <span>{item.company}</span>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--bd)] bg-[var(--card)] px-3 py-1 text-xs font-medium text-[var(--mut)]">
                    <Calendar className="h-3.5 w-3.5 text-[var(--a)]" />
                    {item.period}
                  </span>
                </div>

                {item.technologies && item.technologies.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {item.technologies.map((tech) => (
                      <span className="chip text-xs" key={tech}>
                        {tech}
                      </span>
                    ))}
                  </div>
                )}

                <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm text-[var(--mut)] sm:text-base">
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
