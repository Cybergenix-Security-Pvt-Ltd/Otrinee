import { useState } from 'react'
import { Icon } from './Icons'

const links = [
  ['About', '#about'],
  ['Capabilities', '#capabilities'],
  ['Solutions', '#solutions'],
  ['Impact', '#impact'],
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="brand" href="#home" aria-label="Otrinee home" onClick={closeMenu}>
          <span className="brand-symbol" aria-hidden="true"><i /><i /><i /></span>
          <span className="brand-word">otrinee<span>®</span></span>
        </a>
        <button
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <Icon name={menuOpen ? 'close' : 'menu'} />
        </button>
        <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
          {links.map(([label, href]) => (
            <a href={href} key={href} onClick={closeMenu}>{label}</a>
          ))}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Let’s talk <Icon name="arrowUp" size={16} /></a>
        </nav>
      </div>
    </header>
  )
}
