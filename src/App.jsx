import { useEffect, useState } from 'react'
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom'
import Header from './components/Header'
import ProductGrid from './components/ProductGrid'
import HomeUpdates from './components/HomeUpdates'
import { Icon } from './components/Icons'
import ProductsPage from './pages/Products'
import WhatsNewPage from './pages/WhatsNew'

function SectionHeading({ eyebrow, title, copy, light = false }) {
  return (
    <div className={`section-heading ${light ? 'is-light' : ''}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {copy && <p>{copy}</p>}
    </div>
  )
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-grid" />
      <div className="hero-glow" />
      <div className="container hero-layout">
        <div className="hero-copy">
          <div className="hero-kicker"><span className="status-dot" /> INDIAN ENGINEERING. GLOBAL OUTLOOK.</div>
          <h1>Engineering a<br /><em>better</em> tomorrow.</h1>
          <p className="hero-intro">We turn ambitious ideas into technology that makes everyday life cleaner, healthier and more connected.</p>
          <div className="hero-actions">
            <a className="button button-cyan" href="#solutions">Explore our solutions <Icon name="arrow" size={18} /></a>
            <a className="text-link-light" href="#about">Discover Otrinee <span>↓</span></a>
          </div>
          <div className="hero-proof">
            <div className="proof-avatars" aria-hidden="true"><i>O</i><i>+</i><i>∞</i></div>
            <span>Built on trust. <strong>Made for impact.</strong></span>
          </div>
        </div>
        <div className="hero-visual" aria-label="Abstract illustration representing Otrinee engineering and innovation">
          <div className="hero-orbit orbit-a" />
          <div className="hero-orbit orbit-b" />
          <div className="hero-orbit orbit-c" />
          <div className="hero-core">
            <div className="core-ring ring-a" /><div className="core-ring ring-b" />
            <div className="core-logo"><span className="core-mark"><i /><i /><i /></span><span>otrinee</span></div>
            <span className="core-caption">ENGINEERED FOR WHAT’S NEXT</span>
          </div>
          <div className="visual-chip chip-patents"><span className="chip-icon">✳</span><span><b>49</b><small>patents & IPRs</small></span></div>
          <div className="visual-chip chip-iso"><span className="chip-check"><Icon name="check" size={14} /></span><span><b>ISO</b><small>quality assured</small></span></div>
          <div className="visual-coordinate">26° 50' N &nbsp; 80° 56' E<br /><span>MADE IN INDIA</span></div>
        </div>
      </div>
      <div className="hero-bottom container"><span>INNOVATION, WITH INTENTION.</span><a href="#about" aria-label="Scroll to about section">SCROLL TO EXPLORE <span>↓</span></a></div>
    </section>
  )
}

function TrustStrip() {
  const names = ['DPIIT RECOGNIZED', 'MSME · GOVT. OF INDIA', 'DISTRICT INDUSTRY CENTER · UP', 'MADE IN INDIA']
  return (
    <div className="trust-strip">
      <div className="container trust-inner"><span className="trust-label">RECOGNIZED & REGISTERED</span><div className="trust-logos">{names.map((name, i) => <span key={name}><i className={`trust-mark trust-mark-${i}`} />{name}</span>)}</div></div>
    </div>
  )
}

function About() {
  const highlights = [
    { number: '2015', label: 'Established in India' },
    { number: '49', label: 'Patents & IPRs' },
    { number: '95+', label: 'Media features' },
  ]
  return (
    <section className="section about-section" id="about">
      <div className="container about-layout">
        <div className="about-copy">
          <SectionHeading eyebrow="A little about us" title={<>Curiosity is our<br />greatest capability.</>} />
          <p className="body-lead">Otrinee® is an Indian technology and manufacturing company building thoughtful solutions for the world around us.</p>
          <p className="body-copy">Since 2015, we’ve brought research, engineering and manufacturing together to solve real-world challenges across air, water, healthcare, mobility and beyond. We believe progress should be practical, purposeful and built to last.</p>
          <a className="text-link-dark" href="#commitment">Our commitment <Icon name="arrow" size={17} /></a>
          <div className="about-highlights">{highlights.map(({ number, label }) => <div key={label}><strong>{number}</strong><span>{label}</span></div>)}</div>
        </div>
        <div className="about-visual">
          <div className="about-photo photo-main"><div className="photo-grid" /><div className="lab-graphic"><span className="lab-ring" /><span className="lab-ring ring-small" /><span className="lab-spark">✳</span><span className="lab-word">RESEARCH<br />IN MOTION</span></div><span className="photo-label">01 / ALWAYS ASKING WHY</span></div>
          <div className="about-photo photo-side"><div className="side-graphic"><div className="side-gear">✣</div><span>IDEA → IMPACT</span></div></div>
          <div className="about-caption"><span className="caption-line" /> A decade of purposeful innovation</div>
          <div className="about-est">EST.<br /><b>2015</b></div>
        </div>
      </div>
    </section>
  )
}

function Research() {
  const values = [
    { title: 'Ideas worth protecting', value: '49', suffix: 'patents & IPRs', icon: '✳' },
    { title: 'Designing for better', value: '2', suffix: 'R&D laboratories', icon: '⌘' },
    { title: 'Recognized for impact', value: '95+', suffix: 'media features', icon: '↗' },
  ]
  return (
    <section className="research-section">
      <div className="container research-layout">
        <div className="research-intro"><span className="eyebrow eyebrow-on-dark">Research, with purpose</span><h2>Big ideas.<br /><span>Real-world</span><br />difference.</h2><p>Our research and development teams work at the intersection of curiosity and need—turning original thinking into solutions people can rely on.</p><a className="text-link-light" href="#capabilities">See what we can do <Icon name="arrow" size={17} /></a></div>
        <div className="research-stats">{values.map(item => <div className="research-stat" key={item.title}><div className="research-stat-icon">{item.icon}</div><div><span className="stat-label">{item.title}</span><strong>{item.value}</strong><span className="stat-suffix">{item.suffix}</span></div><span className="stat-arrow">↗</span></div>)}</div>
      </div>
    </section>
  )
}

function Capabilities() {
  const capabilities = [
    { n: '01', title: 'Research & development', text: 'Two dedicated laboratories for testing, prototyping and turning new concepts into practical technology.', icon: '⌘' },
    { n: '02', title: 'Manufacturing at scale', text: 'Two owned manufacturing facilities built for quality, precision and dependable production.', icon: '▦' },
    { n: '03', title: 'Engineering & integration', text: 'Three corporate offices bring multidisciplinary engineering together, from bespoke electronics to complete systems.', icon: '⟡' },
    { n: '04', title: 'Service that reaches further', text: 'A network of 800+ service centres supporting customers across 14,000+ pin codes.', icon: '⌖' },
  ]
  return (
    <section className="section capabilities-section" id="capabilities">
      <div className="container">
        <SectionHeading eyebrow="The Otrinee advantage" title={<>From first sketch<br />to the last mile.</>} copy="One connected ecosystem. The expertise and infrastructure to bring better ideas to life." />
        <div className="capability-layout">
          <div className="capability-list">{capabilities.map(item => <article className="capability-card" key={item.n}><span className="capability-number">{item.n}</span><div className="capability-icon">{item.icon}</div><div><h3>{item.title}</h3><p>{item.text}</p></div><Icon className="capability-arrow" name="arrowUp" size={17} /></article>)}</div>
          <div className="capability-map">
            <div className="map-topline"><span>OUR CONNECTED FOOTPRINT</span><span>INDIA · 2025</span></div>
            <div className="map-art" aria-label="Illustrated map of Otrinee's nationwide service network">
              <svg viewBox="0 0 360 420" role="img" aria-label="Abstract connected network across India">
                <path className="india-shape" d="m109 25 21 5 13-9 13 9 18-2 12 13 20-4 10 13 18 2 9 16 18 8-4 18 12 13-2 18 15 8-2 22 13 13-10 18 4 16-13 12-4 24-17 10-7 22-18 7-9 24-18 9-2 30-17 18-12-24-16-11-3-23-18-9-5-21-19-9 2-17-20-8 2-19-16-8 4-17-14-14 3-17-12-13 7-15-8-16 8-12-8-18 13-8-2-16 17-5 5-18 18-1 6-16 16 7 5-16Z" />
                <path className="map-route" d="M115 73 204 125 142 175 219 221 162 290 218 340M204 125 262 96M142 175 85 137M219 221 279 182M162 290 106 258M162 290 218 340" />
                {[[115,73],[204,125],[142,175],[219,221],[162,290],[218,340],[262,96],[85,137],[279,182],[106,258]].map(([cx, cy]) => <g className="map-node" key={`${cx}-${cy}`}><circle className="node-pulse" cx={cx} cy={cy} r="10" /><circle cx={cx} cy={cy} r="4" /></g>)}
              </svg>
              <span className="map-label label-north">NORTH</span><span className="map-label label-south">SOUTH</span>
            </div>
            <div className="map-stats"><div><strong>800<span>+</span></strong><small>service centres</small></div><div><strong>14,000<span>+</span></strong><small>pin codes covered</small></div></div>
            <div className="map-footer"><span><i /> SERVICE NETWORK</span><span><i /> OTRINEE LOCATIONS</span></div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Products() {
  return (
    <section className="section products-section" id="solutions">
      <div className="container">
        <div className="products-heading-row">
          <SectionHeading eyebrow="What we make" title={<>Made to solve<br />what matters.</>} copy="A broad portfolio of technologies. One simple belief: the best solutions make life better." />
          <div className="products-heading-actions">
            <Link className="text-link-dark products-contact-link" to="/products">View all products <Icon name="arrow" size={17} /></Link>
            <a className="text-link-dark products-contact-link" href="#contact">Have a challenge in mind? <Icon name="arrow" size={17} /></a>
          </div>
        </div>
        <ProductGrid limit={6} />
      </div>
    </section>
  )
}

function Certifications() {
  const certifications = ['ISO 9001', 'ISO 14001', 'ISO 13485', 'CE']
  return (
    <section className="cert-section" id="quality">
      <div className="container cert-layout">
        <div className="cert-intro"><span className="eyebrow">Built on trust</span><h2>Quality isn’t a checkbox.<br /><span>It’s our baseline.</span></h2><p>Every product and process is held to rigorous international benchmarks for quality, environmental responsibility and safety.</p></div>
        <div className="cert-grid">{certifications.map((cert, i) => <div className="cert-badge" key={cert}><div className="cert-seal"><span>{i === 3 ? 'CE' : 'ISO'}</span><i>{i === 3 ? '✓' : `0${i + 1}`}</i></div><strong>{cert}</strong><small>{['Quality management', 'Environmental management', 'Medical devices quality', 'European conformity'][i]}</small></div>)}</div>
      </div>
    </section>
  )
}

function Impact() {
  return (
    <section className="section impact-section" id="impact">
      <div className="container">
        <div className="impact-top"><SectionHeading eyebrow="Recognition & reach" title={<>A little recognition.<br />A lot of responsibility.</>} copy="We’re grateful for the trust of our customers, partners and the wider community." /><div className="media-count"><span>IN THE NEWS</span><strong>95<sup>+</sup></strong><p>stories, features<br />& conversations</p></div></div>
        <div className="impact-bottom">
          <div className="awards-panel"><div className="panel-title"><span>01 / AWARDS & HONOURS</span><span>RECOGNITION</span></div><div className="recognition-note"><span className="recognition-symbol">✳</span><div><strong>Recognizing ideas that move us forward.</strong><p>Otrinee’s awards and honours celebrate a commitment to research, engineering and meaningful impact. Verified award details can be added here.</p></div></div></div>
          <div className="reach-panel"><div className="panel-title"><span>02 / WHERE WE WORK</span><span>INDIA & BEYOND</span></div><div className="reach-graphic"><div className="reach-globe"><Icon name="globe" size={88} /></div><div className="reach-stat"><strong>14k<span>+</span></strong><small>pin codes reached</small></div><div className="reach-annotation annotation-one">Built here,<br />for everywhere.</div><div className="reach-annotation annotation-two">PAN-INDIA<br />PRESENCE</div></div><p className="reach-copy">Proudly rooted in India. Reaching more people, places and possibilities with every year.</p></div>
        </div>
      </div>
    </section>
  )
}

function Commitment() {
  return (
    <section className="commitment-section" id="commitment">
      <div className="container commitment-inner">
        <div className="commitment-orb orb-one" /><div className="commitment-orb orb-two" />
        <div className="commitment-copy"><span className="eyebrow eyebrow-on-dark">Our commitment</span><h2>Progress should<br />leave things <em>better.</em></h2><p>We’re committed to engineering with care—for people, for the planet and for the generations that follow.</p><a className="button button-outline" href="#contact">Let’s make a difference <Icon name="arrow" size={17} /></a></div>
        <div className="commitment-seal"><div className="seal-inner"><span>BETTER BY DESIGN</span><strong>✳</strong><small>PEOPLE · PLANET · POSSIBILITY</small></div></div>
      </div>
    </section>
  )
}

function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const handleSubmit = event => {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <section className="section contact-section" id="contact">
      <div className="container contact-layout">
        <div className="contact-copy"><span className="eyebrow">Start a conversation</span><h2>Good things<br />start with <em>hello.</em></h2><p>Have an idea, a challenge or just want to know more? We’d love to hear from you.</p>        <div className="contact-details"><a href="#contact"><span className="contact-icon"><Icon name="mail" size={17} /></span> Send an enquiry using the form</a><a href="#contact"><span className="contact-icon"><Icon name="pin" size={17} /></span> India · Working everywhere</a></div></div>
        <div className="contact-form-wrap">
          {submitted ? (
            <div className="form-success" role="status"><div className="success-check"><Icon name="check" size={25} /></div><span className="eyebrow">Message prepared</span><h3>Thanks for reaching out.</h3><p>Your details have not been transmitted or stored. This demo form works entirely in your browser.</p><button className="text-link-dark" onClick={() => setSubmitted(false)}>Send another message <Icon name="arrow" size={17} /></button></div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-heading"><span>GET IN TOUCH</span><span>WE’LL TAKE IT FROM HERE ↗</span></div>
              <label>Your name<input name="name" type="text" placeholder="How should we address you?" required /></label>
              <label>Email address<input name="email" type="email" placeholder="you@company.com" required /></label>
              <label>What can we help with?<select name="interest" defaultValue="" required><option value="" disabled>Select a topic</option><option>Product enquiry</option><option>Partnership opportunity</option><option>Service & support</option><option>Something else</option></select></label>
              <label>Your message<textarea name="message" rows="3" placeholder="Tell us a little about it..." required /></label>
              <button className="button button-navy" type="submit">Prepare enquiry <Icon name="arrow" size={17} /></button>
              <p className="privacy-note"><Icon name="shield" size={14} /> Demo only: this form does not send or store your information.</p>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand-block"><Link className="brand footer-brand" to="/"><span className="brand-symbol" aria-hidden="true"><i /><i /><i /></span><span className="brand-word">otrinee<span>®</span></span></Link><p>Engineering a better tomorrow.<br />Proudly made in India.</p><span className="footer-founded">INNOVATING SINCE 2015</span></div>
          <div className="footer-nav-group"><span>EXPLORE</span><Link to="/#about">About Otrinee</Link><Link to="/#capabilities">Capabilities</Link><Link to="/products">Our products</Link><Link to="/whats-new">What’s new</Link><Link to="/#impact">Recognition</Link></div>
          <div className="footer-nav-group"><span>GET IN TOUCH</span><Link to="/#contact">Contact us <Icon name="arrowUp" size={14} /></Link><Link to="/#contact">Enquiry form</Link><Link to="/#contact">India · Global reach</Link></div>
          <Link className="back-top" to="/" aria-label="Back to top"><Icon name="arrowUp" size={18} /></Link>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} Otrinee®. All rights reserved.</span><span>THOUGHTFULLY ENGINEERED. PURPOSEFULLY MADE.</span><Link to="/">Back to top ↑</Link></div>
      </div>
    </footer>
  )
}

function HomePage() {
  return (
    <main>
      <Hero />
      <TrustStrip />
      <About />
      <Research />
      <Capabilities />
      <Products />
      <HomeUpdates />
      <Certifications />
      <Impact />
      <Commitment />
      <Contact />
    </main>
  )
}

function SiteLayout() {
  const location = useLocation()

  useEffect(() => {
    if (location.hash) {
      const sectionId = decodeURIComponent(location.hash.slice(1))
      requestAnimationFrame(() => document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' }))
      return
    }
    window.scrollTo(0, 0)
  }, [location.pathname, location.hash])

  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/whats-new" element={<WhatsNewPage />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <SiteLayout />
    </BrowserRouter>
  )
}
