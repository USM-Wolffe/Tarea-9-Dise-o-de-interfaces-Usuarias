import React, { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { useTranslation } from '../hooks/useTranslation'
import './LoginModal.scss'

const LoginModal = ({ isOpen, onClose }) => {
  const { login } = useAuth()
  const { t } = useTranslation()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [rut, setRut] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    // Validación básica
    if (!email || !password) {
      setError(t('login.error'))
      setLoading(false)
      return
    }

    // Simulación de login (solo frontend)
    setTimeout(() => {
      const result = login({ email, password, rut })
      if (result.success) {
        setEmail('')
        setPassword('')
        setRut('')
        onClose()
      } else {
        setError(t('login.error'))
      }
      setLoading(false)
    }, 500)
  }

  if (!isOpen) return null

  return (
    <div className='login-modal__overlay' onClick={onClose}>
      <div className='login-modal' onClick={(e) => e.stopPropagation()}>
        <button className='login-modal__close' onClick={onClose}>×</button>
        <h2 className='login-modal__title'>{t('login.titulo')}</h2>
        <p className='login-modal__subtitle'>{t('login.subtitulo')}</p>
        
        <form onSubmit={handleSubmit} className='login-modal__form'>
          <div className='login-modal__field'>
            <label htmlFor='email' className='login-modal__label'>
              {t('login.email')}
            </label>
            <input
              id='email'
              type='email'
              className='login-modal__input'
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t('login.emailPlaceholder')}
              required
            />
          </div>

          <div className='login-modal__field'>
            <label htmlFor='rut' className='login-modal__label'>
              {t('login.rut')}
            </label>
            <input
              id='rut'
              type='text'
              className='login-modal__input'
              value={rut}
              onChange={(e) => setRut(e.target.value)}
              placeholder={t('login.rutPlaceholder')}
            />
          </div>

          <div className='login-modal__field'>
            <label htmlFor='password' className='login-modal__label'>
              {t('login.password')}
            </label>
            <input
              id='password'
              type='password'
              className='login-modal__input'
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={t('login.passwordPlaceholder')}
              required
            />
          </div>

          {error && <div className='login-modal__error'>{error}</div>}

          <button
            type='submit'
            className='login-modal__button'
            disabled={loading}
          >
            {loading ? t('login.iniciando') : t('login.iniciar')}
          </button>

          <p className='login-modal__note'>
            {t('login.nota')}
          </p>
        </form>
      </div>
    </div>
  )
}

export default LoginModal

