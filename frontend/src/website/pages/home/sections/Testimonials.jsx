import { media } from '@website/utils/useCollection';
export default function Testimonials({ items }) {
  return (
    <section id="testimonials" className="home-section reviews">
      <div className="container">
        <span className="small-label">Testimonials</span>
        <h2>
          In their <em>words.</em>
        </h2>
        <div className="card-grid card-grid--three">
          {items.map((item) => (
            <figure key={item.id}>
              {item.rating > 0 && (
                <span aria-label={item.rating + ' out of 5'}>
                  {'★'.repeat(Math.min(5, item.rating))}
                </span>
              )}
              <blockquote>{item.review}</blockquote>
              <figcaption>
                {item.photo && <img src={media(item.photo)} alt="" loading="lazy" />}
                <div>
                  <strong>{item.name}</strong>
                  <small>{[item.designation, item.organisation].filter(Boolean).join(' · ')}</small>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
