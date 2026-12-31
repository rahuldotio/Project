import React from 'react'
import { Navigate, useNavigate } from 'react-router'
import useCart from '../hooks/useCart'

const ProductCard = ({product,onCartClick}) => {
    console.log("products" ,product)

 const navigate = useNavigate()
 const {cartAdded ,checkProduct} = useCart()
 const added = cartAdded(product.id)

 const handleCart = (e)=>{
    e.stopPropagation();
    checkProduct(product)
    onCartClick?.()
 }

  return (
    
              <div
                key={product.id}
                onClick={() => navigate(`/main/shop/${product.id}`)}
                className="overflow-hidden rounded-2xl border border-[#292929] bg-[#151515]"
              >
                {/* Image */}
                <div className="relative flex h-[165px] items-center justify-center bg-black p-4">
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
                    <span className="text-[11px] text-[#ffca28]">★★★★★</span>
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
                     onClick={handleCart}
                      className={`cursor-pointer rounded-full px-3 py-1.5 text-[11px] font-semibold ${
              added ? "border border-white/20 text-green-500" : "bg-[#C8F402] text-black"
            }`}
                    >
                      {added ? "✓ Remove" : "Add"}
                    </button>
                  </div>
                </div>
              </div>
        
     
  )
}

export default ProductCard