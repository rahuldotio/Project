import React, { useContext } from 'react'
import { useEffect } from 'react'
import { ProductContext } from '../context/ProductContext'


const FakeApi = () => {
  const API_URL = import.meta.env.VITE_API_URL;
  
   const{productsData , setProductsData,loading,setLoading} = useContext(ProductContext)

            useEffect(()=>{
       fetch(API_URL)
.then(res => res.json())
.then((data)=> {setProductsData(data.products);  setLoading(false)})
.catch((e)=>{console.log(e)})
.finally((e)=>setLoading(false))
},[])
console.log("Fake Api",productsData)
    

  return (
    <div></div>
  )
}

export default FakeApi