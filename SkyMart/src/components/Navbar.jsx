import React, { useContext, useState } from 'react'
import { Zap,ShoppingCart,LogOut,Menu,X } from 'lucide-react'
import { NavLink, useNavigate } from 'react-router'
import { Auth } from '../context/AuthContext';
import { toast } from 'react-toastify';
import { ProductContext } from '../context/ProductContext';
const Navbar = () => {
  const navigate = useNavigate()
  const {loggedInUser, setLoggedInUser} = useContext(Auth)
 const {cartOpen ,setCartOpen}  = useContext(ProductContext)
  const [menu, setMenu] = useState(false)
  const handleLogout = () => {
  localStorage.removeItem("loggedInUser");
  setLoggedInUser(null);
  setMenu(false);
  toast.success("Logout Successfully");
}
  return (
   
    <div className='sticky top-0 z-50  bg-[#101010]/85 backdrop-blur-md  border-b border-white/10  '>
      <div className='max-w-full mx-auto  w-full  text-white flex justify-between items-center px-4 md:px-8  lg:px-15 py-2  backdrop-blur-md'>
        {/* Icon div */}
         <div>
            <div  
            onClick={()=> navigate("/main")}
            className='flex  items-center py-2  gap-1 cursor-pointer'>
        <Zap size={24} color="#C8F402"  fill='black' className='bg-[#C8F402] rounded-xl'/>
        <span className='text-xl font-bold tracking-tight text-white'>Sky<span className='text-[#C8F402]'>Mart</span></span>
        </div>
         </div>

          {/*-------------------------- Middle div--------------------------- */}
      

    <div className='hidden md:flex items-center gap-8'>
   <NavLink to={'/main'}
   end
   className={({isActive}) =>
  
    `relative text-sm font-medium transition-all duration-300 ${isActive ? 'text-[#C8F402]' :'text-white-200/60 hover:text-white'}`
  }
   >Home</NavLink>
   <NavLink to={"/main/shop"}
   end
   className={({ isActive }) =>
      `relative text-sm font-medium transition-all duration-300
      ${isActive ? 'text-[#C8F402]' : 'text-white/60 hover:text-white'}`
    }
   >Shop</NavLink>
   <NavLink 
   to={"/main/about"}
   end
   className={({ isActive }) =>
      `relative text-sm font-medium transition-all duration-300
      ${isActive ? 'text-[#C8F402]' : 'text-white/60 hover:text-white'}`
    }
   >About</NavLink>
    </div>



    {/* -------Last div ------------- */}
    <div className='  h-full flex gap-2.5 items-center'>
        <div className='flex items-center gap-2  border  border-white/10 p-1 bg-white/5  rounded-full py-1.5 px-3  hover:border-[#C8F402]/40 transition-all duration-300 cursor-pointer'>
            <div className=' w-8 h-8 rounded-full  bg-[#C8F402] flex items-center justify-center text-black font-bold text-sm text-center '>
                <p className='text-black rounded-2xl fill-black'>{loggedInUser?.name?.trim()?.charAt(0)?.toUpperCase()|| "U"}</p>
                </div>
            <p className='text-sm truncate text-white/80 font-bold '>{loggedInUser.name.trim()|| "GUEST"}</p>
        </div>
        <div className='p-2.5 rounded-xl border border-white/10 text-white/70 hover:text-[#C8F402]  hover:border-[#C8F402]/50 hover:bg-[#C8F402]/5   transition-all duration-300'>
           <ShoppingCart 
           onClick={()=> setCartOpen(!cartOpen)}
           size={21} />
        </div>

        <div 
        onClick={handleLogout}
        className='hidden md:flex items-center gap-2 px-3 py-2 border border-white/10  rounded-xl  text-white/70 hover:text-[#C8F402] hover:bg-[#C8F402]/5 transition-all duration-300 '   >
            <LogOut size={20}/>
        </div>
        <button
        onClick={()=> setMenu(!menu)}
         className='md:hidden p-2.5 rounded-xl border border-white/10 text-white/70 hover:text-[#C8F402] hover:bg-[#C8F402]/5 transition-all dration-300'>
          {menu ? <X size={21} /> : <Menu size={21} />}</button>
    </div>
    
   
    </div>
    {menu && (
        <div className="absolute z-50 top-full left-0 w-full md:hidden flex flex-col gap-4  p-4 bg-[#111111] rounded text-white/60 border-t">
           <NavLink to={'/main'} onClick={()=> setMenu(!menu)}>Home</NavLink>
           <NavLink to={"/main/shop"} onClick={()=> setMenu(!menu)}>Shop</NavLink>
           <NavLink to={"/main/about"} onClick={()=> setMenu(!menu)}>About</NavLink>
           <NavLink to={"/"} onClick={handleLogout}><LogOut size={17} className='inline mr-1 text-red-500'/><span className='text-red-500'>Logout</span></NavLink>
        </div>
      )}
    </div>
  )
}

export default Navbar