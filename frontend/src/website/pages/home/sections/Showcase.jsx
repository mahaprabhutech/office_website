import { media } from '@website/utils/useCollection';
import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowRight, ArrowLeft, ArrowDown, Images, MapPin } from 'lucide-react';
import { MotionToggle, useMotion, useOnScreen } from '@website/motion/Motion';
import { Painting, useGallery } from '@website/components/heritage/Paintings';
import { Wheel } from '@website/components/brand/Brand';

import Artwork from '@website/components/Artwork';
import TempleBells from '@website/components/heritage/TempleBells';
import TempleLights from './TempleLights';
import { stories as allStories, paintedStories, customIntro, slideInterval } from '../stories';

function Scene({ item, painted, current, lit, first }) {
  const [failed, setFailed] = useState(null);
  const uploaded = item.image && item.image !== failed;
  const variant = painted
    ? first
      ? 'patta-temple'
      : 'patta-project'
    : first && !uploaded
      ? 'temple-scene'
      : 'product-scene';
  return (
    <div aria-hidden={!current} className={'scene-layer ' + variant + (current ? ' current' : '')}>
      {uploaded ? (
        <img
          className="scene-art"
          src={media(item.image)}
          alt=""
          onError={() => setFailed(item.image)}
        />
      ) : painted ? (
        <Painting
          className="scene-art"
          name={item.art}
          sizes="(max-width:760px) 100vw, (max-width:1700px) 62vw, 1060px"
        />
      ) : (
        <Artwork name={item.art} hero priority={first} />
      )}
      {first && !uploaded && current && lit && <TempleLights painted={painted} />}
    </div>
  );
}

export default function Showcase({ settings, projects, painted = false }) {
  const Heading = painted ? 'h2' : 'h1';
  const stories = (painted ? paintedStories : allStories)
    .filter((s, i) => i === 0 || projects.some((p) => p.slug === s.art))
    .map((s) => {
      const project = projects.find((p) => p.slug === s.art);
      if (painted) return s;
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
  const [stage, inView] = useOnScreen('0px', 0.45);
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
  const { title, subtitle } =
    !painted && index === 0 ? customIntro(settings) : { title: story.heading };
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
      id={painted ? 'pattachitra' : undefined}
      tabIndex={painted ? -1 : undefined}
      className={
        'showcase ' +
        (painted ? 'painted-showcase ' : 'classic-showcase ') +
        'scene-' +
        story.art +
        (title || subtitle ? ' custom-story' : '')
      }
      aria-label={painted ? 'Pattachitra stories from Odisha' : 'Company and product highlights'}
      aria-roledescription="carousel"
      onTouchStart={(e) => {
        touch.current = e.touches.length === 1 ? e.touches[0] : null;
      }}
      onTouchEnd={swipe}
      onTouchCancel={() => {
        touch.current = null;
      }}
    >
      {painted && <TempleBells />}
      <div className="scene-layers">
        {stories.map((item, i) => (
          <Scene
            key={item.art}
            item={item}
            painted={painted}
            first={i === 0}
            current={i === index}
            lit={running && inView}
          />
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
              <Heading className={title ? 'custom-title' : ''}>
                {title || (
                  <>
                    {story.line}
                    <br />
                    {story.lead}
                    <em>{story.accent}</em>
                  </>
                )}
              </Heading>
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
          {painted ? (
            <button
              type="button"
              className="open-painting"
              aria-haspopup="dialog"
              aria-label="View Pattachitra gallery"
              onClick={() => open(story.art)}
            >
              <Images size={17} /> <span>View art</span>
            </button>
          ) : (
            <Link className="art-jump" to="/#pattachitra" aria-label="Scroll to Pattachitra">
              <span>Pattachitra</span> <ArrowDown size={16} />
            </Link>
          )}
        </div>
        {story.caption && (
          <span aria-hidden="true" className="temple-caption">
            <MapPin size={14} strokeWidth={1.6} />
            {story.caption}
          </span>
        )}
      </div>
    </section>
  );
}
