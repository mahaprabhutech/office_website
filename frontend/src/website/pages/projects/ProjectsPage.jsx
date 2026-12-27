import { useEffect, useMemo, useState } from 'react';
import api from '@website/services/api';
import PageHero from '@website/components/PageHero';
import ProjectCard from '@website/components/ProjectCard';
import { mergePortfolio, priority } from '@website/utils/portfolio';

export default function ProjectsPage() {
  const [items, setItems] = useState(() => mergePortfolio([]));

  useEffect(() => {
    let active = true;

    api
      .get('/public/projects')
      .then((response) => {
        if (!active) return;
        const payload = response.data?.data || response.data || [];
        setItems(mergePortfolio(Array.isArray(payload) ? payload : []));
      })
      .catch(() => {
        if (active) setItems(mergePortfolio([]));
      });

    return () => {
      active = false;
    };
  }, []);

  const flagship = useMemo(() => items.filter((item) => priority.includes(item.slug)), [items]);
  const other = useMemo(() => items.filter((item) => !priority.includes(item.slug)), [items]);

  return (
    <>
      <PageHero
        eyebrow="Products & innovation portfolio"
        title="Digital platforms built around real operational problems."
        text="Explore GauMitra, Jeev Sathi and our wider portfolio—products designed with practical workflows, responsible technology and scalable architecture."
      />

      <section className="section portfolio-intro">
        <div className="container portfolio-intro__grid">
          <div>
            <span className="eyebrow">Flagship products</span>
            <h2>Animal welfare and farmer-support technology with a clear end-to-end plan.</h2>
          </div>
          <p>
            Our flagship platforms connect field operations, animal-care records, location, veterinary
            support and responsible administration. Each product is presented below with its problem,
            solution, features, workflow, security approach and roadmap.
          </p>
        </div>

        <div className="container project-grid project-grid--portfolio">
          {flagship.map((item) => (
            <ProjectCard key={item.slug || item.id} project={item} />
          ))}
        </div>
      </section>

      {other.length > 0 && (
        <section className="section section--soft">
          <div className="container portfolio-section-head">
            <span className="eyebrow">More work</span>
            <h2>Additional products and client solutions.</h2>
          </div>
          <div className="container project-grid project-grid--portfolio">
            {other.map((item) => (
              <ProjectCard key={item.slug || item.id} project={item} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
