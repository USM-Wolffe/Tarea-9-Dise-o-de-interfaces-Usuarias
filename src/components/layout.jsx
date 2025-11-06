import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import { AuthProvider } from '../contexts/AuthContext'
import { LanguageProvider } from '../contexts/LanguageContext'

import HomePage from '../pages/home_page'
import QuienesSomosPage from '../pages/quienes_somos_page'
import AreasPage from '../pages/areas_page'
import PublicacionesPage from '../pages/publicaciones_page'
import BecasPage from '../pages/becas_page'
import ContactoPage from '../pages/contacto_page'

import Header from '../components/header'
import NavBar from '../components/nav_bar'
import Footer from '../components/footer'

const Layout = () => {
  return (
    <LanguageProvider>
      <AuthProvider>
        <BrowserRouter>
          <div className='layout'>
            <Header />
            <NavBar />
            <main className='layout__page'>
              <Routes>
                <Route path='/' element={<HomePage />} />
                <Route path='/quienes-somos' element={<QuienesSomosPage />} />
                <Route path='/areas' element={<AreasPage />} />
                <Route path='/publicaciones' element={<PublicacionesPage />} />
                <Route path='/becas' element={<BecasPage />} />
                <Route path='/contacto' element={<ContactoPage />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </BrowserRouter>
      </AuthProvider>
    </LanguageProvider>
  )
}

export default Layout
