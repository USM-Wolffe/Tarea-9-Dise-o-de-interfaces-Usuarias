import React, { useState, useEffect } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { useTranslation } from '../hooks/useTranslation'
import { becas } from '../data/becas'
import LoginModal from '../components/LoginModal'

export const BecasPage = () => {
  const { isAuthenticated } = useAuth()
  const { t, language } = useTranslation()
  const [selectedBeca, setSelectedBeca] = useState(null)
  const [showLoginModal, setShowLoginModal] = useState(false)
  const [filtroTipo, setFiltroTipo] = useState(t('becas.todas'))
  const [postulaciones, setPostulaciones] = useState(() => {
    const saved = localStorage.getItem('postulaciones')
    return saved ? JSON.parse(saved) : []
  })

  useEffect(() => {
    // Actualizar el filtro cuando cambie el idioma
    if (filtroTipo === 'Todas' || filtroTipo === 'All') {
      setFiltroTipo(t('becas.todas'))
    }
  }, [language, t])

  const tiposBecas = [t('becas.todas'), ...new Set(becas.map(b => b.tipo))]

  const becasFiltradas = filtroTipo === t('becas.todas')
    ? becas
    : becas.filter(b => b.tipo === filtroTipo)

  const handlePostular = (beca) => {
    if (!isAuthenticated) {
      setShowLoginModal(true)
      return
    }

    // Verificar si ya postuló
    const yaPostulo = postulaciones.some(p => p.becaId === beca.id)
    if (yaPostulo) {
      alert(t('becas.yaPostulasteBeca'))
      return
    }

    // Agregar postulación
    const nuevaPostulacion = {
      becaId: beca.id,
      becaNombre: beca.nombre,
      fechaPostulacion: new Date().toISOString().split('T')[0],
      estado: 'En revisión'
    }

    const nuevasPostulaciones = [...postulaciones, nuevaPostulacion]
    setPostulaciones(nuevasPostulaciones)
    localStorage.setItem('postulaciones', JSON.stringify(nuevasPostulaciones))
    alert(t('becas.postulacionExitosa').replace('{nombre}', beca.nombre))
    setSelectedBeca(null)
  }

  const yaPostulo = (becaId) => {
    return postulaciones.some(p => p.becaId === becaId)
  }

  const formatearFecha = (fecha) => {
    const date = new Date(fecha)
    const locale = language === 'en' ? 'en-US' : 'es-CL'
    return date.toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric' })
  }

  return (
    <div className='becas-page'>
      <h1 className='becas-page__title'>{t('becas.titulo')}</h1>
      <p className='becas-page__subtitle'>
        {t('becas.subtitulo')}
        {!isAuthenticated && (
          <span className='becas-page__login-required'>
            {' '}{t('becas.loginRequerido')} <button onClick={() => setShowLoginModal(true)} className='becas-page__login-link'>{t('becas.loginLink')}</button> {t('becas.loginRequerido2')}
          </span>
        )}
      </p>

      <div className='becas-page__filtros'>
        <label className='becas-page__filtro-label'>
          {t('becas.filtrarPor')}
          <select
            className='becas-page__filtro-select'
            value={filtroTipo}
            onChange={(e) => setFiltroTipo(e.target.value)}
          >
            {tiposBecas.map(tipo => (
              <option key={tipo} value={tipo}>{tipo}</option>
            ))}
          </select>
        </label>
      </div>

      <div className='becas-page__grid'>
        {becasFiltradas.map(beca => (
          <div key={beca.id} className='becas-page__card'>
            <div className='becas-page__card-header'>
              <span className={`becas-page__estado becas-page__estado--${beca.estado.toLowerCase()}`}>
                {t(`becas.estado.${beca.estado.toLowerCase()}`)}
              </span>
              <span className='becas-page__tipo'>{beca.tipo}</span>
            </div>
            <h3 className='becas-page__card-title'>{beca.nombre}</h3>
            <p className='becas-page__card-desc'>{beca.descripcion}</p>
            <div className='becas-page__card-info'>
              <div className='becas-page__info-item'>
                <strong>{t('becas.monto')}:</strong> {beca.monto}
              </div>
              <div className='becas-page__info-item'>
                <strong>{t('becas.cupos')}:</strong> {beca.cupos}
              </div>
              <div className='becas-page__info-item'>
                <strong>{t('becas.fechaCierre')}:</strong> {formatearFecha(beca.fechaCierre)}
              </div>
            </div>
            <div className='becas-page__card-actions'>
              <button
                className='becas-page__button becas-page__button--ver'
                onClick={() => setSelectedBeca(beca)}
              >
                {t('becas.verDetalles')}
              </button>
              {yaPostulo(beca.id) ? (
                <span className='becas-page__postulado'>{t('becas.yaPostulaste')}</span>
              ) : (
                <button
                  className='becas-page__button becas-page__button--postular'
                  onClick={() => handlePostular(beca)}
                >
                  {t('becas.postular')}
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {selectedBeca && (
        <div className='becas-page__modal-overlay' onClick={() => setSelectedBeca(null)}>
          <div className='becas-page__modal' onClick={(e) => e.stopPropagation()}>
            <button className='becas-page__modal-close' onClick={() => setSelectedBeca(null)}>×</button>
            <h2 className='becas-page__modal-title'>{selectedBeca.nombre}</h2>
            <div className='becas-page__modal-content'>
              <div className='becas-page__modal-section'>
                <h3>{t('becas.descripcion')}</h3>
                <p>{selectedBeca.descripcion}</p>
              </div>
              <div className='becas-page__modal-section'>
                <h3>{t('becas.requisitos')}</h3>
                <ul className='becas-page__requisitos-list'>
                  {selectedBeca.requisitos.map((req, index) => (
                    <li key={index}>{req}</li>
                  ))}
                </ul>
              </div>
              <div className='becas-page__modal-section'>
                <h3>{t('becas.informacion')}</h3>
                <div className='becas-page__modal-info'>
                  <p><strong>{t('becas.tipo')}:</strong> {selectedBeca.tipo}</p>
                  <p><strong>{t('becas.monto')}:</strong> {selectedBeca.monto}</p>
                  <p><strong>{t('becas.cupos')}:</strong> {selectedBeca.cupos}</p>
                  <p><strong>{t('becas.fechaInicio')}:</strong> {formatearFecha(selectedBeca.fechaInicio)}</p>
                  <p><strong>{t('becas.fechaCierre')}:</strong> {formatearFecha(selectedBeca.fechaCierre)}</p>
                </div>
              </div>
            </div>
            <div className='becas-page__modal-actions'>
              {yaPostulo(selectedBeca.id) ? (
                <span className='becas-page__postulado'>{t('becas.yaPostulasteBeca')}</span>
              ) : (
                <button
                  className='becas-page__button becas-page__button--postular'
                  onClick={() => {
                    handlePostular(selectedBeca)
                    setSelectedBeca(null)
                  }}
                >
                  {t('becas.postularBeca')}
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      <LoginModal isOpen={showLoginModal} onClose={() => setShowLoginModal(false)} />
    </div>
  )
}

export default BecasPage

