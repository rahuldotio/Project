import React, { useContext, useEffect } from 'react'
import { ProductContext } from '../context/ProductContext'
import { Auth } from '../context/AuthContext'
import { useLocation } from 'react-router'
import { toast } from 'react-toastify'
const cartAuth = () => {
 const {registeredUsers,showPassword, setShowPassword,setRegisteredUsers,loggedInUser,setLoggedInUser,showConfirmPassword, setShowConfirmPassword,} = useContext(Auth)
   const {productsData,setProductsData,cartItem, setCartItem,search,setSearch,loading,setLoading,selectedCategory,setSelectedCategory,currentPage, setCurrentPage ,cartPrice , setCartPrice,cartOpen, setCartOpen} = useContext(ProductContext)

    // add to cart 
    const addToCart = (product)=>{
        console.log("add To cart " , product)
        setCartItem((prev)=>{
            const existingProduct = prev.find((item)=> item.id === product.id )
            if(existingProduct){
                return  prev.map((item)=> item.id === product.id ? {...item ,quantity :item.quantity+1}:item)
            }
                return  [...prev,{...product, quantity:1} ]
    }
        
    )
    }

    // product scroll

 const { pathname } = useLocation()

useEffect(() => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  })
}, [pathname])

const productScroll = () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  })
}


    // cart added


  const cartAdded = (id)=>{
  return cartItem.find((item)=>item.id === id)}


// remove item 
 const removeItem = (id)=>{
  console.log("Removing ID:", id);
    setCartItem((prev)=> prev.filter((item)=> item.id !==id))
 }

 //increase quantity 
  const increaseQuantity = (id)=>{
    setCartItem((prev)=>
        prev.map((item)=> item.id === id ? {... item , quantity:(Number(item.quantity)||1)+1

        }: item) )

  }

  // decrease quantity
  const decreaseQuantity = (id)=>{
    setCartItem((prev)=> prev.map((item)=> item.id === id ? {...item , quantity:Math.max(1, Number(item.quantity)-1) }: item))
  }

  // clear cart 
  const clearCart = ()=> setCartItem([]);

  // totalPrice 
  const totalPrice = cartItem.reduce((total , item)=>{ return total + item.price * item.quantity},0)
    
  //Product Checking and Add 
 const checkProduct = (product)=>{
    if(cartAdded(product.id)){
                    removeItem(product.id);
                    toast.success("Product Removed From Cart")
                   }
                   else{
                    addToCart(product)
                    toast.success("Product Added In Cart")
                   }
 }

//setCartPrice(totalPrice)

useEffect(()=>{
  setCartPrice(totalPrice)
},[totalPrice,setCartPrice])

  const handleBrowserProduct = ()=>{
    setSelectedCategory("all")  }

  return {
    checkProduct,
    addToCart,
    cartOpen,productScroll,setCartOpen , cartAdded, totalPrice , clearCart , decreaseQuantity , increaseQuantity, removeItem
  }
}

export default cartAuth