import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Icon } from './Icons'

const links = [
  ['Home', '/'],
  ['About Us', '/#about'],
  ['Products', '/products'],
  ["What's New", '/whats-new'],
  ['Capabilities', '/#capabilities'],
  ['Quality', '/#quality'],
  ['Contact Us', '/#contact'],
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  const closeMenu = () => setMenuOpen(false)
  const currentPage = location.pathname === '/'
    ? location.hash || '/'
    : location.pathname

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link className="brand" to="/" aria-label="Otrinee home" onClick={closeMenu}>
          <span className="brand-symbol" aria-hidden="true"><i /><i /><i /></span>
          <span className="brand-word">otrinee<span>®</span></span>
        </Link>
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
            <Link
              aria-current={currentPage === href ? 'page' : undefined}
              className={currentPage === href ? 'is-active' : ''}
              to={href}
              key={href}
              onClick={closeMenu}
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}
