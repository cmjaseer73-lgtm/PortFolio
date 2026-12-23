import { PORTFOLIO_DATA } from '../data/portfolioData';

function WorkLink({ url, label }) {
  if (url) {
    return (
      <a className="btn" href={url} target="_blank" rel="noopener noreferrer">
        {label}
      </a>
    );
  }

  return (
    <a className="btn" href="#" aria-disabled="true" title="Link not set yet">
      {label}
    </a>
  );
}

export default function Work() {
  return (
    <section id="work">
      <div className="wrap">
        <div className="eyebrow rv">Work</div>
        <h2 className="sh rv">
          Featured
        </h2>

        <div className="pj">
          {PORTFOLIO_DATA.works.map((work) =>
            
              <article className="glass rv" key={work.title}>
                <div className="pb">
                  <div className="flex items-center justify-between gap-2">
                    <h3>{work.title}</h3>
                    {work.badge && <span className="chip">{work.badge}</span>}
                  </div>
                  <div className="chips">
                    {work.stack.map((tech) => (
                      <span className="chip" key={tech}>
                        {tech}
                      </span>
                    ))}
                  </div>
                  <ul>
                    {work.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  <div className="row">
                    <WorkLink url={work.github} label="GitHub" />
                    <WorkLink url={work.demo} label="Live Demo ↗" />
                  </div>
                </div>
              </article>
            )
          }
        </div>
      </div>
    </section>
  );
}
