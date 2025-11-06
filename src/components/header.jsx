import React from 'react'
import { Link } from 'react-router-dom'
import UserMenu from './UserMenu'
import LanguageSelector from './LanguageSelector'
import { useTranslation } from '../hooks/useTranslation'

const Header = () => {
  const { t } = useTranslation()

  return (
    <header className='header'>
      <div className='header__top'>
        <Link to='/' className='header__logo'>
          <span className='header__logo-text'>USM.cl</span>
        </Link>
        <div className='header__right'>
          <div className='header__links'>
            <a href='#' className='header__link'>{t('header.accesibilidad')}</a>
            <a href='#' className='header__link'>{t('header.sireb')}</a>
          </div>
          <LanguageSelector />
          <UserMenu />
        </div>
      </div>
    </header>
  )
}

export default Header

