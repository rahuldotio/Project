import { useContext,useState } from "react";
import { useNavigate, useParams } from "react-router";
import { ProductContext } from "../context/ProductContext";
import RelatedProducts from "./RelatedProducts";

import {
  ShoppingCart,
  Heart,
  Car,
  Shield,
  RotateCcw,
  ChevronRight,
} from "lucide-react";
import cartAuth from "../hooks/cartAuth";
import { useEffect } from "react";
const ProductDetail = () => {
   
 const {addToCart,cartAdded,removeItem,productScroll} = cartAuth()
 const [isLiked , setIsLiked] = useState(false);
   const navigate = useNavigate()
   productScroll()
  const { productsData } = useContext(ProductContext);

  const { id } = useParams();

  const product = productsData.find((item) => item.id === Number(id));

  if (!product) {
    return <h1>Product Not Found</h1>;
  }

  const handleNext = ()=>{
     
    const currentIndex = productsData.findIndex((item)=> item.id === product.id)
    const nextProduct = productsData[currentIndex + 1]
    if(nextProduct){
         navigate(`/main/shop/${nextProduct.id}`);
    }
  }

  return (
    <div className="min-h-screen  bg-[#0d0d0d] text-white px-6 py-8">
      <div className="max-w-5xl mx-auto">
        
        <div className="grid lg:grid-cols-2  gap-5">
          <img
            src={product.thumbnail}
            alt="{product.title}"
            className="w-full h-[480px] object-contain border bg-white rounded-3xl mt-7"
          />
          <div className=" text-white rounded-3xl px-9 py-5 ">
            <div>
              <p className="bg-[#C8F402]/20 text-[#C8F402] w-fit border border-black/60 px-2 py-0.5 rounded-2xl font-sans">
                {product?.category
                  ? product.category.replaceAll("-", " ")
                  : product.category}
              </p>
              <h3 className="font-syne text-[35px]">{product.title}</h3>
              <div className="flex gap-2 py-2 pb-4">
                <p className="text-amber-300">★★★★★</p>
                <p className="text-white/70"> {product.rating} </p>
                <p className="text-white/40">
                  ({product.reviews.length} reviews)
                </p>
              </div>
              <div className="w-full h-px bg-white text-white "></div>
              <p className="text-[40px] py-3 text-[#C8F402]">
                ${product.price}
              </p>
              <div className="w-full h-px bg-white text-white"></div>
              <p className="text-white/40 py-5">{product.description}</p>
            </div>

            <div className="flex items-center gap-2">
              <button
              onClick={()=>{
                   if(cartAdded(product.id)){
                    console.log("clicked")
                    removeItem(product.id);
                   }
                   else{
                    addToCart(product)
                   }
              }
               
              }
              className={`flex items-center justify-center gap-2 w-full px-6 py-3.5 rounded-2xl cursor-pointer transition-all duration-200 
              
              ${ cartAdded(product.id)? "bg-green-800/20 text-green-500 border border-green-500/30" :"bg-[#C8F402] text-black hover:bg-[#d9ff20]" }`}>
                {cartAdded(product.id)  ?(
                  <>
                  <p>Added</p>
                  </>
                )
                
                :(<><ShoppingCart/>Add To Cart</>) }
              </button>
              <Heart
                onClick={()=>setIsLiked(!isLiked)}
                size={50}
                className={`border border-white/40 text-white/30 p-2 text-{15px} rounded-xl ${isLiked ? "fill-red-500 text-red-500 "  : "text-white/30" } ` }
              />
            </div>

            <div className="grid grid-cols-3 gap-4 mt-5">
              <div className="border flex flex-col border-white/50 p-3 text-center items-center justify-center rounded-xl    ">
                <Car className="text-[#C8F402]" />
                <p className="text-white/80 text-[11px]">Free Delivery</p>
                <p className="text-white/40 text-[11px]">On orders $50+</p>
              </div>
              <div className="border flex flex-col border-white/50 p-1 text-center items-center justify-center rounded-xl   ">
                <Shield className="text-[#C8F402]" />
                <p className="text-white/80 text-[11px]">Secure Pay</p>
                <p className="text-white/40 text-[11px]">256-bit SSL</p>
              </div>
              <div className="border flex flex-col border-white/50 p-1 text-center items-center justify-center rounded-xl  ">
                <RotateCcw className="text-[#C8F402]" />
                <p className="text-white/80 text-[11px]">Easy Returns</p>
                <p className="text-white/40 text-[11px]">30-day policy</p>
              </div>
            </div>
            <button 
            onClick={handleNext}
            disabled={product.id === productsData[productsData.length - 1]?.id}
            className="bg-[#C8F402] flex items-center justify-center w-full text-black px-17 py-3.5 rounded-2xl mt-10 cursor-pointer ">
              Next <ChevronRight />
            </button>
          </div>
        </div>
      </div>

      <div className="text-white w-full mt-10">
  <h3 className="font-syne text-[32px] mb-4 sm:px-7 lg:px-24">
    Related Product
  </h3>

  <RelatedProducts currentProduct={product} />
</div>

    </div>
  );
};

export default ProductDetail;
