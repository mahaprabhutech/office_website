import { fallbackProjects } from '@website/data/fallback';
import { useCollection } from '@website/utils/useCollection';

import PageHero from '@website/components/PageHero';
import ProjectCard from '@website/components/ProjectCard';
import { mergePortfolio } from '@website/utils/portfolio';

export default function ProjectsPage() {
  const rows = useCollection('projects', fallbackProjects);
  const items = mergePortfolio(rows || []);
  return (
    <>
      <PageHero
        eyebrow="Our projects"
        title="Our work in practice."
        text="Explore our products, the people they serve and the technology behind them."
      />

      <section className="section portfolio-intro">
        <div className="container project-grid project-grid--portfolio">
          {!items.length && <p>{rows ? 'No projects published yet.' : 'Loading…'}</p>}
          {items.map((item) => (
            <ProjectCard key={item.slug || item.id} project={item} />
          ))}
        </div>
      </section>
    </>
  );
}
