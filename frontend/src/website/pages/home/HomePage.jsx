import GlobalReach from './sections/GlobalReach';
import { Purpose, Life, Questions } from './sections/CompanyStory';
import { useEffect } from 'react';
import { useSite } from '@website/SiteContext';
import Testimonials from './sections/Testimonials';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import Showcase from './sections/Showcase';
import ServiceRibbon from './sections/ServiceRibbon';
import BuildProcess from './sections/BuildProcess';
import EmblemStory from './sections/EmblemStory';
import ServiceCard from '@website/components/ServiceCard';
import ProjectCard from '@website/components/ProjectCard';

function SectionHead({ label, children, link, to }) {
  return (
    <div className="home-heading">
      <div>
        <span className="small-label">{label}</span>
        <h2>{children}</h2>
      </div>
      <Link to={to} className="line-link">
        {link}
        <ArrowRight size={18} />
      </Link>
    </div>
  );
}

export default function HomePage() {
  const { settings, projects, services, posts, testimonials, reach } = useSite();
  useEffect(() => {
    if (
      location.hash &&
      reach &&
      [
        '#testimonials',
        '#our-reach',
        '#life',
        '#how-we-work',
        '#questions',
        '#our-purpose',
        '#our-emblem',
      ].includes(location.hash)
    )
      document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
  }, [Boolean(reach), testimonials.length]);
  return (
    <>
      <Showcase projects={projects} settings={settings} />
      <Showcase painted projects={projects} settings={settings} />
      <ServiceRibbon services={services} />
      <Purpose />
      {projects.length > 0 && (
        <section className="home-section featured-work">
          <div className="container">
            <SectionHead label="Featured projects" link="All projects" to="/projects">
              {settings.projects_heading ||
                (projects.every((p) => ['gaumitra', 'jeev-sathi'].includes(p.slug)) ? (
                  <>
                    Technology for <em>animal care.</em>
                  </>
                ) : (
                  <>
                    Selected <em>work.</em>
                  </>
                ))}
            </SectionHead>
            <div className="work-grid">
              {projects.slice(0, 4).map((item) => (
                <ProjectCard key={item.slug} project={item} />
              ))}
            </div>
          </div>
        </section>
      )}
      <GlobalReach />
      {services.length > 0 && (
        <section className="home-section service-list" data-reveal>
          <div className="container">
            <SectionHead label="Our services" link="All services" to="/services">
              {settings.services_heading || (
                <>
                  What we <em>build.</em>
                </>
              )}
            </SectionHead>
            <div className="card-grid card-grid--three">
              {services.slice(0, 6).map((service) => (
                <ServiceCard key={service.slug} service={service} />
              ))}
            </div>
          </div>
        </section>
      )}
      <BuildProcess />
      <Life />
      <EmblemStory settings={settings} />
      {testimonials.length > 0 && <Testimonials items={testimonials} />}
      {posts.length > 0 && (
        <section className="home-section latest" data-reveal>
          <div className="container">
            <SectionHead label="Insights" link="All articles" to="/blog">
              {settings.news_heading || (
                <>
                  From our <em>team.</em>
                </>
              )}
            </SectionHead>
            {posts.slice(0, 3).map((post) => (
              <Link key={post.slug} className="news-row" to={'/blog/' + post.slug}>
                <span>{post.category}</span>
                <div>
                  <h3>{post.title}</h3>
                  <p>{post.excerpt}</p>
                </div>
                <span className="round-arrow">
                  <ArrowUpRight size={20} />
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}
      <Questions />
    </>
  );
}
