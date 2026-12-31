import { createContext, useState } from "react";

export const Auth =  createContext();
export const AuthProvider = ({children})=>{
   const [registeredUsers, setRegisteredUsers] = useState(JSON.parse(localStorage.getItem("registeredUsers"))||[])
   const [loggedInUser, setLoggedInUser] = useState(JSON.parse(localStorage.getItem("loggedInUser")))
   const [showPassword, setShowPassword] = useState(false)
   const [showConfirmPassword, setShowConfirmPassword] = useState(false)
   

    return (
        <Auth.Provider value={{registeredUsers,showPassword, setShowPassword,setRegisteredUsers,loggedInUser,setLoggedInUser,showConfirmPassword, setShowConfirmPassword}}>
            {children}
        </Auth.Provider>
    )
}