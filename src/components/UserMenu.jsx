import React, { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { useTranslation } from '../hooks/useTranslation'
import LoginModal from './LoginModal'
import './UserMenu.scss'

const UserMenu = () => {
  const { user, logout, isAuthenticated } = useAuth()
  const { t } = useTranslation()
  const [showLoginModal, setShowLoginModal] = useState(false)

  if (isAuthenticated) {
    return (
      <div className='user-menu'>
        <span className='user-menu__name'>{t('header.hola')}, {user.nombre}</span>
        <button className='user-menu__button' onClick={logout}>
          {t('header.cerrarSesion')}
        </button>
      </div>
    )
  }

  return (
    <>
      <button className='user-menu__button user-menu__button--login' onClick={() => setShowLoginModal(true)}>
        {t('header.iniciarSesion')}
      </button>
      <LoginModal isOpen={showLoginModal} onClose={() => setShowLoginModal(false)} />
    </>
  )
}

export default UserMenu

