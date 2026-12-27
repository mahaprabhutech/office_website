import { useState } from 'react';
import { ArrowRight, ArrowUpRight, ArrowLeft, Compass, Target, Plus, Minus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSite } from '@website/SiteContext';
import { media } from '@website/utils/useCollection';
import { companyCopy as copy } from '@shared/companyCopy';
import Artwork from '@website/components/Artwork';
import { Wheel } from '@website/components/brand/Brand';

export function Purpose() {
  const { settings: s } = useSite();
  if (s.purpose_visibility === 'hide') return null;
  return (
    <section id="our-purpose" className="home-section purpose-band">
      <div className="purpose-horizon">
        {s.purpose_image ? (
          <img src={media(s.purpose_image)} loading="lazy" alt="" />
        ) : (
          <Artwork name="odisha" decorative />
        )}
      </div>
      <div className="container">
        <div className="purpose-body" data-reveal>
          <span className="small-label">Our purpose</span>
          <h2>
            {s.purpose_heading || (
              <>
                What guides <em>our work.</em>
              </>
            )}
          </h2>
          {[
            ['Our mission', 'mission_copy', Target],
            ['Our vision', 'vision_copy', Compass],
          ].map(([label, k, Icon]) => (
            <article key={k}>
              <span>
                <Icon size={23} strokeWidth={1.5} />
              </span>
              <div>
                <h3>{label}</h3>
                <p>{s[k] || copy[k]}</p>
              </div>
            </article>
          ))}
          <Link className="line-link" to="/about">
            Our story <ArrowRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}

const scenes = ['community', 'studio', 'jeev-sathi'];
const descriptions = [
  'A designer and developer review a tablet with a dairy farmer.',
  'A software team planning a mobile product in a design studio.',
  'A farmer using a mobile phone beside her cow.',
];
export function Life() {
  const { settings: s } = useSite();
  const [active, choose] = useState(0);
  if (s.life_visibility === 'hide') return null;
  const get = (field, i = active) => {
    const k = 'life_' + (i + 1) + '_' + field;
    return s[k] || copy[k];
  };
  const turn = (by) => choose((active + by + scenes.length) % scenes.length);
  const image = get('image');
  return (
    <section id="life" className="home-section company-life" aria-label="Life at Mahaprabhu">
      <div className="container">
        <div className="home-heading">
          <div>
            <span className="small-label">Our culture</span>
            <h2>
              {s.life_heading || (
                <>
                  Life at <em>Mahaprabhu.</em>
                </>
              )}
            </h2>
          </div>
          <Link className="line-link" to="/team">
            Meet the team <ArrowRight size={17} />
          </Link>
        </div>
        <div className="life-layout" data-reveal>
          <div className="life-picture">
            <img
              key={active}
              src={image ? media(image) : '/art/' + scenes[active] + '.webp'}
              decoding="async"
              srcSet={
                image || active === 0
                  ? undefined
                  : '/art/' +
                    scenes[active] +
                    '-small.webp 1100w, /art/' +
                    scenes[active] +
                    '.webp ' +
                    (active === 1 ? 1610 : 1962) +
                    'w'
              }
              sizes="(max-width:760px) 95vw, 46vw"
              alt={image ? '' : descriptions[active]}
              className={'life-img pos-' + active}
              loading="lazy"
            />
            <span aria-hidden="true" className="life-wheel">
              <Wheel />
            </span>
          </div>
          <div className="life-stories">
            <div className="life-tabs" role="group" aria-label="Culture stories">
              {scenes.map((name, i) => (
                <button key={name} type="button" aria-pressed={active === i} onClick={() => choose(i)}>
                  {get('label', i)}
                </button>
              ))}
            </div>
            <div className="life-description" aria-live="polite">
              <h3>{get('title')}</h3>
              <p>{get('text')}</p>
              <Link className="line-link" to="/careers">
                Explore careers <ArrowUpRight size={18} />
              </Link>
            </div>
            <div className="life-controls">
              <button type="button" aria-label="Previous story" onClick={() => turn(-1)}>
                <ArrowLeft size={18} />
              </button>
              <button type="button" aria-label="Next story" onClick={() => turn(1)}>
                <ArrowRight size={18} />
              </button>
              <span>0{active + 1}</span>
              <b>
                <i style={{ width: ((active + 1) / 3) * 100 + '%' }} />
              </b>
              03
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Questions() {
  const { settings: s } = useSite();
  const [open, toggle] = useState(1);
  if (s.faq_visibility === 'hide') return null;
  return (
    <section className="home-section company-faq" id="questions">
      <div className="container" data-reveal>
        <div>
          <span className="small-label">Common questions</span>
          <h2>
            {s.faq_heading || (
              <>
                Working <em>with us.</em>
              </>
            )}
          </h2>
          <Link className="line-link" to="/request-quote">
            Request a quote <ArrowUpRight size={18} />
          </Link>
        </div>
        <div className="phase-list">
          {[1, 2, 3, 4].map((i) => {
            const k = 'faq_' + i + '_';
            return (
              <div key={i}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={open === i}
                    aria-controls={'company-answer-' + i}
                    onClick={() => toggle(open === i ? 0 : i)}
                  >
                    {s[k + 'q'] || copy[k + 'q']}
                    {open === i ? <Minus size={18} /> : <Plus size={18} />}
                  </button>
                </h3>
                <p id={'company-answer-' + i} hidden={open !== i}>
                  {s[k + 'a'] || copy[k + 'a']}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
