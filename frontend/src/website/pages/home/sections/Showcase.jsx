import { media } from '@website/utils/useCollection';
import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowRight, ArrowLeft, ArrowDown, Images } from 'lucide-react';
import { MotionToggle, useMotion, useOnScreen } from '@website/motion/Motion';
import { Painting, useGallery } from '@website/components/heritage/Paintings';
import { Wheel } from '@website/components/brand/Brand';

import TempleLights from './TempleLights';
import { stories as allStories, customIntro, slideInterval } from '../stories';

export default function Showcase({ settings, projects }) {
  const stories = allStories
    .filter((s, i) => i === 0 || projects.some((p) => p.slug === s.art))
    .map((s) => {
      const project = projects.find((p) => p.slug === s.art);
      const prefix = s.art === 'jeev-sathi' ? 'jeev' : project ? 'gaumitra' : 'hero';
      const image = settings[prefix + '_image'];
      const renamed =
        project && project.title !== (s.art === 'jeev-sathi' ? 'Jeev Sathi' : 'GauMitra');
      return {
        ...s,
        image,
        caption: image ? '' : s.caption,
        label: project ? (renamed ? project.title : s.label) : settings.hero_label || s.label,
        action: renamed ? 'Explore ' + project.title : s.action,
        heading: settings[prefix + '_heading'],
        body: settings[prefix + '_body'] || (renamed ? project.summary : s.body),
      };
    });

  const { open } = useGallery();
  const { running } = useMotion();
  const [stage, inView] = useOnScreen();
  const [position, setIndex] = useState(0);
  const index = position % stories.length;
  const [reading, setReading] = useState(false);
  const touch = useRef(null);
  const story = stories[index];
  const active = stories.length > 1 && running && inView && !reading;
  const change = (by) => setIndex((current) => (current + by + stories.length) % stories.length);
  useEffect(() => {
    if (!active) return;
    const timer = window.setTimeout(() => setIndex((i) => (i + 1) % stories.length), slideInterval);
    return () => window.clearTimeout(timer);
  }, [index, active, stories.length]);
  const { title, subtitle } = index === 0 ? customIntro(settings) : { title: story.heading };
  function swipe(e) {
    if (!touch.current) return;
    const dx = e.changedTouches[0].clientX - touch.current.clientX;
    const dy = e.changedTouches[0].clientY - touch.current.clientY;
    if (Math.abs(dx) > 56 && Math.abs(dx) > Math.abs(dy) * 1.5) change(dx > 0 ? -1 : 1);
    touch.current = null;
  }
  return (
    <section
      ref={stage}
      className={'showcase scene-' + story.art + (title || subtitle ? ' custom-story' : '')}
      aria-label="Company and product highlights"
      aria-roledescription="carousel"
      onTouchStart={(e) => {
        touch.current = e.touches.length === 1 ? e.touches[0] : null;
      }}
      onTouchEnd={swipe}
      onTouchCancel={() => {
        touch.current = null;
      }}
    >
      <div className="scene-layers">
        {stories.map((item, i) => (
          <div
            key={item.art}
            aria-hidden={i !== index}
            className={
              'scene-layer ' +
              (item.image ? 'product-scene' : item.caption ? 'patta-temple' : 'patta-project') +
              (i === index ? ' current' : '')
            }
          >
            {item.image ? (
              <img className="scene-art" src={media(item.image)} alt="" />
            ) : (
              <Painting
                className="scene-art"
                name={i === 0 ? 'mahaprabhu' : item.art}
                sizes="(max-width:760px) 100vw, (max-width:1700px) 62vw, 1060px"
                priority={i === 0}
              />
            )}
            {item.caption && i === index && running && inView && <TempleLights />}
          </div>
        ))}
      </div>
      <div className="container story-grid">
        <div
          className="story-content"
          onFocus={() => setReading(true)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) setReading(false);
          }}
        >
          <div className="story-text" aria-live={running ? 'off' : 'polite'} aria-atomic="true">
            <div className="story-enter" key={story.art}>
              <span className="story-label">
                <Wheel />
                {story.label}
              </span>
              <h1 className={title ? 'custom-title' : ''}>
                {title || (
                  <>
                    {story.line}
                    <br />
                    {story.lead}
                    <em>{story.accent}</em>
                  </>
                )}
              </h1>
              <p>{subtitle || story.body}</p>
            </div>
          </div>
          <div className="story-actions">
            <Link className="action accent" to={story.to}>
              {story.action} <ArrowUpRight size={19} />
            </Link>
            <Link className="action outline" to={story.secondary}>
              {story.other}{' '}
              {story.secondary.startsWith('/#') ? (
                <ArrowDown size={18} />
              ) : (
                <ArrowRight size={18} />
              )}
            </Link>
          </div>
        </div>
        <div className="story-controls">
          {stories.length > 1 && (
            <>
              <button type="button" aria-label="Previous slide" onClick={() => change(-1)}>
                <ArrowLeft size={17} />
              </button>
              <button type="button" aria-label="Next slide" onClick={() => change(1)}>
                <ArrowRight size={17} />
              </button>
              <div
                className="story-meter"
                aria-label={'Slide ' + (index + 1) + ' of ' + stories.length}
              >
                <b>{String(index + 1).padStart(2, '0')}</b>
                <span>
                  <i style={{ width: ((index + 1) / stories.length) * 100 + '%' }} />
                </span>
                {String(stories.length).padStart(2, '0')}
              </div>
            </>
          )}
          <MotionToggle />
          {!story.image && (
            <button
              type="button"
              className="open-painting"
              aria-haspopup="dialog"
              aria-label="View Pattachitra gallery"
              onClick={() => open(index === 0 ? 'mahaprabhu' : story.art)}
            >
              <Images size={17} /> <span>View art</span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
