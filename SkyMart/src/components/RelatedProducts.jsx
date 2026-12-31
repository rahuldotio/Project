import React, { useContext } from 'react'
import { ProductContext } from '../context/ProductContext'
import { useNavigate, useParams } from 'react-router'

import cartAuth from '../hooks/useCart'
import { toast } from 'react-toastify'
import ProductCard from './ProductCard'

const RelatedProducts = ({currentProduct}) => {

   const {productsData} =  useContext(ProductContext)
   const relatedProducts = productsData.filter((item)=>{
   return ( item.category === currentProduct.category && item.id !== currentProduct.id)
}).slice(0,5)
   console.log(relatedProducts)
   const navigate = useNavigate()


  return (
     <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:px-4 md:grid-cols-4 md:px-6 lg:grid-cols-5 lg:px-25 ">
        
          {relatedProducts.map((product)=> (
              <ProductCard
            key={product}
            product={product}
            onCartClick={() => setCartOpen(true)}
            />
          ))}

        </div>
  )
}

export default RelatedProducts