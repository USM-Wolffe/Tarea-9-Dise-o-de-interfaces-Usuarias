import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { useTranslation } from '../hooks/useTranslation'

export const NavBar = () => {
  const { t } = useTranslation()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navLinkClass = ({ isActive }) => {
    const classes = ['nav-bar__link']
    if (isActive) classes.push('nav-bar__link--active')
    return classes.join(' ')
  }

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  return (
    <nav className='nav-bar'>
      <button className='nav-bar__menu-toggle' onClick={toggleMenu}>
        Menu
      </button>
      <div className={`nav-bar__links ${isMenuOpen ? 'nav-bar__links--open' : ''}`}>
        <NavLink className={navLinkClass} to='/' onClick={() => setIsMenuOpen(false)}>
          {t('nav.inicio')}
        </NavLink>
        <NavLink className={navLinkClass} to='/quienes-somos' onClick={() => setIsMenuOpen(false)}>
          {t('nav.quienesSomos')}
        </NavLink>
        <NavLink className={navLinkClass} to='/areas' onClick={() => setIsMenuOpen(false)}>
          {t('nav.areas')}
        </NavLink>
        <NavLink className={navLinkClass} to='/publicaciones' onClick={() => setIsMenuOpen(false)}>
          {t('nav.publicaciones')}
        </NavLink>
        <NavLink className={navLinkClass} to='/becas' onClick={() => setIsMenuOpen(false)}>
          {t('nav.becas')}
        </NavLink>
        <NavLink className={navLinkClass} to='/contacto' onClick={() => setIsMenuOpen(false)}>
          {t('nav.contacto')}
        </NavLink>
      </div>
    </nav>
  )
}

export default NavBar
