import { Database, Layout, Server, Wrench } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

const CATEGORY_ICONS = {
  frontend: Layout,
  backend: Server,
  database: Database,
  tools: Wrench,
};

export default function Skills() {
  return (
    <section id="skills">
      <div className="wrap">
        <div className="eyebrow rv">Technical Skills</div>
        <h2 className="sh rv">
          Core <span className="grad">technologies &amp; tools</span>
        </h2>

        <div className="grid gap-5 sm:grid-cols-2">
          {PORTFOLIO_DATA.skills.map((group) => {
            const Icon = CATEGORY_ICONS[group.key] || Layout;
            return (
              <div className="glass rv p-6" key={group.category}>
                <div className="mb-4 flex items-center gap-3">
                  <div className="grid h-10 w-10 place-items-center rounded-xl bg-[rgba(79,140,255,0.14)] text-[var(--a)]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-semibold">{group.category}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span className="chip" key={item}>
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
