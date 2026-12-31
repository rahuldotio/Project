import React from 'react'
import Navbar from './components/Navbar'
import Section1 from './pages/Home'
import FakeApi from './config/FakeApi'
import AppRoutes from './routes/AppRoutes'
import Footer from './components/Footer'

const App = () => {
  return (
    <div>
      <AppRoutes/>
      <Footer/>
    </div>
  )
}

export default App