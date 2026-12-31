import React, { useContext } from 'react'
import { Auth } from '../context/AuthContext';
import { Outlet } from 'react-router';
import { Navigate } from 'react-router';
const ProtectedRoute = () => {
  const {loggedInUser} = useContext(Auth);
  console.log("Protected ROute")

  if(!loggedInUser){
    return <Navigate to = {"/"}/>
  }
  return <Outlet/>
}

export default ProtectedRoute