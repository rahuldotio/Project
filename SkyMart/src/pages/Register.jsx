import React from "react";

import { Zap, Mail, User, Lock ,Eye } from "lucide-react";
import useAuth from "../hooks/useAuth";
const Register = () => {

  console.log("Register Page")
  const {
    navigate,
    register,
    handleSubmit,
    reset,
    errors,
    loginFormSubmit,
    registerFormSubmit,
    getValues,showPassword,setShowPassword,showConfirmPassword, setShowConfirmPassword
  } = useAuth();
  return (
    <div className="flex justify-center items-center">
      <div className="w-full  lg:w-1/2 min-h-screen flex flex-col  justify-center items-center text-white ">
        <div className=" py-4 flex  gap-1">
          <Zap
            size={24}
            color="#C8F402"
            fill="black"
            className="bg-[#C8F402] rounded-xl"
          />
          <span className="text-xl">
            Sky<span>Mart</span>
          </span>
        </div>
        <div className="w-[90%] max-w-[420px] flex flex-col justify-center items-start border border-gray-300 bg-gray-400/20 p-4  rounded-3xl  ">
          <h1 className="font-syne text-2xl">Sign in</h1>
          <p className="font-sans text-white/50">
            Enter your credentials to continue
          </p>

          <form
            onSubmit={handleSubmit(registerFormSubmit)}
            className="flex flex-col w-full p-6 gap-2"
          >




            <div className="flex items-center h-12 px-3 w-full rounded-xl border border-[#303030] bg-[#1e1e1e] focus-within:border-[#c8ff00] transition-colors">
              <User size={16} className="text-gray-500" />

              <input
                {...register("name", {
                  required: "name is required",
                })}
                type="text"
                placeholder="Full Name"
                className="w-full bg-transparent outline-none border-none pl-2 text-sm text-white placeholder:text-gray-500 placeholder:text-start"
              />
            </div>


            {errors.name && (
              <p className="text-red-500">{errors.name.message}</p>
            )}






            <div className="flex items-center h-12 px-3 w-full rounded-xl border border-[#303030] bg-[#1e1e1e] focus-within:border-[#c8ff00] transition-colors">
              <Mail size={16} className="text-gray-500" />
              <input
                {...register("email", {
                  required: "email is required",
                })}
                type="Email"
                placeholder="Email Address"
                className="w-full bg-transparent outline-none border-none pl-2 text-sm text-white placeholder:text-gray-500 placeholder:text-start"
              />
             
            </div>
             {errors.email && (
                <p className="text-red-500">{errors.email.message}</p>
              )}




            <div className="flex items-center h-12 px-3 w-full rounded-xl border border-[#303030] bg-[#1e1e1e] focus-within:border-[#c8ff00] transition-colors">
              <Lock size={16} className="text-gray-500" />
              <input
                {...register("password", {
                  required: "password is required",
                  minLength: {
                    value: 6,
                    message: "Minimum 6 characters is required",
                  },
                })}
                type={showPassword? "text" : "password"}
                placeholder="Password"
                className="w-full bg-transparent outline-none border-none pl-2 text-sm text-white placeholder:text-gray-500 placeholder:text-start"
              />
              <Eye size={16}
              onClick={()=>setShowPassword(!showPassword)}
              className="text-gray-500 cursor-pointer" />
             
            </div>
             {errors.password && (
                <p className="text-red-500">{errors.password.message}</p>
              )}



            <div className="flex items-center h-12 px-3 w-full rounded-xl border border-[#303030] bg-[#1e1e1e] focus-within:border-[#c8ff00] transition-colors">
              <Lock size={16} className="text-gray-500" />
              <input
                {...register("confirmPassword", {
                  required: "Please confirm your password",
                  validate: (value) =>
                    value === getValues("password") || "Passwords do not match",
                })}
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Confirm Password"
                className="w-full bg-transparent outline-none border-none pl-2 text-sm text-white placeholder:text-gray-500 placeholder:text-start "
              />
              <Eye size={16}
              onClick={()=>setShowConfirmPassword(!showConfirmPassword)}
              className="text-gray-500 cursor-pointer" />
              
            </div>
            {errors.confirmPassword && (
                <p className="text-red-500 text-sm">
                  {errors.confirmPassword.message}
                </p>
              )}
            <button className="font-syne bg-[#C8F402] w-full rounded-xl text-black py-2">
              Sign Up
            </button>
            <p className=" flex  justify-center gap-2">
              {" "}
              Already have an account?{" "}
              <button
                onClick={() => navigate("/")}
                className="text-[#C8F402]"
              >
                Sign In
              </button>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;
