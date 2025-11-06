import React from 'react'
import { Link } from 'react-router-dom'

export const HomePage = () => {
  const areas = [
    {
      nombre: 'Apoyo y Acompañamiento',
      descripcion: 'Servicios de apoyo y acompañamiento estudiantil',
      ruta: '/areas#apoyo'
    },
    {
      nombre: 'Atención Social y Beneficios',
      descripcion: 'Información sobre beneficios estudiantiles',
      ruta: '/areas#social'
    },
    {
      nombre: 'Fomento y Desarrollo Estudiantil',
      descripcion: 'Programas de desarrollo y fomento estudiantil',
      ruta: '/areas#fomento'
    },
    {
      nombre: 'Atención en Salud',
      descripcion: 'Servicios de salud y bienestar estudiantil',
      ruta: '/areas#salud'
    }
  ]

  const noticias = [
    {
      titulo: 'USM realiza con éxito Mes de la Salud Mental 2025 y reafirma el compromiso colectivo por el bienestar',
      fecha: '05 - Noviembre - 2025',
      resumen: 'La universidad completa exitosamente el Mes de la Salud Mental con diversas actividades.'
    },
    {
      titulo: 'Resultados del Sorteo ENCE 2025',
      fecha: '04 - Noviembre - 2025',
      resumen: 'Se publican los resultados del sorteo de beneficios estudiantiles.'
    },
    {
      titulo: 'USM reconoce a estudiantes de primer año por su destacada trayectoria académica',
      fecha: '24 - Octubre - 2025',
      resumen: 'Reconocimiento a estudiantes destacados en Sede Viña del Mar y Campus Casa Central.'
    }
  ]

  const beneficios = [
    { nombre: 'Gratuidad', ruta: '#' },
    { nombre: 'Becas y créditos Mineduc', ruta: '#' },
    { nombre: 'Becas USM', ruta: '#' },
    { nombre: 'Becas Junaeb', ruta: '#' },
    { nombre: 'Portal TNE', ruta: '#' },
    { nombre: 'Crédito Aval del Estado', ruta: '#' }
  ]

  return (
    <div className='home-page'>
      <section className='home-page__hero'>
        <h2 className='home-page__hero-title'>Activación BAES - JUNAEB 2025</h2>
        <h2 className='home-page__hero-title'>Acceso portal SIREB</h2>
      </section>

      <section className='home-page__destacados'>
        <h2 className='home-page__section-title'>Información importante para el estudiante</h2>
        <div className='home-page__cards'>
          <div className='home-page__card'>
            <h3 className='home-page__card-title'>Proceso de Postulación a Becas de mantención internas USM del año 2026</h3>
            <Link to='/publicaciones' className='home-page__card-link'>Ver más</Link>
          </div>
          <div className='home-page__card'>
            <h3 className='home-page__card-title'>Proceso de Postulación de Arancel Ajustado por Nivel socioeconómico 2026</h3>
            <Link to='/publicaciones' className='home-page__card-link'>Ver más</Link>
          </div>
          <div className='home-page__card'>
            <h3 className='home-page__card-title'>Proceso de Renovación de Fondo Solidario Crédito Universitario Mineduc 2026</h3>
            <Link to='/publicaciones' className='home-page__card-link'>Ver más</Link>
          </div>
        </div>
      </section>

      <section className='home-page__areas'>
        <h2 className='home-page__section-title'>Áreas Dirección de Relaciones Estudiantiles</h2>
        <div className='home-page__areas-grid'>
          {areas.map((area, index) => (
            <Link key={index} to={area.ruta} className='home-page__area-card'>
              <h3 className='home-page__area-title'>{area.nombre}</h3>
              <p className='home-page__area-desc'>{area.descripcion}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className='home-page__beneficios'>
        <h2 className='home-page__section-title'>Beneficios Estudiantiles</h2>
        <div className='home-page__beneficios-list'>
          {beneficios.map((beneficio, index) => (
            <a key={index} href={beneficio.ruta} className='home-page__beneficio-link'>
              {beneficio.nombre}
            </a>
          ))}
          <Link to='/becas' className='home-page__beneficio-link home-page__beneficio-link--destacado'>
            Postular a Becas →
          </Link>
        </div>
      </section>

      <section className='home-page__noticias'>
        <div className='home-page__noticias-header'>
          <h2 className='home-page__section-title'>Noticias</h2>
          <Link to='/publicaciones' className='home-page__ver-todo'>Ver todo</Link>
        </div>
        <div className='home-page__noticias-list'>
          {noticias.map((noticia, index) => (
            <article key={index} className='home-page__noticia'>
              <h3 className='home-page__noticia-title'>{noticia.titulo}</h3>
              <p className='home-page__noticia-fecha'>{noticia.fecha}</p>
              <p className='home-page__noticia-resumen'>{noticia.resumen}</p>
            </article>
          ))}
        </div>
      </section>

      <section className='home-page__eventos'>
        <div className='home-page__eventos-header'>
          <h2 className='home-page__section-title'>Eventos</h2>
          <Link to='/publicaciones' className='home-page__ver-todo'>Ver todo</Link>
        </div>
        <p className='home-page__eventos-empty'>No hay eventos publicados.</p>
      </section>
    </div>
  )
}

export default HomePage
