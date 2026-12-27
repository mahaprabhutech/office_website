import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Plus, Minus } from 'lucide-react';
import BrandScene from '@website/components/brand/BrandScene';

const values = [
  {
    part: 'Red ring',
    name: 'Compassion',
    text: 'When someone spots an injured animal, every minute matters. That’s why GauMitra starts with a simple way to report its location.',
  },
  {
    part: 'White circle',
    name: 'Integrity',
    text: 'We explain what a project will cost, what it will include and who can see the information it collects.',
  },
  {
    part: 'Black centre',
    name: 'Seva',
    text: 'Seva means service. We designed Jeev Sathi so a farmer can share an animal’s treatment history with a vet in a few taps.',
  },
];

export default function EmblemStory({ settings }) {
  const [active, setActive] = useState(0);
  return (
    <section
      id="our-emblem"
      className="roots home-section"
      aria-labelledby="roots-heading"
      tabIndex="-1"
    >
      <div className="container roots-grid">
        <div className="roots-intro" data-reveal>
          <span className="small-label">Our emblem</span>
          <h2 id="roots-heading">
            {settings.emblem_title || (
              <>
                The eye that <em>guides us.</em>
              </>
            )}
          </h2>
          <p>
            {settings.emblem_intro || (
              <>
                Lord Jagannath’s eyes in Puri inspired our logo. At Mahaprabhu Tech, we see three values
                in its design.
              </>
            )}
          </p>
        </div>
        <BrandScene focus={active} />
        <div className="roots-details">
          <div className="value-list">
            {values.map(({ part, name, text }, i) => (
              <div key={part}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={active === i}
                    aria-controls={'value-' + i}
                    onClick={() => setActive(active === i ? null : i)}
                  >
                    <i aria-hidden="true" className={'swatch color-' + i} />
                    <span>{settings[['red', 'white', 'black'][i] + '_value'] || name}</span>
                    <small>{part}</small>
                    {active === i ? <Minus size={18} /> : <Plus size={18} />}
                  </button>
                </h3>
                <p id={'value-' + i} hidden={active !== i}>
                  {settings[['red', 'white', 'black'][i] + '_meaning'] || text}
                </p>
              </div>
            ))}
          </div>
          <div className="roots-links">
            <Link to="/about" className="line-link">
              About us <ArrowRight size={16} />
            </Link>
            <div className="roots-numbers">
              <span>
                <strong>{settings.projects_count || '10+'}</strong> Projects
              </span>
              <span>
                <strong>{settings.solutions_count || '6+'}</strong> Services
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
