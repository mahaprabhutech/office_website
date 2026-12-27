import { useState } from 'react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Minus,
  Plus,
  LocateFixed,
  MapPin,
  Globe2,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSite } from '@website/SiteContext';
import Atlas from '@shared/reach/Atlas';
import { origin, place, summary, countText } from '@shared/reach/geometry';

export default function GlobalReach() {
  const { settings: s, reach } = useSite();
  const [key, select] = useState(''),
    [zoom, setZoom] = useState(1);
  if (!reach?.enabled) return null;
  const points = reach?.locations || [],
    has = points.length > 0;
  const index = points.findIndex((p) => place(p) === key);
  const current = points[index] || origin;
  const { countries, people } = summary(points);
  const change = (i) => select(points[i] ? place(points[i]) : '');
  const next = (n) => change(((index + 1 + n + points.length + 1) % (points.length + 1)) - 1);
  return (
    <section className="home-section footprint" id="our-reach" aria-labelledby="reach-heading">
      <div className="container">
        <div className="footprint-head">
          <div>
            <span className="small-label">{has ? 'Our reach' : 'Our location'}</span>
            <h2 id="reach-heading">
              {s.reach_heading ||
                (has ? (
                  <>
                    Where people <em>use our software.</em>
                  </>
                ) : (
                  <>
                    Our home in <em>Odisha.</em>
                  </>
                ))}
            </h2>
          </div>
          <p>
            {s.reach_intro ||
              (has
                ? 'Select a point to explore the communities using our products. The gold marker shows where our team is based.'
                : 'Our team works from Jagatsinghpur in eastern India. Whether you’re nearby or overseas, we’d like to hear about the people you want to serve.')}
          </p>
        </div>
        <div className="atlas-bar">
          <div className="atlas-legend">
            <span>Company base</span>
            {has && <span>User locations</span>}
          </div>
          <div className="atlas-controls">
            <button
              type="button"
              aria-label="Zoom out"
              disabled={zoom === 1}
              onClick={() => setZoom(zoom / 2)}
            >
              <Minus size={17} />
            </button>
            <button
              type="button"
              aria-label="Zoom in on selected location"
              disabled={zoom === 8}
              onClick={() => setZoom(zoom * 2)}
            >
              <Plus size={17} />
            </button>
            <button
              type="button"
              aria-label="Reset world map"
              onClick={() => {
                change(-1);
                setZoom(1);
              }}
            >
              <LocateFixed size={17} />
            </button>
          </div>
        </div>
        <Atlas selected={index} points={points} onSelect={change} zoom={zoom} />
        <div className="location-strip">
          <div className="place-choice">
            <MapPin size={24} aria-hidden="true" />
            <div>
              <small>{index < 0 ? 'Company base' : 'User location'}</small>
              {has ? (
                <select
                  aria-label="Explore locations"
                  value={index}
                  onChange={(e) => change(Number(e.target.value))}
                >
                  <option value="-1">{place(origin)}</option>
                  {points.map((p, i) => (
                    <option key={i} value={i}>
                      {place(p)}
                    </option>
                  ))}
                </select>
              ) : (
                <strong>{place(origin)}</strong>
              )}
            </div>
            {has && (
              <div className="atlas-controls">
                <button type="button" aria-label="Previous location" onClick={() => next(-1)}>
                  <ChevronLeft size={17} />
                </button>
                <button type="button" aria-label="Next location" onClick={() => next(1)}>
                  <ChevronRight size={17} />
                </button>
              </div>
            )}
          </div>
          <div aria-live="polite" className="atlas-report">
            {index < 0 ? (
              has ? (
                <>
                  <Globe2 size={18} />
                  {countries} {countries === 1 ? 'country' : 'countries'}
                  {people !== null ? ' · ' + countText(people) : ''}
                </>
              ) : null
            ) : (
              <>
                {current.users ? countText(current.users) : 'User community'} · {place(current)}
              </>
            )}
            {has && reach.as_of && (
              <small>
                As of{' '}
                {new Date(reach.as_of + 'T00:00:00').toLocaleDateString('en-IN', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </small>
            )}
          </div>
          <Link className="line-link" to="/contact">
            {s.reach_cta || 'Get in touch'} <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}
