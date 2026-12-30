import { useState } from 'react'

const links = [
  ['About', '#about'],
  ['Skills', '#skills'],
  ['Projects', '#projects'],
  ['Contact', '#contact'],
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="site-header">
      <nav className="nav container" aria-label="Main navigation">
        <a href="#top" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-mark">MA</span>
          <span>Maru Ambachew</span>
        </a>

        <div className="nav-links">
          {links.map(([label, href]) => (
            <a key={label} href={href}>{label}</a>
          ))}
          <a className="nav-cta" href="/Maru-Ambachew-CV.pdf" download>Download CV</a>
        </div>

        <button type="button" className="menu-button" aria-expanded={open} aria-label="Toggle navigation" onClick={() => setOpen((value) => !value)}>
          <span className={open ? 'open' : ''}>
            <i /><i /><i />
          </span>
        </button>
      </nav>

      {open && (
        <div className="mobile-menu">
          <div className="container">
            {links.map(([label, href]) => (
              <a key={label} href={href} className="rounded-lg px-3 py-3 text-slate-300 transition hover:bg-slate-900 hover:text-white" onClick={() => setOpen(false)}>{label}</a>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}
