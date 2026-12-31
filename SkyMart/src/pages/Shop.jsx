import { useContext, useState } from "react";
import { ProductContext } from "../context/ProductContext";
import { Outlet, useNavigate } from "react-router";
import LoadingState from "../components/Loading";
import ProductNotFound from "../components/ProductNotFound";
import {X} from "lucide-react"
import { Auth } from "../context/AuthContext";
import cartAuth from "../hooks/useCart";
import ProductCard from "../components/ProductCard";
const Shop = () => {
  const [sortBy, setSortBy] = useState("Featured");
  

  const {addToCart,cartOpen, setCartOpen,cartAdded,checkProduct} = cartAuth()
  const navigate = useNavigate();
  const {
    productsData,
    cartItem,
    setCartItem,
    search,
    setSearch,
    loading,
    setLoading,
    selectedCategory,
    setSelectedCategory,
  } = useContext(ProductContext);


  const filterProduct = productsData
    .filter((product) => {
      const matchSearch = product.title
        .toLowerCase()
        .includes(search.toLowerCase());
      const matchCategory =
        selectedCategory === "all" || product.category === selectedCategory;
      return matchSearch && matchCategory;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "Low → High":
          return Number(a.price) - Number(b.price);

        case "High → Low":
          return Number(b.price) - Number(a.price);

        case "Top-Rated":
          return Number(b.rating) - Number(a.rating);

        case "Lowest-Rated":
          return a.rating - (b.rating);

        default:
          return 0;
      }
    });

    
  const categoryData =
    selectedCategory === "all"
      ? productsData
      : productsData.filter((product) => product.category === selectedCategory);




  return (
    <main className="min-h-screen bg-[#0d0d0d] px-5 py-5 text-white sm:px-8">
      <div className="mx-auto max-w-[1300px]">
        {/* Header */}
        <header className="mb-6">
          <h1 className="text-[30px] font-bold tracking-tight">All Products</h1>
          <p className="mt-1 text-[16px] text-[#626262]">
            {productsData.length} products found
          </p>
        </header>

        {/* Search and filters */}
       <div className="mb-[17px] rounded-xl border border-[#858585] bg-[#111] p-3">
        <div className=" flex flex-col gap-2 sm:flex-row">
          <div className="flex flex-1 items-center gap-2 rounded-xl border border-[#303030] bg-[#202020] px-3">
            <span className="text-[#666] text-[40px]">⌕</span>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products..."
              className="w-full bg-transparent py-2 text-[20px] text-white outline-none placeholder:text-[#555]"
            />
          </div>

          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="rounded-xl border border-[#303030] bg-[#202020] text-[14px] px-5 py-3 text-[11px] text-white outline-none"
          >
            <option value="all">All Categories</option>
            {productsData
              .filter(
                (product, index) =>
                  productsData.findIndex(
                    (item) => item.category === product.category,
                  ) === index,
              )
              .map((product, index) => (
                <option value={product.category}>{product.category.replaceAll("-"," ")}</option>
              ))}
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="rounded-xl border border-[#303030] bg-[#202020] px-3 py-2 text-[14px] text-white outline-none"
          >
            <option>Featured</option>
            <option>Low → High</option>
            <option >High → Low</option>
            <option >Top-Rated</option>
            <option >Lowest-Rated</option>
          </select>

          {(selectedCategory !== "all" || sortBy !== "Featured") && (
            <button
    onClick={() => {
      setSelectedCategory("all");
      setSortBy("Featured");
      setSearch("");
    }}
    className="
      inline-flex items-center justify-center gap-3
      px-5 rounded-full
      border-2 border-[#572323]
      bg-[#211515] text-[#ff666b]
      text-[12px] font-normal
      transition-all duration-200
      hover:bg-[#321b1b]
      hover:border-[#803333]
      active:scale-95
    "
  >
    <X size={15} strokeWidth={2} />
    <span>Clear</span>
  </button>
          )}

            {/* {selectedCategory.map((category)=>{
              return(
                <div>
                  <p>{category}</p>
                </div>
              )
            })} */}
            </div>
            
            <div className="mt-3 flex flex-wrap gap-3 "> 
             {selectedCategory !== "all"  && <button
             className="inline-flex items-center gap-2 rounded-full  border-2 border-[#454d13]   bg-[#292d16]  px-5  py-1  text-[14px] font-sans leading-tight text-[#caff00]   transition-all duration-200
          hover:bg-[#353c19]
          active:scale-95 " 
             ><span>{selectedCategory}</span>
             <span
             className="cursor-pointer"
              onClick={()=>setSelectedCategory("all")}
             >×</span></button>}
            
             {sortBy !== "Featured" && <button
             className="inline-flex items-center gap-2 rounded-full  border-2 border-[#454d13]   bg-[#292d16]  px-5  py-1  text-[14px] font-sans leading-tight text-[#caff00]   transition-all duration-200
          hover:bg-[#353c19]
          active:scale-95" 
             ><span>{sortBy}</span> 
             <span 
             className="cursor-pointer"
             onClick={()=>setSortBy("Featured")}
             >×</span></button>}

              </div>

        </div>
       
       

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                 {loading ? (
          <LoadingState />
        ) :filterProduct.length === 0 ? (
          <ProductNotFound />
        ) :filterProduct.map((product) => (
            <ProductCard
           key={product.id}
          product={product}
          onCartClick={() => setCartOpen(true)}
          />
))}
        </div>
      </div>
      <Outlet />
    </main>
  );
};
export default Shop;
