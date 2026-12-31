import React from 'react'
import { Outlet } from 'react-router'

const AuthLayout = () => {
  return (
    <div className='text-white'>
        <Outlet/>
    </div>
  )
}

export default AuthLayout