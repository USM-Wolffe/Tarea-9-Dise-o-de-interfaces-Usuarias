import React from 'react'
import { useLanguage } from '../contexts/LanguageContext'
import './LanguageSelector.scss'

const LanguageSelector = () => {
  const { language, changeLanguage } = useLanguage()

  return (
    <div className='language-selector'>
      <button
        className={`language-selector__button ${language === 'es' ? 'language-selector__button--active' : ''}`}
        onClick={() => changeLanguage('es')}
        title='Español'
      >
        ES
      </button>
      <button
        className={`language-selector__button ${language === 'en' ? 'language-selector__button--active' : ''}`}
        onClick={() => changeLanguage('en')}
        title='English'
      >
        EN
      </button>
    </div>
  )
}

export default LanguageSelector

