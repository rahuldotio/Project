import { createContext, useState } from "react";

export const Auth =  createContext();
export const AuthProvider = ({children})=>{
    console.log("Auth Context")
   const [registeredUsers, setRegisteredUsers] = useState(JSON.parse(localStorage.getItem("registeredUsers"))||[])
   const [loggedInUser, setLoggedInUser] = useState(JSON.parse(localStorage.getItem("loggedInUser")))
   const [showPassword, setShowPassword] = useState(false)
   const [showConfirmPassword, setShowConfirmPassword] = useState(false)
   const [cartOpen, setCartOpen] = useState(false)



   console.log("logged user ->" , loggedInUser);
   console.log("registeredUser-> ", registeredUsers);
    return (
        <Auth.Provider value={{registeredUsers,showPassword, setShowPassword,setRegisteredUsers,loggedInUser,setLoggedInUser,showConfirmPassword, setShowConfirmPassword,cartOpen, setCartOpen, }}>
            {children}
        </Auth.Provider>
    )
}