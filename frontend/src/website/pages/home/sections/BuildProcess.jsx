import { useSite } from '@website/SiteContext';
import { media } from '@website/utils/useCollection';
import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { PaintingFrame } from '@website/components/heritage/Paintings';
import { companyCopy as copy } from '@shared/companyCopy';
export default function BuildProcess() {
  const { settings: s } = useSite();
  const [open, setOpen] = useState(0);
  if (s.work_visibility === 'hide') return null;
  return (
    <section id="how-we-work" className="home-section process" data-reveal>
      <div className="container build-grid">
        {s.process_image ? (
          <div className="studio-art">
            <img className="scene-art" loading="lazy" src={media(s.process_image)} alt="" />
          </div>
        ) : (
          <PaintingFrame name="studio" priority={false} />
        )}
        <div>
          <span className="small-label">How we work</span>
          <h2>
            {s.process_title || (
              <>
                From first conversation <em>to launch.</em>
              </>
            )}
          </h2>
          <div className="phase-list">
            {[0, 1, 2, 3].map((i) => (
              <div key={i}>
                <h3>
                  <button
                    aria-expanded={open === i}
                    aria-controls={'phase-' + i}
                    onClick={() => setOpen(open === i ? -1 : i)}
                  >
                    <small>0{i + 1}</small>
                    {s['step_' + (i + 1) + '_title'] || copy['step_' + (i + 1) + '_title']}
                    {open === i ? <Minus size={20} /> : <Plus size={20} />}
                  </button>
                </h3>
                <p id={'phase-' + i} hidden={open !== i}>
                  {s['step_' + (i + 1) + '_description'] ||
                    copy['step_' + (i + 1) + '_description']}
                  <span className="work-deliverable">
                    <strong>What you get</strong>
                    {s['step_' + (i + 1) + '_result'] || copy['step_' + (i + 1) + '_result']}
                  </span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
