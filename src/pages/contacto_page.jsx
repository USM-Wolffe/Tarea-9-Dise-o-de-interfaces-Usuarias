import React from 'react'

export const ContactoPage = () => {
  const sedes = [
    {
      nombre: 'Campus Casa Central Valparaíso',
      direccion: 'Av. España 1680, Edificio R, Valparaíso',
      telefono: '(+56 32) 2652 889',
      email: 'info.rree@usm.cl'
    },
    {
      nombre: 'Campus San Joaquín',
      direccion: 'Av. Vicuña Mackenna 3939, Edificio F, San Joaquín, Santiago',
      telefono: '(+56-2) 23037070',
      email: 'rree.cssj@usm.cl'
    },
    {
      nombre: 'Campus Vitacura',
      direccion: 'Av. Santa María 6400, Edificio A, Vitacura, Santiago',
      telefono: '(+56-2) 32028070',
      email: 'rree.csv@usm.cl'
    },
    {
      nombre: 'Sede Viña del Mar',
      direccion: 'Av. Federico Santa María 6090, Edificio B, Viña del Mar',
      telefono: '(+56-32) 2277881 / (+56-32) 2277891',
      email: 'consultasbienestar.jmc@usm.cl'
    },
    {
      nombre: 'Sede Concepción',
      direccion: 'Arteaga Alemparte 943, Edificio H, Hualpén, Concepción',
      telefono: '(+56-41) 2407622',
      email: 'rree.concepcion@usm.cl'
    }
  ]

  const portales = [
    { nombre: 'Portal SIREB y Chat', descripcion: 'Sistema de información y atención en línea' },
    { nombre: 'Portal Fondos Concursables', descripcion: 'Información sobre fondos concursables estudiantiles' },
    { nombre: 'Portal de Desarrollo Estudiantil', descripcion: 'Recursos y programas de desarrollo estudiantil' }
  ]

  return (
    <div className='contacto-page'>
      <h1 className='contacto-page__title'>Contacto</h1>
      
      <section className='contacto-page__sedes'>
        <h2 className='contacto-page__section-title'>Canales de contacto de la Dirección de Relaciones Estudiantiles</h2>
        <div className='contacto-page__sedes-grid'>
          {sedes.map((sede, index) => (
            <div key={index} className='contacto-page__sede'>
              <h3 className='contacto-page__sede-nombre'>{sede.nombre}</h3>
              <p className='contacto-page__sede-info'>
                <strong>Dirección:</strong> {sede.direccion}
              </p>
              <p className='contacto-page__sede-info'>
                <strong>Teléfono:</strong> {sede.telefono}
              </p>
              <p className='contacto-page__sede-info'>
                <strong>Email:</strong> <a href={`mailto:${sede.email}`}>{sede.email}</a>
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className='contacto-page__portales'>
        <h2 className='contacto-page__section-title'>Portales de servicios</h2>
        <div className='contacto-page__portales-list'>
          {portales.map((portal, index) => (
            <div key={index} className='contacto-page__portal'>
              <h3 className='contacto-page__portal-nombre'>{portal.nombre}</h3>
              <p className='contacto-page__portal-desc'>{portal.descripcion}</p>
            </div>
          ))}
        </div>
      </section>

      <section className='contacto-page__emergencias'>
        <h2 className='contacto-page__section-title'>¿Qué hacer ante emergencias en salud mental al interior de la universidad?</h2>
        <p className='contacto-page__emergencias-text'>
          Conoce cómo identificar señales y dónde derivar. Para emergencias en salud mental, 
          contacta inmediatamente con la Dirección de Relaciones Estudiantiles de tu sede o campus.
        </p>
      </section>
    </div>
  )
}

export default ContactoPage

