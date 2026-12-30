import { coverFor } from '@website/utils/useCollection';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { getProductProfile } from '../data/productProfiles';
import Tilt from '../motion/Tilt';
import { Painting } from './heritage/Paintings';

export default function ProjectCard({ project }) {
  const profile = getProductProfile(project.slug);
  const image = project.logo_image || profile?.logo;
  const url =
    image && (/^(https?:\/\/|\/)/i.test(image) ? image : '/storage/' + image.replace(/^storage\//, ''));
  const illustrated = ['gaumitra', 'jeev-sathi'].includes(project.slug);
  return (
    <article className="work-card" data-reveal>
      <Link to={'/projects/' + project.slug}>
        <Tilt degrees={3.5}>
          <div className={coverFor(project) ? 'work-art' : 'work-art painted-cover'}>
            {coverFor(project) ? (
              <img className="scene-art" src={coverFor(project)} alt="" loading="lazy" />
            ) : (
              <Painting className="scene-art" name={illustrated ? project.slug : 'studio'} decorative />
            )}
            {url && (
              <span className="product-stamp">
                <img alt={project.title + ' logo'} src={url} loading="lazy" />
              </span>
            )}
          </div>
        </Tilt>
        <div className="work-info">
          <div>
            <p className="work-category">{project.category || project.product_type}</p>
            <h3>{project.title}</h3>
          </div>
          <span className="round-arrow">
            <ArrowUpRight size={22} />
          </span>
        </div>
        <p className="work-summary">{project.tagline || project.summary}</p>
      </Link>
    </article>
  );
}
