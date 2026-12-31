import React, { useContext } from 'react'
import { Auth } from '../context/AuthContext';
import { ShoppingBag, PackageOpen, Trash } from "lucide-react"
import { useNavigate } from 'react-router';
import { ProductContext } from '../context/ProductContext';
import cartAuth from '../hooks/cartAuth';

const CartDrawer = () => {
 
  const navigate = useNavigate()
  const { cartItem, setCartItem,cartPrice , setCartPrice  } = useContext(ProductContext)
const {addToCart,
    cartOpen, setCartOpen , totalPrice , clearCart , decreaseQuantity , increaseQuantity, removeItem} = cartAuth()

  return (
    <>
      {/* Blur overlay: tap karne par drawer band */}
      <div
        onClick={() => setCartOpen(false)}
        className={`fixed inset-0 z-[998] bg-black/40 backdrop-blur-sm transition-opacity duration-500 ${
          cartOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Drawer */}
      <div className={`fixed top-0 right-0 z-[999] flex flex-col w-[85%] md:w-[450px] h-dvh bg-black text-white border-l border-white/20 transition-transform duration-500 ease-in-out ${cartOpen ? "translate-x-0" : "translate-x-full"}`}>

        {/* Header */}
        <div className='shrink-0 flex justify-between items-center px-5 py-4 border-b border-white/40'>
          <div className='flex items-center gap-2'>
            <ShoppingBag size={16} className='text-[#C8F402]' />
            <p className='text-sm font-syne'>Cart</p>
          </div>
          <button onClick={() => setCartOpen(false)} className='text-white/50 hover:text-white'>X</button>
        </div>

        {cartItem.length === 0 ? (
          /* Empty cart */
          <div className='flex-1 flex flex-col justify-center items-center'>
            <PackageOpen size={90} className='border border-white/50 p-5 rounded-2xl bg-[#1D1D1D] text-white/50' />
            <h3 className='font-syne text-white/70 mt-3'>Cart is empty</h3>
            <p className='font-sans text-[10px] text-white/50'>Go shop something cool!</p>
            <button
              onClick={() => {
                setCartOpen(false)
                navigate("/main/shop")
              }}
              className='bg-[#C8F402] text-black p-3 rounded-3xl mt-5'
            >
              Browse All Products
            </button>
          </div>
        ) : (
          <>
            {/* Cart items */}
            <div className='flex-1 min-h-0 overflow-y-auto px-5 pb-5'>
              {cartItem.map((product) => (
                <div key={product.id} className='border border-white p-4 flex justify-between gap-2 mt-5 rounded-xl'>
                  <div className='flex gap-3'>
                    <img src={product.thumbnail} alt={product.title} className='h-20 w-18 shrink-0 bg-white rounded border border-black object-cover' />
                    <div>
                      <p className='text-[15px] font-sans text-white/70'>{product.title}</p>
                      <p className='font-syne text-[#C8F402]'>${(product.price * product.quantity).toFixed(2)}</p>
                      <p className='font-sans text-white/40 text-[10px]'>${product.price} each</p>
                      <div className='flex gap-5 items-center'>
                        <button onClick={() => decreaseQuantity(product.id)} className='w-[26px] h-[36px] border-2 border-white/20 rounded-xl text-[20px]'>-</button>
                        <span>{product.quantity}</span>
                        <button onClick={() => increaseQuantity(product.id)} className='w-[26px] h-[36px] border-2 border-white/20 rounded-xl text-[20px]'>+</button>
                      </div>
                    </div>
                  </div>
                  <button onClick={() => removeItem(product.id)} className='self-end'>
                    <Trash className='text-red-300' />
                  </button>
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className='shrink-0 border-t border-white px-5 py-4'>
              <div className='flex justify-between mb-3'>
                <p>Total</p>
                <p className='text-[#C8F402] text-[20px]'>${totalPrice.toFixed(2)}</p>
              </div>
              <button
              onClick={()=> alert('Sorry! website under development')}
              className='bg-[#E3FF66] w-full py-2 text-black rounded-2xl'>Checkout</button>
              <button onClick={clearCart} className='w-full mt-2 text-white/30 hover:text-red-800'>Clear Cart</button>
            </div>
          </>
        )}
      </div>
    </>
  )
}

export default CartDrawer