import React, { useContext } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router'
import { Auth } from '../context/AuthContext'
import { toast } from 'react-toastify'
const useAuth = () => {
  console.log("use Auth")
  const {registeredUsers,setRegisteredUsers,loggedInUser,setLoggedInUser,showPassword, setShowPassword,showConfirmPassword, setShowConfirmPassword} =  useContext(Auth)
  let navigate = useNavigate()
    
  let {register ,handleSubmit,reset , formState:{errors , isValid},getValues} = useForm()

  // login logic
  let loginFormSubmit = (data)=>{
    let user = registeredUsers.find((val)=>{
        return val.email === data.email && val.password === data.password
    })
    if(!user){
        toast.error("invalid creds or user not found")
        reset();
        return;
    }
    setLoggedInUser(user)
    localStorage.setItem("loggedInUser",JSON.stringify(user));
     toast.success("User loggedin");
     reset()
     navigate("/main")

  }
  // register logic 
  let registerFormSubmit = (data)=>{
    let arr = [...registeredUsers , data];
    setRegisteredUsers(arr);
     alert("user registered successfully");
     setLoggedInUser(data);
     localStorage.setItem("loggedInUser", JSON.stringify(data));
      localStorage.setItem("registeredUsers", JSON.stringify(arr));
      navigate("/main")
      reset();
  }
  return {
    navigate,
    register,
    handleSubmit,
    reset,
    errors,
    loginFormSubmit,
    registerFormSubmit,getValues,showPassword, setShowPassword,showConfirmPassword, setShowConfirmPassword}
  
}

export default useAuth