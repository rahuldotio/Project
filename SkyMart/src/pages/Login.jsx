import React, { useContext } from "react";
import { Zap, Mail, Eye, Lock } from "lucide-react";
import useAuth from "../hooks/useAuth";
import { useNavigate } from "react-router";

const Login = () => {
  console.log("Login page");
  
  const {
    navigate,
    loginFormSubmit,
    registerFormSubmit,
    handleSubmit,
    reset,
    register,
    errors,
    showPassword,setShowPassword,
  } = useAuth();

  return (
    <div className=" text-white min-h-screen flex ">
      {/* left div */}

      <div className="hidden lg:flex min-h-screen w-1/2  flex-col justify-around  px-10">
        <div className="py-4 flex gap-1">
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

        <div className="flex flex-col justify-center gap-3  ">
          <div className="flex flex-col gap-10">
            <h1 className="font-sans text-[#C8F402]">Welcome back</h1>
            <h1 className="font-syne text-6xl">
              Shop the future.<p className="text-[#C8F402]">Today</p>
            </h1>
            <p className="font-sans  opacity-40">
              Thousands of products, lightning-fast delivery, and <br />
              prices that make your wallet happy.
            </p>
          </div>
        </div>

        <div className="flex  justify-around  ">
          <div className="border border-white rounded-3xl w-50 p-5 text-center">
            <h1 className="font-syne text-[#C8F402]">20K+</h1>
            <p className="font-sans opacity-40">Products</p>
          </div>
          <div className="border border-white rounded-3xl w-50 p-5 text-center">
            <h1 className="font-syne text-[#C8F402]">50K+</h1>
            <p className="font-sans opacity-40">Users</p>
          </div>
          <div className="border border-white rounded-3xl w-50 p-5 text-center">
            <h1 className="font-syne text-[#C8F402]">
              4.9 <span>★</span>
            </h1>
            <p className="font-sans opacity-40">Rating</p>
          </div>
        </div>
        <div></div>
      </div>
      {/* middle div */}
      <div className="hidden lg:block bg-white/30 w-0.5"></div>
      {/* Right div */}

      <form
        onSubmit={handleSubmit(loginFormSubmit)}
        className="w-full  lg:w-1/2 min-h-screen flex flex-col  justify-center items-center "
      >
        <div className="lg:hidden py-4 flex  gap-1">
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

          <div className="flex flex-col w-full p-6 gap-4">
            <div className="flex items-center h-12 px-3 w-full rounded-xl border border-[#303030] bg-[#1e1e1e] focus-within:border-[#c8ff00] transition-colors">
              <Mail size={16} className="text-gray-500" />
              <input
              {...register("email",{
                required :"email is required"
              })}
                type="Email"
                placeholder="Email Address"
                className="w-full bg-transparent outline-none border-none pl-2 text-sm text-whit placeholder:text-gray-500 placeholder:text-start"
              />
             
            </div>
             {errors.email && (
                <p className="text-red-600">{errors.email.message}</p>
              )}
            <div className="flex items-center h-12 px-3 w-full rounded-xl border border-[#303030] bg-[#1e1e1e] focus-within:border-[#c8ff00] transition-colors">
              <Lock size={16} className="text-gray-500" />
              <input
                {...register("password",{
                    required:"password is required",
                    minLength:{
                        value:6,
                        message: "Minimum 6 characters is required",
                    }
                })}
                type = {showPassword ? "text":"password"}
                placeholder="Password"
                className="w-full bg-transparent outline-none border-none pl-2 text-sm text-whit placeholder:text-gray-500 placeholder:text-start"
              />
               




              <Eye size={16}
              onClick={()=>setShowPassword(!showPassword)}
              className="text-gray-500 cursor-pointer" />
            </div>
             {errors.password && ( <p className="text-red-600">{errors.password.message}</p>)}
            <button 
            type="submit"
            className="font-syne bg-[#C8F402] w-full rounded-xl text-black py-2">
              Sign in
            </button>
            <p>
              Don't have an account?{" "}
              
             <button type="button" className="text-[#C8F402]" onClick={() => navigate("/register")}>Create One</button>
            </p>
          </div>
        </div>
      </form>
    </div>
  );
};

export default Login;
