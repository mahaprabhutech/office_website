import { useSite } from '@website/SiteContext';
import { media } from '@website/utils/useCollection';
import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import Artwork from '@website/components/Artwork';
const phases = [
  [
    'Understand the work',
    'We talk to the people who will use the software and trace a real task from start to finish.',
  ],
  [
    'Plan the product',
    'We map out user roles, costs, integrations and milestones so you can review the scope before work begins.',
  ],
  [
    'Design and develop',
    'We prototype the main screens, test the flow with your team and build the application and APIs.',
  ],
  [
    'Launch and support',
    'We test on real devices, train your team and plan updates based on what users need.',
  ],
];
export default function BuildProcess() {
  const { settings: s } = useSite();
  const [open, setOpen] = useState(0);
  return (
    <section className="home-section process" data-reveal>
      <div className="container build-grid">
        <div className="studio-art">
          {s.process_image ? (
            <img className="scene-art" src={media(s.process_image)} alt="" />
          ) : (
            <Artwork name="studio" />
          )}
        </div>
        <div>
          <span className="small-label">How we work</span>
          <h2>
            {s.process_title || (
              <>
                From idea to <em>launch.</em>
              </>
            )}
          </h2>
          <div className="phase-list">
            {phases.map(([step, text], i) => (
              <div key={step}>
                <h3>
                  <button
                    aria-expanded={open === i}
                    aria-controls={'phase-' + i}
                    onClick={() => setOpen(open === i ? -1 : i)}
                  >
                    <small>0{i + 1}</small>
                    {s['step_' + (i + 1) + '_title'] || step}
                    {open === i ? <Minus size={20} /> : <Plus size={20} />}
                  </button>
                </h3>
                <p id={'phase-' + i} hidden={open !== i}>
                  {s['step_' + (i + 1) + '_description'] || text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
