import { Code2, Database, LayoutDashboard } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

const HIGHLIGHT_ICONS = [Code2, Database, LayoutDashboard];

export default function About() {
  return (
    <section id="about">
      <div className="wrap">
        <div className="eyebrow rv">About Me</div>
        <h2 className="sh rv">
          Clean code, <span className="grad">scalable architecture</span>
        </h2>

        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
          <div className="glass rv p-7 sm:p-8">
            <p className="m-0 text-base leading-relaxed text-[var(--mut)] sm:text-lg">
              {PORTFOLIO_DATA.about.summary}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {[
                'MERN Stack',
                'React.js & TypeScript',
                'Node.js & REST APIs',
                'Firebase Auth & Firestore',
                'MongoDB',
                'Dashboards & Ticketing',
              ].map((tag) => (
                <span className="chip" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="grid gap-4">
            {PORTFOLIO_DATA.about.highlights.map((item, idx) => {
              const Icon = HIGHLIGHT_ICONS[idx] || Code2;
              return (
                <div className="glass rv flex items-start gap-4 p-5" key={item.title}>
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[image:var(--g)] text-white shadow-md">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold">{item.title}</h3>
                    <p className="mt-1 text-sm text-[var(--mut)]">{item.subtitle}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
