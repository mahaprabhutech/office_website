import { useCollection, media } from '@website/utils/useCollection';

import PageHero from '@website/components/PageHero';

const fallback = [
  {
    id: 1,
    name: 'Leadership Team',
    designation: 'Strategy & Management',
    bio: 'Guides company direction, client communication and product priorities.',
  },
  {
    id: 2,
    name: 'Engineering Team',
    designation: 'Web, Mobile & API',
    bio: 'Builds secure, scalable and maintainable applications.',
  },
  {
    id: 3,
    name: 'Design & Quality',
    designation: 'UI/UX & Testing',
    bio: 'Creates user-friendly interfaces and validates product quality.',
  },
];

export default function TeamPage() {
  const rows = useCollection('team', fallback);
  const members = rows || [];
  return (
    <>
      <PageHero
        eyebrow="Our team"
        title="Meet the people behind our work."
        text="Our designers, engineers and project leads work together from the first conversation to the final release."
      />
      <section className="section">
        <div className="container team-grid">
          {!members.length && <p>{rows ? 'Team profiles will appear here.' : 'Loading…'}</p>}
          {members.map((member, index) => (
            <article className="team-card" key={member.id || member.name}>
              {member.photo ? (
                <img className="team-card__photo" src={media(member.photo)} alt={member.name} />
              ) : (
                <div>{String(index + 1).padStart(2, '0')}</div>
              )}
              <h3>{member.name}</h3>
              <span>{[member.designation, member.department].filter(Boolean).join(' · ')}</span>
              <p>{member.bio}</p>
              {member.skills?.length ? (
                <div className="tech-tags">
                  {member.skills.slice(0, 4).map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              ) : null}
              <div className="team-links">
                {member.email && <a href={'mailto:' + member.email}>Email</a>}
                {/^https?:/.test(member.linkedin_url) && (
                  <a href={member.linkedin_url} target="_blank" rel="noreferrer">
                    LinkedIn ↗
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
