import React from 'react'

export const AreasPage = () => {
  const areas = [
    {
      id: 'apoyo',
      nombre: 'Apoyo y Acompañamiento',
      descripcion: 'Brindamos apoyo integral a los estudiantes durante su trayectoria universitaria, ofreciendo acompañamiento personalizado y recursos para su desarrollo académico y personal.',
      servicios: [
        'Acompañamiento estudiantil',
        'Orientación vocacional',
        'Apoyo académico',
        'Recursos de aprendizaje'
      ]
    },
    {
      id: 'social',
      nombre: 'Atención Social y Beneficios',
      descripcion: 'Gestionamos y facilitamos el acceso a beneficios estudiantiles, becas y programas de apoyo económico para nuestros estudiantes.',
      servicios: [
        'Postulación a becas',
        'Renovación de beneficios',
        'Información sobre créditos',
        'Asesoría en beneficios estudiantiles'
      ]
    },
    {
      id: 'fomento',
      nombre: 'Fomento y Desarrollo Estudiantil',
      descripcion: 'Promovemos el desarrollo integral de los estudiantes a través de programas, actividades y espacios que fomenten su crecimiento personal y profesional.',
      servicios: [
        'Programas de desarrollo estudiantil',
        'Actividades extracurriculares',
        'Fondos concursables',
        'Liderazgo estudiantil'
      ]
    },
    {
      id: 'salud',
      nombre: 'Atención en Salud',
      descripcion: 'Proporcionamos servicios de salud física y mental, promoviendo el bienestar integral de nuestros estudiantes.',
      servicios: [
        'Atención en salud mental',
        'Servicios de salud física',
        'Prevención y promoción',
        'Emergencias en salud mental'
      ]
    }
  ]

  return (
    <div className='areas-page'>
      <h1 className='areas-page__title'>Áreas</h1>
      <div className='areas-page__content'>
        {areas.map((area) => (
          <section key={area.id} id={area.id} className='areas-page__area'>
            <h2 className='areas-page__area-title'>{area.nombre}</h2>
            <p className='areas-page__area-desc'>{area.descripcion}</p>
            <h3 className='areas-page__area-subtitle'>Servicios:</h3>
            <ul className='areas-page__area-servicios'>
              {area.servicios.map((servicio, index) => (
                <li key={index} className='areas-page__area-servicio'>{servicio}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  )
}

export default AreasPage

