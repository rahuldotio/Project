import React, { useContext } from "react";
import { Box, Zap, TrendingUp, Star, Tag, ShoppingBag } from "lucide-react";
import { ProductContext } from "../context/ProductContext";
import beautyImage from "../assets/image.png";
import { Auth } from "../context/AuthContext";
import { useNavigate } from "react-router";
import Name from "../hooks/name";
import cartAuth from '../hooks/cartAuth';


const Home = () => {
  const navigate = useNavigate()
  const {addToCart,cartAdded,checkProduct} = cartAuth()
  console.log("Home Page");
  const { productsData, setProductsData,selectedCategory, setSelectedCategory,cartPrice,cartItem,setCartItem } = useContext(ProductContext);
   const {loggedInUser} = useContext(Auth);
   console.log("Logged IN user", loggedInUser.name)

  const categoryData = productsData.reduce((acc, product) => {
    const existingCategory = acc.find(
      (item) => item.category === product.category,
    );

    if (existingCategory) {
      existingCategory.totalItems += 1;
    } else {
      acc.push({
        category: product.category,
        totalItems: 1,
        image:
          product.thumbnail ||
          product.images?.[0] ||
          product.image?.[0] ||
          beautyImage,
      });
    }

    return acc;
  }, []);
  console.log("catgory->", categoryData);

  const newArrivals = [...productsData]
    .sort((a, b) => new Date(b.meta.createdAt) - new Date(a.meta.createdAt))
    .slice(0, 5);

  const topRatedProducts = [...productsData]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 5);
  console.log("top rated Products", topRatedProducts);

  return (
    <div className="px-4 py-6 sm:px-6 lg:px-10 xl:px-16 2xl:px-24 ">
      {/*--------------Section 1 ------------  */}
      <section
        className="relative overflow-hidden  border border-white/10 bg-gradient-to-br from-[#1b2115] via-[#111413] to-[#0b0d0c]
       text-white flex flex-col lg:flex-row justify-between items-start lg:items-center px-6 py-10 sm:px-8 sm:py-10 lg:px-12 lg:py-14 rounded-3xl shadow-xl"
      >
        {/* ___------------Left div */}
        <div className=" p-2 w-full lg:flex-1">
          <p className="text-[#768E1A] font-sans  mb-3 flex items-center gap-2 text-base sm:text-lg  font-medium tracking-wide">
            Good morning <span className="text-xl">👋</span>
          </p>
          <h1 className="font-syne text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-tight">
            Welcome back, <span className="text-[#C8F402]"><Name name={loggedInUser?.name} /></span>
          </h1>
          <p className=" mt-4 max-w-xl  font-sans text-sm sm:text-base leading-7 text-gray-400">
            Discover today's picks — hand-curated products
            <span> across electronics, fashion, and more. Shop Now</span>
          </p>

          <div className="flex flex-wrap gap-4 mt-7 ">
            <button 
            onClick={()=> navigate('/main/shop')}
            className="bg-[#C8F402] text-black font-semibold px-7 py-3 rounded-xl  font-sans transition-all duration-300 hover:bg-[#d9ff24] hover:-translate-y-1 shadow-lg  shadow-[#C8F402]/10">
              Shop Now →
            </button>
            <button
            onClick={()=> navigate("/main/shop")}
            className="font-sans border border-white/20 text-white font-medium px-7 py-3  rounded-xl transition-all duration-300 hover-bg-white/10 hover:border-[#C8F402]/50">
              View All Products
            </button>
          </div>
        </div>

        {/* ------------Right div--------- */}
        <div className="flex  sm:flex-col gap-4 ">
          <div className=" border flex flex-col items-center  border-[#C8F402]/20  rounded-2xl   bg-[#C8F402]/10 p-5 transition-all duration-300  hover:border-[#C8F402]/50 hover:bg-[#C8F402]/15">
            <p className="text-[#C8F402] font-bold font-syne text-3xl">
              {productsData.length}+
            </p>
            <p className="opacity-40 text-gray-400 text-sm">
              Products Available
            </p>
          </div>
          <div
            className=" flex flex-col items-center p-2 border border-white/10 bg-white/5 transition-all duration-300
  hover:border-[#C8F402]/30 hover:bg-white/10  rounded-2xl"
          >
            <p className="text-2xl font-bold text-white">Free</p>
            <p className="opacity-40 text-sm text-gray-400">
              Delivery on ₹999+
            </p>
          </div>
        </div>
      </section>

      {/*     w-full
      max-w-[584px]
      min-h-[240px]
      border-2 border-[#D1D1D1]
      rounded-[48px]
      bg-[#111111]
      px-6 py-8
      sm:px-10
      md:px-12
      flex items-center
      gap-6 */}

      {/* -----Section 2 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 lg:gap-5 py-6 text-white">
        <div
          className="flex items-center gap-5
  rounded-2xl border border-white/10
  bg-[#111413] p-6
  transition-all duration-300
  hover:border-[#C8F402]/40
  hover:bg-[#1b2115]"
        >
          <div className="flex items-center justify-center w-14 h-14 rounded-xl shrink-0  bg-[#C8F402]/10 ">
            <Box size={40} className=" text-[#C8F402]" />
          </div>
          <div>
            <p className="text-2xl font-bold text-white">{cartItem.length}</p>
            <p className="text-sm font-mediumtext-gray-300">Cart Items</p>
            <p className="mt-1 text-xs text-gray-500">In your bag</p>
          </div>
        </div>

        <div
          className="flex items-center gap-5
  rounded-2xl border border-white/10
  bg-[#111413] p-6
  transition-all duration-300
  hover:border-[#C8F402]/40
  hover:bg-[#1b2115] "
        >
          <div
            className="flex h-14 w-14 shrink-0
    items-center justify-center rounded-xl
    bg-[#C8F402]/10"
          >
            <TrendingUp size={40} className="text-[#C8F402]" />
          </div>

          <div>
            <p className="text-2xl font-bold text-white">${cartPrice}</p>
            <p className="text-sm font-medium text-gray-300">Cart Value</p>
            <p className="mt-1 text-xs text-gray-500">Ready to checkout</p>
          </div>
        </div>

        <div
          className="flex items-center gap-5
  rounded-2xl border border-white/10
  bg-[#111413] p-6
  transition-all duration-300
  hover:border-[#C8F402]/40
  hover:bg-[#1b2115]"
        >
          <div
            className="flex h-14 w-14 shrink-0
    items-center justify-center rounded-xl
    bg-[#C8F402]/10"
          >
            <Star size={40} className="text-[#C8F402]" />
          </div>

          <div>
            <p className="text-2xl font-bold text-white">5</p>
            <p className="text-sm font-medium text-gray-300">Top Products</p>
            <p className="mt-1 text-xs text-gray-500">Highly rated</p>
          </div>
        </div>

        <div
          className="flex items-center gap-5
  rounded-2xl border border-white/10
  bg-[#111413] p-6
  transition-all duration-300
  hover:border-[#C8F402]/40
  hover:bg-[#1b2115]"
        >
          <div
            className="flex h-14 w-14 shrink-0
    items-center justify-center rounded-xl
    bg-[#C8F402]/10"
          >
            <Tag size={40} className="text-[#C8F402]" />
          </div>

          <div>
            <p className="text-2xl font-bold text-white">
              {categoryData.length}
            </p>
            <p className="text-sm font-medium text-gray-300">Categories</p>
            <p className="mt-1 text-xs text-gray-500">To explore</p>
          </div>
        </div>
      </div>

      {/* {section 3} */}
      <div className="flex items-center justify-between mt-10 mb-2 ">
        <div>
          <p className="mb-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#C8F402]">
            {" "}
            Explore Collections{" "}
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Shop by Category
          </h2>
        </div>

        <button className="text-[#C8F402] text-sm font-semibold transition-colors  hover:text-red-500">
          View All →
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 text-white mt-6 gap-5 ">
        {categoryData.map((item, index) => (
          <div
            key={item.category}
            onClick={()=> {setSelectedCategory(`${item.category}`); navigate("/main/shop") }}
            
            className="relative h-48 sm:h-56 rounded-2xl overflow-hidden
      border border-white/10 group cursor-pointer"
          >
            <img
              src={item.image}
              alt={item.catgeory}
              className="absolute inset-0 w-full h-full
        object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent transition-all duration-500  group-hover:from-black/80"></div>
            <div className="absolute bottom-0 left-0 p-4 text-white">
              <h3 className="text-lg font-bold capitalize tracking-wide transition-transform duration-300 group-hover:-translate-y-1">
                {item.category.replaceAll("-", " ")}
              </h3>
              <p className="mt-1 text-xs  font-medium  text-gray-300">
                {item.totalItems} items{" "}
              </p>
            </div>

            {/* Arrow Button */}
            <button
              className="absolute bottom-4 right-4 flex
      bg-black/50 border border-white/20 
      rounded-full w-9 h-9  items-center
      justify-center group-hover:bg-[#C8F402]
      transition-all duration-300 hover:border-[#C8F402]  group-hover:text-black  group-hover:translate-x-1"
            >
              →
            </button>
          </div>
        ))}
      </div>

      {/* section 4 */}
      {/* Top Rated */} 
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8 mt-12">
        {/* Top Rated */}
        <div className="rounded-3xl border border-white/10 bg-[#111413] p-5 sm:p-6 shadow-xl">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="flex items-center gap-3 text-xl sm:text-2xl font-bold text-white tracking-tight">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-yellow-400/10">
                <Star className="fill-yellow-400 text-yellow-400" />
              </div>
              Top Rated
            </h2>

            <button
            onClick={()=>navigate("/main/shop")}
            className="  text-sm font-medium text-lime-400 hover:text-lime-300 transition-transform duration-300 hover:translate-x-1">
              See all →
            </button>
          </div>

          <div className="flex flex-col gap-4">
            {topRatedProducts.map((product) => (
              <div
                key={product.id}
                onClick={()=> navigate(`/main/shop/${product.id}`)}
                className=" group flex items-center gap-4 rounded-2xl border border-white/10
                     bg-[#1b1e1d] p-4  transition-all duration-300
                       hover:border-[#C8F402]/40  hover:bg-[#20261e]  hover:-translate-y-2"
              >
                <img
                  src={product.thumbnail || product.images?.[0]}
                  alt={product.title}
                  className="h-20 w-20 p-2 shrink-0 border border-white/5 rounded-xl bg-[#252a26] object-contain transition-transform duration-500 group-hover:scale-105"
                />

                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-sm sm:text-base  font-semibold text-white  transition-colors duration-300 group-hover:text-[#C8F402]">
                    {product.title}
                  </h3>

                  <div className="mt-2 flex items-center gap-2">
                    <div
                      className="flex items-center gap-1
                       rounded-md bg-yellow-400/10 px-2 py-1"
                    >
                      <Star
                        size={13}
                        className="fill-yellow-400 text-yellow-400"
                      />

                      <span className="text-xs font-semibold text-yellow-400">
                        {product.rating}
                      </span>
                    </div>
                  </div>
                </div>

                <span className="text-base sm:text-lg font-bold text-lime-400 tracking-light ">
                  ${product.price}
                </span>

                <button 
                onClick={(e)=>{ e.stopPropagation(), checkProduct(product)}}
                
                >
                  {cartAdded(product.id)? <p className= "rounded-full ] px-3 py-1.5 text-[11px] font-semibold  cursor-pointer bg-black/70 text-green-600 border border-white/20">{'\u2713 '} Remove</p> :
                  <p  className="bg-[#C8F402] rounded-full ] px-3 py-1.5 text-[10px] font-semibold text-black cursor-pointer">Add</p>}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* New Arrivals */}
        <div className="rounded-3xl border border-white/10 bg-[#111413] p-5 sm:p-6 shadow-xl">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="flex items-center gap-3 text-xl sm:text-2xl  tracking-tight font-bold text-white">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C8F402]/10">
                <Zap className="fill-lime-400 text-lime-400"  />
              </div>
              New Arrivals
            </h2>

            <button className="text-sm font-semibold text-lime-400  transition-colors duration-300 hover:text-white">
              See all →
            </button>
          </div>

          <div className="flex flex-col gap-4">
            {newArrivals.map((product) => (
              <div
                key={product.id}
                onClick={()=> navigate(`/main/shop/${product.id}`)}
                className="group flex items-center gap-4 rounded-2xl border border-white/10
                     bg-[#1b1e1d] p-3 transition-all duration-300
                     hover:border-lime-400/50 hover:bg-[#242a20] hover:-translate-y-2"
              >
                <img
                  src={product.thumbnail || product.images?.[0]}
                  alt={product.title}
                  className="h-20 w-20 rounded-xl border border-white/5 bg-[#252a26] p-2 object-contain transition-transform duration-500 group-hover:scale-105"
                />

                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-sm sm:text-base font-semibold text-white transition-colors duration-300 group-hover:text-[#C8F402]">
                    {product.title}
                  </h3>

                  <div className="mt-1 w-fit px-2 py-1 flex items-center gap-1 rounded-md bg-yellow-400/30 text-sm text-gray-400">
                    <Star
                      size={15}
                      className="fill-yellow-400 text-yellow-400"
                    />
                   <span className="text-xs font-semibold text-yellow-400">{product.rating}</span>
                  </div>
                </div>

                <span className="text-base sm:text-lg tracking-tight font-bold text-lime-400 ">
                  ${product.price}
                </span>

                <button 
                onClick={(e)=>{ e.stopPropagation(), checkProduct(product)}}
                
                >
               
                  {cartAdded(product.id)? <p className= "rounded-full ] px-3 py-1.5 text-[11px] font-semibold  cursor-pointer bg-black/70 text-[#C8F402] border border-white/20">{'\u2713 '} Remove</p> :
                  <p  className="bg-[#C8F402] rounded-full ] px-3 py-1.5 text-[10px] font-semibold text-black cursor-pointer">Add</p>}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
