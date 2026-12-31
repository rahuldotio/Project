import React from 'react'
import Navbar from '../components/Navbar'
import { Outlet } from 'react-router'
import FakeApi from '../config/FakeApi'
import CartDrawer from '../pages/CartDrawer'

const MainLayout = () => {
  return (
    <div>
        <Navbar/>
        <FakeApi/>
        <CartDrawer/>
        <Outlet/>
    </div>
  )
}

export default MainLayout