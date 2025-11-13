<<<<<<< HEAD
import { useQuery } from "@tanstack/react-query"
import axios from "axios"
import { useContext } from "react";
import { useParams } from "react-router-dom";
import { ProductContext } from "../../context/ProductContext/ProductContext";
// import { toast } from "react-toastify";
import toast from "react-hot-toast";
import Loader from "../Loader/Loader";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCartArrowDown, faHeart } from "@fortawesome/free-solid-svg-icons";







export default function ProductDetails(){
    const {id} = useParams();
     const{  addProductToCart,addProductToWishlist } = useContext(ProductContext)
function getSpecificProduct(){
return axios.get(`https://ecommerce.routemisr.com/api/v1/products/${id}`)

}
const {data , isSuccess , isError , isLoading} = useQuery({
    queryKey:['productDetails',id],
    queryFn : getSpecificProduct,
})
const specificProduct = data?.data.data
if(isSuccess){
    console.log(specificProduct);
    
}
if(isError){
    console.log('error');
    
}
if(isLoading){
   return <Loader/>
}
async function handleAddProductToCart (){
   const res  = await addProductToCart(id)
   if(res){
    toast.success('product added', {
        position:"bottom-center", 
    })   }
   else{
        console.log('err');
        
   }
}
async function handleAddProductToWishlist (){
   const res  = await addProductToWishlist(id)
   if(res){
    toast.success('product added', {
        position:"bottom-center", 
    })   }
   else{
        console.log('err');
        
   }
}
    return (
        <>
        <div className="product md:grid md:grid-cols-12 text-center">
            {/* {specificProduct.map((product)=>
            <h2>{product.title}</h2>
            )} */}
            <div className="image text-center md:col-span-8">
            <img src={specificProduct.imageCover} alt={specificProduct.title} className="w-1/3"/>
            </div>
            <div className="text-center  bg-slate-400 md:col-span-5 p-2  ">
            <h2>{specificProduct.title}</h2>
            <p>The price is : {specificProduct.price}$</p>
            <p>Availble quantity : {specificProduct.quantity}</p>
            <p>Description : {specificProduct.description}</p>
            {/* <button onClick={handleAddProductToCart} className="bg-green-800 p-2 rounded-xl w-1/2 mt-2" >Add to cart</button> */}
            <div className="flex justify-center gap-8 items-center">
            
            
                            <button onClick={handleAddProductToCart} className="text-white upper  flex justify-centern items-center gap-2 bg-green-700 hover:bg-green-800 focus:ring-4 focus:ring-green-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800" >
                            Cart
                            <FontAwesomeIcon icon={faCartArrowDown} className="text-white text-sm " />
            
            
                            </button>
                            <button 
                          onClick={handleAddProductToWishlist}
                           className="text-white flex justify-centern items-center gap-2 bg-green-700 hover:bg-green-800 focus:ring-4 focus:ring-green-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800" >
                        
                        Wishlist
                        <FontAwesomeIcon icon={faHeart} className="text-white text-sm " />
            
                      </button>
                          </div>
            </div>

            </div>


     
        
        
        
        
        
        
        </>
    )
=======
import { useQuery } from "@tanstack/react-query"
import axios from "axios"
import { useContext } from "react";
import { useParams } from "react-router-dom";
import { ProductContext } from "../../context/ProductContext/ProductContext";
// import { toast } from "react-toastify";
import toast from "react-hot-toast";
import Loader from "../Loader/Loader";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCartArrowDown, faHeart } from "@fortawesome/free-solid-svg-icons";







export default function ProductDetails(){
    const {id} = useParams();
     const{  addProductToCart,addProductToWishlist } = useContext(ProductContext)
function getSpecificProduct(){
return axios.get(`https://ecommerce.routemisr.com/api/v1/products/${id}`)

}
const {data , isSuccess , isError , isLoading} = useQuery({
    queryKey:['productDetails',id],
    queryFn : getSpecificProduct,
})
const specificProduct = data?.data.data
if(isSuccess){
    console.log(specificProduct);
    
}
if(isError){
    console.log('error');
    
}
if(isLoading){
   return <Loader/>
}
async function handleAddProductToCart (){
   const res  = await addProductToCart(id)
   if(res){
    toast.success('product added', {
        position:"bottom-center", 
    })   }
   else{
        console.log('err');
        
   }
}
async function handleAddProductToWishlist (){
   const res  = await addProductToWishlist(id)
   if(res){
    toast.success('product added', {
        position:"bottom-center", 
    })   }
   else{
        console.log('err');
        
   }
}
    return (
        <>
        <div className="product md:grid md:grid-cols-12 text-center">
            {/* {specificProduct.map((product)=>
            <h2>{product.title}</h2>
            )} */}
            <div className="image text-center md:col-span-8">
            <img src={specificProduct.imageCover} alt={specificProduct.title} className="w-1/3"/>
            </div>
            <div className="text-center  bg-slate-400 md:col-span-5 p-2  ">
            <h2>{specificProduct.title}</h2>
            <p>The price is : {specificProduct.price}$</p>
            <p>Availble quantity : {specificProduct.quantity}</p>
            <p>Description : {specificProduct.description}</p>
            {/* <button onClick={handleAddProductToCart} className="bg-green-800 p-2 rounded-xl w-1/2 mt-2" >Add to cart</button> */}
            <div className="flex justify-center gap-8 items-center">
            
            
                            <button onClick={handleAddProductToCart} className="text-white upper  flex justify-centern items-center gap-2 bg-green-700 hover:bg-green-800 focus:ring-4 focus:ring-green-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800" >
                            Cart
                            <FontAwesomeIcon icon={faCartArrowDown} className="text-white text-sm " />
            
            
                            </button>
                            <button 
                          onClick={handleAddProductToWishlist}
                           className="text-white flex justify-centern items-center gap-2 bg-green-700 hover:bg-green-800 focus:ring-4 focus:ring-green-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800" >
                        
                        Wishlist
                        <FontAwesomeIcon icon={faHeart} className="text-white text-sm " />
            
                      </button>
                          </div>
            </div>

            </div>


     
        
        
        
        
        
        
        </>
    )
>>>>>>> 1587a31 (Initial commit or update from local)
}