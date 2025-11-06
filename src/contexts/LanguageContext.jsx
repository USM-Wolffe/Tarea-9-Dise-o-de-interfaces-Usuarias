import React, { createContext, useContext, useState, useEffect } from 'react'

const LanguageContext = createContext()

export const useLanguage = () => {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage debe usarse dentro de LanguageProvider')
  }
  return context
}

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(() => {
    // Obtener idioma guardado o usar español por defecto
    const saved = localStorage.getItem('language')
    return saved || 'es'
  })

  useEffect(() => {
    // Guardar idioma en localStorage
    localStorage.setItem('language', language)
  }, [language])

  const changeLanguage = (lang) => {
    setLanguage(lang)
  }

  const value = {
    language,
    changeLanguage
  }

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

