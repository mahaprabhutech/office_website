import { isFulawalaProject } from '@website/utils/projectVisibility';
import { useRecord, media, coverFor } from '@website/utils/useCollection';
import { PaintingFrame } from '@website/components/heritage/Paintings';
import PageHero from '@website/components/PageHero';
import Tilt from '@website/motion/Tilt';
import { Link, useParams } from 'react-router-dom';
import { fallbackProjects } from '@website/data/fallback';
import { getProductProfile } from '@website/data/productProfiles';
import Loading from '@shared/components/Loading';

function mediaUrl(value) {
  if (!value) return '';
  if (/^https?:\/\//i.test(value) || value.startsWith('/')) return value;
  return `/storage/${String(value).replace(/^storage\//, '')}`;
}

function list(value) {
  if (Array.isArray(value)) return value.filter(Boolean);
  if (!value) return [];
  if (typeof value === 'string') {
    try {
      const parsed = JSON.parse(value);
      if (Array.isArray(parsed)) return parsed.filter(Boolean);
    } catch {
      return value
        .split(/\r?\n/)
        .map((item) => item.trim())
        .filter(Boolean);
    }
  }
  return [];
}

function number(value) {
  return String(value + 1).padStart(2, '0');
}

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const project = useRecord(
    'projects',
    slug,
    fallbackProjects.find((item) => item.slug === slug),
  );
  const loading = project === undefined;
  if (loading) return <Loading />;
  const profile = getProductProfile(slug);
  if (!project || isFulawalaProject(project))
    return (
      <PageHero
        eyebrow="Projects"
        title="Project not found."
        text="Explore our current projects."
        artwork="team"
      >
        <Link className="button" to="/projects">
          All projects
        </Link>
      </PageHero>
    );

  const current = {
    ...(project || {}),
    slug,
    title: project?.title || (slug === 'gaumitra' ? 'GauMitra' : 'Jeev Sathi'),
  };
  const logo = mediaUrl(current.logo_image || profile?.logo);
  const features = list(current.features);
  const technologies = list(current.technologies);
  const audiences = list(current.audiences);
  const workflow = list(current.workflow).length ? list(current.workflow) : profile?.workflow || [];
  const roadmap = list(current.roadmap);
  const security = list(current.security_features).length
    ? list(current.security_features)
    : profile?.security || [];
  const outcomes = list(current.impact_points).length
    ? list(current.impact_points)
    : profile?.outcomes || [];
  const planLines = list(current.project_plan);
  const gallery = Array.isArray(current.images) ? current.images : [];
  const productType =
    current.product_type || profile?.productType || current.category || 'Digital Product';
  const tagline = current.tagline || profile?.tagline || current.summary;
  const heroHighlights = profile?.heroHighlights || [
    { value: '01', label: current.category || 'Digital platform' },
    { value: '02', label: current.project_status || 'In Development' },
    { value: '03', label: `${features.length || 'Multiple'} core capabilities` },
    { value: '04', label: 'Scalable implementation plan' },
  ];

  const stakeholderCards = audiences.length
    ? audiences.map((item, index) => ({
        title: profile?.stakeholders?.[index]?.title || `Stakeholder ${number(index)}`,
        text: item,
      }))
    : profile?.stakeholders || [];

  const roadmapCards = roadmap.length
    ? roadmap.map((item, index) => ({
        phase: `Phase ${index + 1}`,
        title: item.split('—')[0]?.trim() || `Stage ${index + 1}`,
        text: item.split('—').slice(1).join('—').trim() || item,
      }))
    : profile?.roadmap || [];

  const externalLinks = [
    current.website_url && { label: 'Open website', href: current.website_url },
    current.android_url && { label: 'Android app', href: current.android_url },
    current.ios_url && { label: 'iOS app', href: current.ios_url },
    current.brochure && { label: 'View brochure', href: mediaUrl(current.brochure) },
  ].filter((item) => item && /^(https?:|\/)/i.test(item.href));
  return (
    <div className={`product-detail product-detail--${slug}`}>
      <section className={`product-hero product-hero--${slug}`}>
        <div className="container product-hero__grid">
          <div className="product-hero__copy">
            <div className="project-name">
              <Link to="/projects" className="product-back-link">
                ← Products & projects
              </Link>
              <span className="product-kicker">{profile?.eyebrow || productType}</span>
              <h1>{current.title}</h1>
            </div>
            <div className="project-summary-copy">
              {tagline !== current.summary && <p className="product-hero__tagline">{tagline}</p>}
              <p className="product-hero__summary">{current.summary}</p>

              <div className="product-hero__meta">
                <span className="status-pill">{current.project_status || 'In Development'}</span>
                <span>{productType}</span>
              </div>

              {profile && (
                <div className="product-hero__actions">
                  <a className="button" href="#features">
                    Explore features
                  </a>
                  <a className="button button--ghost-dark" href="#roadmap">
                    View project plan
                  </a>
                </div>
              )}

              {externalLinks.length > 0 && (
                <div className="product-hero__external">
                  {externalLinks.map((item) => (
                    <a key={item.label} href={item.href} target="_blank" rel="noreferrer">
                      {item.label} ↗
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
          <div className="project-painting">
            {coverFor(current) ? (
              <Tilt className="product-illustration">
                <div className="work-art">
                  <img className="scene-art" src={coverFor(current)} alt="" />
                  {logo && (
                    <span className="product-stamp">
                      <img src={logo} alt={current.title + ' logo'} />
                    </span>
                  )}
                </div>
              </Tilt>
            ) : (
              <>
                <PaintingFrame name={['gaumitra', 'jeev-sathi'].includes(slug) ? slug : 'studio'} />
                {logo && (
                  <span className="painting-stamp">
                    <img src={logo} alt={current.title + ' logo'} />
                  </span>
                )}
              </>
            )}
          </div>
        </div>
      </section>

      <section className="section container managed-details">
        <h2>Project overview</h2>
        <p className="site-copy">{current.description}</p>
        {(!profile
          ? [
              ['The challenge', current.problem_statement],
              ['Our approach', current.solution_overview],
              ['Project plan', current.project_plan],
            ]
          : []
        ).map(([title, body]) =>
          body ? (
            <div key={title}>
              <h3>{title}</h3>
              <p className="site-copy">{body}</p>
            </div>
          ) : null,
        )}
        {!profile && (
          <div className="card-grid card-grid--three">
            {[
              ['Features', features],
              ['Technology', technologies],
              ['Who it serves', audiences],
              ['Workflow', workflow],
              ['Roadmap', roadmap],
              ['Security', security],
              ['Impact', outcomes],
            ].map(([label, values]) =>
              values.length ? (
                <article className="team-card" key={label}>
                  <h3>{label}</h3>
                  <ul>
                    {values.map((v, i) => (
                      <li key={i}>{v}</li>
                    ))}
                  </ul>
                </article>
              ) : null,
            )}
          </div>
        )}
      </section>
      {profile && (
        <>
          <section className="product-stat-strip">
            <div className="container product-stat-grid">
              {heroHighlights.map((item) => (
                <div key={`${item.value}-${item.label}`}>
                  <strong>{item.value}</strong>
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="section product-overview" id="overview">
            <div className="container product-section-heading">
              <span className="eyebrow">Product overview</span>
              <h2>How {current.title} helps.</h2>
            </div>

            <div className="container product-problem-grid">
              <article className="product-narrative-card product-narrative-card--dark">
                <span>01 · The problem</span>
                <h3>What this product is designed to improve</h3>
                <p>
                  {current.problem_statement ||
                    profile?.problem ||
                    current.description ||
                    current.summary}
                </p>
              </article>
              <article className="product-narrative-card">
                <span>02 · The solution</span>
                <h3>How {current.title} approaches it</h3>
                <p>
                  {current.solution_overview ||
                    profile?.solution ||
                    current.description ||
                    current.summary}
                </p>
              </article>
            </div>
          </section>

          <section className="section section--soft" id="features">
            <div className="container product-section-heading product-section-heading--split">
              <div>
                <span className="eyebrow">Platform capabilities</span>
                <h2>What you can do with {current.title}.</h2>
              </div>
              <p>
                Each capability connects to the same product workflow so users do not have to manage
                important information in disconnected tools.
              </p>
            </div>

            {profile?.featureGroups ? (
              <div className="container product-feature-grid">
                {profile.featureGroups.map((group) => (
                  <article className="product-feature-card" key={group.number}>
                    <div className="product-feature-card__head">
                      <b>{group.number}</b>
                      <div>
                        <h3>{group.title}</h3>
                        <p>{group.description}</p>
                      </div>
                    </div>
                    <ul>
                      {group.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            ) : (
              <div className="container product-feature-grid product-feature-grid--simple">
                {features.map((feature, index) => (
                  <article className="product-feature-card" key={feature}>
                    <div className="product-feature-card__head">
                      <b>{number(index)}</b>
                      <div>
                        <h3>{feature}</h3>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}

            {profile?.featureGroups && features.length > 0 && (
              <div className="container product-capability-list">
                <span>Configured core capabilities</span>
                <div>
                  {features.map((feature) => (
                    <b key={feature}>{feature}</b>
                  ))}
                </div>
              </div>
            )}
          </section>

          <section className="section product-workflow-section">
            <div className="container product-section-heading">
              <span className="eyebrow">End-to-end workflow</span>
              <h2>Easy to understand from first action to final outcome.</h2>
            </div>
            <div className="container product-workflow">
              {workflow.map((step, index) => (
                <article key={`${index}-${step}`}>
                  <b>{number(index)}</b>
                  <p>{step}</p>
                </article>
              ))}
            </div>
          </section>

          {stakeholderCards.length > 0 && (
            <section className="section section--dark product-audience-section">
              <div className="container product-section-heading">
                <span className="eyebrow">Who uses it</span>
                <h2>Different users, one connected service journey.</h2>
              </div>
              <div className="container product-audience-grid">
                {stakeholderCards.map((item, index) => (
                  <article key={`${item.title}-${index}`}>
                    <span>{number(index)}</span>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </article>
                ))}
              </div>
            </section>
          )}

          <section className="section product-roadmap-section" id="roadmap">
            <div className="container product-section-heading product-section-heading--split">
              <div>
                <span className="eyebrow">Project plan & roadmap</span>
                <h2>A phased path from foundation to scalable operations.</h2>
              </div>
              <p>
                {current.project_plan ||
                  'The product is structured in phases so the core user journey can be validated before adding wider operational integrations and scale.'}
              </p>
            </div>

            <div className="container product-roadmap">
              {roadmapCards.map((item, index) => (
                <article key={`${item.phase}-${index}`}>
                  <span>{item.phase}</span>
                  <b>{String(index + 1).padStart(2, '0')}</b>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>

            {planLines.length > 0 && (
              <div className="container product-plan-lines">
                {planLines.map((item) => (
                  <div key={item}>{item}</div>
                ))}
              </div>
            )}
          </section>

          <section className="section section--soft product-architecture-section">
            <div className="container product-architecture-grid">
              <div>
                <span className="eyebrow">Technology architecture</span>
                <h2>Designed as connected layers rather than isolated features.</h2>
                <p>
                  The exact deployment can evolve with scale, but the architecture keeps user
                  experience, application workflows, operational data, integrations and security
                  responsibilities clearly separated.
                </p>

                <div className="tech-tags product-tech-tags">
                  {technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>
              </div>

              <div className="product-architecture-stack">
                {(profile?.architecture || []).map((layer, index) => (
                  <article key={layer.label}>
                    <b>{number(index)}</b>
                    <div>
                      <h3>{layer.label}</h3>
                      <p>{layer.value}</p>
                    </div>
                  </article>
                ))}
                {!profile?.architecture &&
                  technologies.map((technology, index) => (
                    <article key={technology}>
                      <b>{number(index)}</b>
                      <div>
                        <h3>{technology}</h3>
                        <p>Part of the project technology stack.</p>
                      </div>
                    </article>
                  ))}
              </div>
            </div>
          </section>

          <section className="section product-trust-section">
            <div className="container product-trust-grid">
              <div className="product-trust-card">
                <span className="eyebrow">Security & trust</span>
                <h2>Operational data should remain protected, scoped and recoverable.</h2>
                <ul>
                  {security.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="product-trust-card product-trust-card--impact">
                <span className="eyebrow">Expected impact</span>
                <h2>What better coordination can enable.</h2>
                <ul>
                  {outcomes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        </>
      )}
      {gallery.length > 0 && (
        <section className="section section--soft">
          <div className="container product-section-heading">
            <span className="eyebrow">Product gallery</span>
            <h2>Interface and project visuals.</h2>
          </div>
          <div className="container product-gallery">
            {gallery.map((image, index) => (
              <figure key={image.id || `${image.image}-${index}`}>
                <img
                  src={mediaUrl(image.image)}
                  alt={image.caption || `${current.title} preview ${index + 1}`}
                />
                {image.caption && <figcaption>{image.caption}</figcaption>}
              </figure>
            ))}
          </div>
        </section>
      )}

      <section className="product-detail-cta">
        <div className="container product-detail-cta__inner">
          <div>
            <span>
              {current.title} · {productType}
            </span>
            <h2>Need a similar platform for your organisation or programme?</h2>
            <p>
              We can convert your operational requirement into modules, workflows, APIs, mobile/web
              interfaces, security controls and a practical implementation roadmap.
            </p>
          </div>
          <div className="product-detail-cta__actions">
            <Link className="button button--white" to="/request-quote">
              Request a project quote
            </Link>
            <Link className="button button--ghost-dark" to="/contact">
              Talk to our team
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
