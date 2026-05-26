import { useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import './Header.css'

const NAV_LINKS = [
  { to: '/', label: 'Dashboard', end: true },
  { to: '/calendario', label: 'Calendario' },
  { to: '/selecciones', label: 'Selecciones' },
  { to: '/clasificacion', label: 'Clasificación' },
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  const toggleMenu = () => setMenuOpen(prev => !prev)
  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="header">
      <div className="header-inner">
        <div className="header-brand">
          <span className="header-trophy">⚽</span>
          <span className="header-title">Mundial <strong>2026</strong></span>
        </div>

        {/* Desktop nav */}
        <nav className="header-nav" aria-label="Navegación principal">
          {NAV_LINKS.map(({ to, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
            >
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Hamburger button — visible solo en móvil */}
        <button
          className={`hamburger${menuOpen ? ' hamburger--open' : ''}`}
          onClick={toggleMenu}
          aria-label="Abrir menú"
          aria-expanded={menuOpen}
        >
          <span className="hamburger-bar" />
          <span className="hamburger-bar" />
          <span className="hamburger-bar" />
        </button>
      </div>

      {/* Mobile menu */}
      <nav
        className={`mobile-menu${menuOpen ? ' mobile-menu--open' : ''}`}
        aria-hidden={!menuOpen}
      >
        {NAV_LINKS.map(({ to, label, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) => isActive ? 'mobile-link active' : 'mobile-link'}
            onClick={closeMenu}
          >
            {label}
          </NavLink>
        ))}
      </nav>
    </header>
  )
}
