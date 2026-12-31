import React, { useContext } from 'react'
import Navbar from '../components/Navbar'
import { Outlet } from 'react-router'
import FakeApi from '../config/FakeApi'
import CartDrawer from '../components/CartDrawer'
import Footer from '../components/Footer'
import { useLocation  } from 'react-router'
import { useEffect } from 'react'

const MainLayout = () => {
 const { pathname } = useLocation()

useEffect(() => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  })
}, [pathname])
  return (
    <div>
        <Navbar/>
        <FakeApi/>
        <CartDrawer/>
       
        <Outlet/>
         <Footer/>
    </div>
  )
}

export default MainLayout