import React from 'react'

export const PublicacionesPage = () => {
  const publicaciones = [
    {
      tipo: 'Noticia',
      titulo: 'USM realiza con éxito Mes de la Salud Mental 2025 y reafirma el compromiso colectivo por el bienestar',
      fecha: '05 - Noviembre - 2025',
      contenido: 'La Universidad Técnica Federico Santa María completó exitosamente el Mes de la Salud Mental 2025, reafirmando su compromiso con el bienestar integral de la comunidad estudiantil. Durante todo el mes se realizaron diversas actividades, talleres y charlas enfocadas en promover la salud mental y el autocuidado.'
    },
    {
      tipo: 'Noticia',
      titulo: 'Resultados del Sorteo ENCE 2025',
      fecha: '04 - Noviembre - 2025',
      contenido: 'Se han publicado los resultados del sorteo de beneficios estudiantiles ENCE 2025. Los estudiantes pueden consultar los resultados a través del portal SIREB.'
    },
    {
      tipo: 'Noticia',
      titulo: 'USM reconoce a estudiantes de primer año por su destacada trayectoria académica en Sede Viña del Mar y Campus Casa Central Valparaíso',
      fecha: '24 - Octubre - 2025',
      contenido: 'La universidad reconoció a estudiantes de primer año que han demostrado una destacada trayectoria académica durante su primer semestre en las sedes de Viña del Mar y Campus Casa Central Valparaíso.'
    },
    {
      tipo: 'Documento',
      titulo: 'Reglamento Institucional de Derechos, Deberes y Disciplina del Estudiantado (Decreto de Rectoría N° 056/2024)',
      fecha: '2024',
      contenido: 'Documento oficial que establece los derechos, deberes y normativas disciplinarias para el estudiantado de la universidad.'
    },
    {
      tipo: 'Información',
      titulo: 'Proceso de Postulación a Becas de mantención internas USM del año 2026',
      fecha: '2025',
      contenido: 'Información sobre el proceso de postulación a becas de mantención internas para el año 2026. Incluye requisitos, fechas importantes y documentación necesaria.'
    },
    {
      tipo: 'Información',
      titulo: 'Proceso de Postulación de Arancel Ajustado por Nivel socioeconómico 2026',
      fecha: '2025',
      contenido: 'Detalles sobre el proceso de postulación para arancel ajustado según nivel socioeconómico para el año académico 2026.'
    }
  ]

  return (
    <div className='publicaciones-page'>
      <h1 className='publicaciones-page__title'>Publicaciones</h1>
      <div className='publicaciones-page__content'>
        {publicaciones.map((publicacion, index) => (
          <article key={index} className='publicaciones-page__item'>
            <span className='publicaciones-page__item-tipo'>{publicacion.tipo}</span>
            <h2 className='publicaciones-page__item-titulo'>{publicacion.titulo}</h2>
            <p className='publicaciones-page__item-fecha'>{publicacion.fecha}</p>
            <p className='publicaciones-page__item-contenido'>{publicacion.contenido}</p>
          </article>
        ))}
      </div>
    </div>
  )
}

export default PublicacionesPage

