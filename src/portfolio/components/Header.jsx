import { useState } from 'react'
import Arrow from './Arrow.jsx'

const navLinks = [
  ['About', '#about'],
  ['Work', '#work'],
  ['Experience', '#experience'],
  ['Contact', '#contact'],
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="header">
      <div className="container header-inner">
        <a className="logo" href="#top" aria-label="Paras Bhardwaj, home">paras<span>.</span></a>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? 'Close' : 'Menu'} <span aria-hidden="true">{menuOpen ? '×' : '+'}</span>
        </button>
        <nav id="primary-navigation" className={`navigation ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
          {navLinks.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>
          ))}
          <a className="nav-cta" href="mailto:parasbhardwaj50@gmail.com">Let&apos;s talk <Arrow diagonal /></a>
        </nav>
      </div>
    </header>
  )
}
