import { children, createContext,useState } from "react";


export const ProductContext = createContext();
export const ProductProvider = ({children})=>{
    console.log("Product Context")
    const [productsData, setProductsData] = useState([]);
    const [cartItem, setCartItem] = useState([])
    const [search, setSearch] = useState("")
      const [selectedCategory, setSelectedCategory] = useState("all");
      const [currentPage, setCurrentPage] = useState(1)
      const [cartPrice , setCartPrice ] = useState("");

   const handleBrowserProduct = ()=>{
    setSelectedCategory("all")
   }
      
     console.log("cart item ->",cartItem)
    console.log(productsData);
       const [loading, setLoading] = useState(true)
    
    return(
        <ProductContext.Provider value={{productsData,setProductsData,cartItem, setCartItem,search,setSearch,loading,setLoading,selectedCategory,setSelectedCategory,currentPage, setCurrentPage ,cartPrice , setCartPrice,handleBrowserProduct }}>
            {children}
        </ProductContext.Provider>
    )
}