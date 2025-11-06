import React from 'react'

const Footer = () => {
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

  return (
    <footer className='footer'>
      <div className='footer__content'>
        <div className='footer__sedes'>
          {sedes.map((sede, index) => (
            <div key={index} className='footer__sede'>
              <h3 className='footer__sede-title'>{sede.nombre}</h3>
              <p className='footer__sede-info'>{sede.direccion}</p>
              <p className='footer__sede-info'>{sede.telefono}</p>
              <p className='footer__sede-info'>{sede.email}</p>
            </div>
          ))}
        </div>
        <div className='footer__bottom'>
          <p className='footer__text'>
            Sitio web administrado por la Dirección de Relaciones Estudiantiles
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

