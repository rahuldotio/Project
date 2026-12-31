import React, { useContext } from 'react'
import { ProductContext } from '../context/ProductContext'
import { useNavigate, useParams } from 'react-router'

import cartAuth from '../hooks/cartAuth'
import { toast } from 'react-toastify'

const RelatedProducts = ({currentProduct}) => {
  const {addToCart,cartAdded,removeItem,checkProduct} = cartAuth()
   const {productsData,setProductsData,cartOpen , setCartOpen} =  useContext(ProductContext)
   const relatedProducts = productsData.filter((item)=>{
   return ( item.category === currentProduct.category && item.id !== currentProduct.id)
}).slice(0,5)
   console.log(relatedProducts)
   const navigate = useNavigate()


  return (
     <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:px-4 md:grid-cols-4 md:px-6 lg:grid-cols-5 lg:px-25 ">
        
          {relatedProducts.map((product) => (
            <div
              key={product.id}
              
               onClick={()=> navigate(`/main/shop/${product.id}`)}
              className="overflow-hidden rounded-2xl border border-[#292929] bg-[#151515] "
            >
              
              {/* Image */}
              <div className="relative flex h-[165px] items-center justify-center bg-white p-4">
                <span className="absolute left-2 top-2 rounded-full bg-[#666] px-2.5 py-1 text-[9px] text-white">
                  {product.category}
                </span>

                <img
                  src={product.thumbnail}
                  alt={product.title}
                  className="h-full w-full object-contain"
                />
              </div>

              {/* Details */}
              <div className="p-3">
                <p className="mb-1 text-[15px] text-[#555]">
                  {product.category}
                </p>

                <h3 className="mb-2 min-h-[34px] text-[16px] font-medium leading-4 text-gray-200">
                  {product.title}
                </h3>

                <div className="mb-2 flex items-center gap-1">
                  <span className="text-[11px] text-[#ffca28]">
                    ★★★★★
                  </span>
                  <span className="text-[15px] text-[#666]">
                    ({product.reviews.length})
                  </span>
                </div>

                <div className="mb-2 border-t border-[#393939]" />

                <div className="flex items-center justify-between gap-1">
                  <span className="text-[13px] font-bold text-[#c9f900]">
                    ${product.price}
                  </span>

                    <button
                      onClick={(e) => {
                          e.stopPropagation()
                     
                        checkProduct(product)
                       
                      
                       
                      }}
                      className="rounded-full ] px-3 py-1.5 text-[10px] font-semibold text-black cursor-pointer"
                    >
                      {cartAdded(product.id)? <p className= "rounded-full ] px-3 py-1.5 text-[11px] font-semibold  cursor-pointer bg-black/70 text-green-600 border border-white/20">{'\u2713 '} Remove</p>  : <p 
                     
                      className="bg-[#C8F402] rounded-full ] px-3 py-1.5 text-[10px] font-semibold text-black cursor-pointer">Add</p> }
                    </button>
                </div>
              </div>
            </div>
          ))}
        </div>
  )
}

export default RelatedProducts