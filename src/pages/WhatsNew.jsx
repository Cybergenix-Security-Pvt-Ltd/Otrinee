import { useState } from 'react'
import { whatsNew } from '../data/whatsNew'
import { Icon } from '../components/Icons'
import UpdateArtwork from '../components/UpdateArtwork'

function NewsCard({ update, featured = false }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <article className={`update-card ${featured ? 'update-card-featured' : ''}`}>
      <UpdateArtwork visual={update.visual} />
      <div className="update-card-copy">
        <div className="update-meta">
          <span className="update-category">{update.category}</span>
          <span className="update-publication">{update.publication}</span>
        </div>
        <h2>{update.title}</h2>
        <p>{update.summary}</p>
        {expanded && <p className="update-details">{update.details}</p>}
        <button
          className="update-read-more"
          type="button"
          aria-expanded={expanded}
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? 'Read less' : 'Read more'} <Icon name={expanded ? 'close' : 'arrow'} size={16} />
        </button>
      </div>
    </article>
  )
}

export default function WhatsNewPage() {
  const [featured, ...updates] = whatsNew

  return (
    <main className="whats-new-page">
      <section className="page-hero whats-new-hero">
        <div className="hero-grid" />
        <div className="container whats-new-hero-layout">
          <div className="page-hero-content">
            <span className="eyebrow eyebrow-on-dark">Notes from Otrinee</span>
            <h1>What’s New<br /><em>at Otrinee®</em></h1>
            <p>Company updates, ideas and milestones from our work in engineering and innovation.</p>
            <span className="page-hero-index">02 — COMPANY JOURNAL</span>
          </div>
          <div className="whats-new-hero-visual" aria-label="Otrinee innovation profile: 49 patents and intellectual property rights, two research and development laboratories">
            <div className="news-hero-orbit news-orbit-one" />
            <div className="news-hero-orbit news-orbit-two" />
            <div className="news-hero-core"><span>OTRINEE</span><strong>✳</strong><small>IDEAS INTO IMPACT</small></div>
            <div className="news-hero-stat news-stat-patents"><strong>49</strong><span>patents & IPRs</span></div>
            <div className="news-hero-stat news-stat-labs"><strong>02</strong><span>R&D laboratories</span></div>
          </div>
        </div>
      </section>
      <section className="section updates-section">
        <div className="container">
          <div className="updates-intro">
            <div className="section-heading">
              <span className="eyebrow">The latest from Otrinee</span>
              <h2>Ideas in motion.<br />Progress in practice.</h2>
            </div>
            <p>Company-profile highlights drawn from the information currently available on this website. Formal announcements, source links and publication dates can be added as they are verified.</p>
          </div>
          <div className="featured-update">
            <div className="featured-label"><span>FEATURED COMPANY UPDATE</span><span>PROFILE · UNDATED</span></div>
            <NewsCard update={featured} featured />
          </div>
          <div className="updates-grid">
            {updates.map(update => <NewsCard key={update.id} update={update} />)}
          </div>
          <p className="updates-disclaimer">No specific product launch, event, award or patent-announcement details were provided in the existing website content. We’ll only publish those updates when verified information is available.</p>
        </div>
      </section>
    </main>
  )
}
