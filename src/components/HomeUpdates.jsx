import { Link } from 'react-router-dom'
import { whatsNew } from '../data/whatsNew'
import UpdateArtwork from './UpdateArtwork'
import { Icon } from './Icons'

export default function HomeUpdates() {
  return (
    <section className="section homepage-updates" id="updates">
      <div className="container">
        <div className="homepage-updates-heading">
          <div className="section-heading">
            <span className="eyebrow">Notes from Otrinee</span>
            <h2>What’s new<br />at Otrinee®.</h2>
            <p>Research, ideas and milestones from the work we do.</p>
          </div>
          <Link className="button button-navy" to="/whats-new">
            Explore what’s new <Icon name="arrow" size={17} />
          </Link>
        </div>
        <div className="homepage-updates-grid">
          {whatsNew.slice(0, 3).map(update => (
            <article className="homepage-update-card" key={update.id}>
              <Link to="/whats-new" aria-label={`Read more about ${update.title}`}>
                <UpdateArtwork visual={update.visual} />
                <div className="homepage-update-copy">
                  <div className="update-meta">
                    <span className="update-category">{update.category}</span>
                    <span className="update-publication">{update.publication}</span>
                  </div>
                  <h3>{update.title}</h3>
                  <p>{update.summary}</p>
                  <span className="homepage-update-link">Read more <Icon name="arrow" size={15} /></span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
