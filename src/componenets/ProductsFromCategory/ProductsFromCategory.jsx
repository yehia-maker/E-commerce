<<<<<<< HEAD
import { useQuery } from "@tanstack/react-query";
import axios from "axios"
import { useContext } from "react";
import { Link, useParams } from "react-router-dom";
import { ProductContext } from "../../context/ProductContext/ProductContext";
import toast from "react-hot-toast";
import Loader from "../Loader/Loader";
import NoProductsAvaililbe from "../NoProductsAvailible/NoProductsAvaililbe";





export default function ProductsFromCategory(){
    const {categoryId}=useParams()
    // const categoryId = "6439d5b90049ad0b52b90048"


    function ProductsFromCategory (){
     return   axios.get('https://ecommerce.routemisr.com/api/v1/products',{
            params: {
                 "category[in]": categoryId 
            }
        })
    }

    const { isLoading , isError , isSuccess , data  } = useQuery({
        queryKey:['ProductsFromCategory'],
        queryFn : ProductsFromCategory
      })

      if(isLoading){
        return <Loader/>;
        
    }

    const productCategory = data?.data.data

      if(isSuccess){
        console.log(data);
        console.log(data.data.results);
        
        
    }
    if(isError){
        console.log('error');
        
    }
    if (!productCategory?.length) {
      return <NoProductsAvaililbe/>
  }
    const {addProductToCart} = useContext(ProductContext)

   async function handleAddProductToCartFromCategory(id){
      const res = await  addProductToCart(id)
        if(res){
            toast.success("product added") 
        }
        else{
            toast.error('error')
        }
    }

    return (
        <>
           <div className="home grid lg:grid-cols-5 lg:gap-3 md:grid-cols-3 gap-y-2">
            {productCategory?.map((product)=>(
          <Link to={`/productDetails/${product._id}`}>
          <div className=" content grid-col-span-2 bg-green-300 text-center" key={product._id}>
        <div className=" group details relative bg-slate-600">

                 <img src={product.imageCover} alt={product._id} className="w-full" />
                <h2>{product.title.split(' ').slice(0,2).join(' ')} </h2>
                 <p>${product.price}</p>   
                <p>{product.ratingsAverage }⭐</p>
                <button onClick={function(e){handleAddProductToCartFromCategory(product._id),e.preventDefault(); }} className="text-white bg-green-700 hover:bg-green-800 focus:ring-4 focus:ring-green-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800" >
          Add to cart
          </button>
          </div>
            </div>
          
          </Link>
            ))}

        </div>
        
        
        </>
    )
=======
import { useQuery } from "@tanstack/react-query";
import axios from "axios"
import { useContext } from "react";
import { Link, useParams } from "react-router-dom";
import { ProductContext } from "../../context/ProductContext/ProductContext";
import toast from "react-hot-toast";
import Loader from "../Loader/Loader";
import NoProductsAvaililbe from "../NoProductsAvailible/NoProductsAvaililbe";





export default function ProductsFromCategory(){
    const {categoryId}=useParams()
    // const categoryId = "6439d5b90049ad0b52b90048"


    function ProductsFromCategory (){
     return   axios.get('https://ecommerce.routemisr.com/api/v1/products',{
            params: {
                 "category[in]": categoryId 
            }
        })
    }

    const { isLoading , isError , isSuccess , data  } = useQuery({
        queryKey:['ProductsFromCategory'],
        queryFn : ProductsFromCategory
      })

      if(isLoading){
        return <Loader/>;
        
    }

    const productCategory = data?.data.data

      if(isSuccess){
        console.log(data);
        console.log(data.data.results);
        
        
    }
    if(isError){
        console.log('error');
        
    }
    if (!productCategory?.length) {
      return <NoProductsAvaililbe/>
  }
    const {addProductToCart} = useContext(ProductContext)

   async function handleAddProductToCartFromCategory(id){
      const res = await  addProductToCart(id)
        if(res){
            toast.success("product added") 
        }
        else{
            toast.error('error')
        }
    }

    return (
        <>
           <div className="home grid lg:grid-cols-5 lg:gap-3 md:grid-cols-3 gap-y-2">
            {productCategory?.map((product)=>(
          <Link to={`/productDetails/${product._id}`}>
          <div className=" content grid-col-span-2 bg-green-300 text-center" key={product._id}>
        <div className=" group details relative bg-slate-600">

                 <img src={product.imageCover} alt={product._id} className="w-full" />
                <h2>{product.title.split(' ').slice(0,2).join(' ')} </h2>
                 <p>${product.price}</p>   
                <p>{product.ratingsAverage }⭐</p>
                <button onClick={function(e){handleAddProductToCartFromCategory(product._id),e.preventDefault(); }} className="text-white bg-green-700 hover:bg-green-800 focus:ring-4 focus:ring-green-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800" >
          Add to cart
          </button>
          </div>
            </div>
          
          </Link>
            ))}

        </div>
        
        
        </>
    )
>>>>>>> 1587a31 (Initial commit or update from local)
}