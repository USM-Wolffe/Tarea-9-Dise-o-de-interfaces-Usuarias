import { useLanguage } from '../contexts/LanguageContext'
import { translations } from '../translations'

export const useTranslation = () => {
  const { language } = useLanguage()
  
  const t = (key) => {
    const keys = key.split('.')
    let value = translations[language]
    
    for (const k of keys) {
      if (value && value[k]) {
        value = value[k]
      } else {
        // Si no encuentra la traducción, intenta en español como fallback
        value = translations.es
        for (const k2 of keys) {
          if (value && value[k2]) {
            value = value[k2]
          } else {
            return key // Retorna la clave si no encuentra traducción
          }
        }
        break
      }
    }
    
    return typeof value === 'string' ? value : key
  }
  
  return { t, language }
}

