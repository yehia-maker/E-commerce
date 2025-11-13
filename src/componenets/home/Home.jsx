<<<<<<< HEAD
import { useQuery } from "@tanstack/react-query"
import axios from "axios"
import { useContext } from "react"
import { Link } from "react-router-dom"
import { ProductContext } from "../../context/ProductContext/ProductContext"
import toast from "react-hot-toast"
import HomeSlider from "../HomeSlider/HomeSlider"
import FadeLoader from './../../../node_modules/react-spinners/esm/FadeLoader';
import Loader from "../Loader/Loader"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faCartArrowDown, faHeart } from "@fortawesome/free-solid-svg-icons"











export default function Home() {
  const { addProductToCart,addProductToWishlist } = useContext(ProductContext)
  function getAllProducts() {
    return axios.get(`https://ecommerce.routemisr.com/api/v1/products`)
  }
  const { isError, isSuccess, isLoading, data } = useQuery({
    queryKey: ['allproducts'],
    queryFn: getAllProducts
  })
  if (isError) {
    return <h2>error occured</h2>
  }
  if (isLoading) {
    return <Loader />
  }
  const allProducts = data?.data.data
  if (isSuccess) {
    console.log(allProducts);
    console.log(allProducts[0]._id);


  }
  const id = data?.data.data._id

  async function handleButtonSubmit(id) {
    const res = await addProductToCart(id)
    if (res) {
      toast.success('product added successfully', {
        position: "bottom-center"
      })
    }
  }
  async function handleWishListButton(id){
    const res = await addProductToWishlist(id)
    if (res) {
      toast.success('product added successfully', {
        position: "bottom-center"
      })
    }

  }








  return (
    <>
      <HomeSlider />




      <div className="home grid lg:grid-cols-5 lg:gap-3 md:grid-cols-3 gap-y-2">

        {allProducts.map((product) => <Link to={`/productdetails/${product._id}`}>
          <div className=" content grid-col-span-2 bg-green-300 text-center" key={product._id}>
            <div className=" group details relative bg-slate-400">
              <img src={product.imageCover} alt={product._id} className="w-full" />
              <h2>{product.title.split(' ').slice(0, 2).join(' ')} </h2>
              <p>${product.price}</p>
              <p>{product.ratingsAverage}⭐</p>
              {/* {product.ratingsAverage > 1 && product.ratingsAverage <3  && <p>⭐ ⭐</p> }
        {product.ratingsAverage > 2 && product.ratingsAverage <4  && <p>⭐ ⭐ ⭐</p> }
        {product.ratingsAverage > 3 && product.ratingsAverage <=4  && <p> ⭐ ⭐ ⭐ </p> }
        {product.ratingsAverage > 4 && product.ratingsAverage <=5  && <p> ⭐ ⭐ ⭐ ⭐ ⭐</p> } */}


              {/* <p>{product.ratingsAverage > 0 && product.ratingsAverage <2 } <span>⭐ </span> </p> */}
              {/* <button onClick={function(e){handleAddProductToCartFromCategory(product._id),e.preventDefault(); }} className="text-white bg-green-700 hover:bg-green-800 focus:ring-4 focus:ring-green-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800" > */}
              <div className="flex justify-center gap-8 items-center">


                <button onClick={function (e) { handleButtonSubmit(product._id), e.preventDefault(); }} className="text-white upper  flex justify-centern items-center gap-2 bg-green-700 hover:bg-green-800 focus:ring-4 focus:ring-green-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800" >
                Cart
                <FontAwesomeIcon icon={faCartArrowDown} className="text-white text-sm " />


                </button>
                <button 
              onClick={function(e){handleWishListButton(product._id),e.preventDefault(); }}
               className="text-white flex justify-centern items-center gap-2 bg-green-700 hover:bg-green-800 focus:ring-4 focus:ring-green-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800" >
            
            Wishlist
            <FontAwesomeIcon icon={faHeart} className="text-white text-sm " />

          </button>
              </div>
              

              {/* <Link to={`/specificBrand/${product.brand._id}`}>
          <button className="absolute bottom-2 left-1/2 transform -translate-x-1/2 bg-red-600 text-white px-4 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition duration-300" >
          Get brand
          </button>
          </Link> */}
            </div>




          </div>
        </Link>)}


      </div>
















    </>
  )
=======
import { useQuery } from "@tanstack/react-query"
import axios from "axios"
import { useContext } from "react"
import { Link } from "react-router-dom"
import { ProductContext } from "../../context/ProductContext/ProductContext"
import toast from "react-hot-toast"
import HomeSlider from "../HomeSlider/HomeSlider"
import FadeLoader from './../../../node_modules/react-spinners/esm/FadeLoader';
import Loader from "../Loader/Loader"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faCartArrowDown, faHeart } from "@fortawesome/free-solid-svg-icons"











export default function Home() {
  const { addProductToCart,addProductToWishlist } = useContext(ProductContext)
  function getAllProducts() {
    return axios.get(`https://ecommerce.routemisr.com/api/v1/products`)
  }
  const { isError, isSuccess, isLoading, data } = useQuery({
    queryKey: ['allproducts'],
    queryFn: getAllProducts
  })
  if (isError) {
    return <h2>error occured</h2>
  }
  if (isLoading) {
    return <Loader />
  }
  const allProducts = data?.data.data
  if (isSuccess) {
    console.log(allProducts);
    console.log(allProducts[0]._id);


  }
  const id = data?.data.data._id

  async function handleButtonSubmit(id) {
    const res = await addProductToCart(id)
    if (res) {
      toast.success('product added successfully', {
        position: "bottom-center"
      })
    }
  }
  async function handleWishListButton(id){
    const res = await addProductToWishlist(id)
    if (res) {
      toast.success('product added successfully', {
        position: "bottom-center"
      })
    }

  }








  return (
    <>
      <HomeSlider />




      <div className="home grid lg:grid-cols-5 lg:gap-3 md:grid-cols-3 gap-y-2">

        {allProducts.map((product) => <Link to={`/productdetails/${product._id}`}>
          <div className=" content grid-col-span-2 bg-green-300 text-center" key={product._id}>
            <div className=" group details relative bg-slate-400">
              <img src={product.imageCover} alt={product._id} className="w-full" />
              <h2>{product.title.split(' ').slice(0, 2).join(' ')} </h2>
              <p>${product.price}</p>
              <p>{product.ratingsAverage}⭐</p>
              {/* {product.ratingsAverage > 1 && product.ratingsAverage <3  && <p>⭐ ⭐</p> }
        {product.ratingsAverage > 2 && product.ratingsAverage <4  && <p>⭐ ⭐ ⭐</p> }
        {product.ratingsAverage > 3 && product.ratingsAverage <=4  && <p> ⭐ ⭐ ⭐ </p> }
        {product.ratingsAverage > 4 && product.ratingsAverage <=5  && <p> ⭐ ⭐ ⭐ ⭐ ⭐</p> } */}


              {/* <p>{product.ratingsAverage > 0 && product.ratingsAverage <2 } <span>⭐ </span> </p> */}
              {/* <button onClick={function(e){handleAddProductToCartFromCategory(product._id),e.preventDefault(); }} className="text-white bg-green-700 hover:bg-green-800 focus:ring-4 focus:ring-green-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800" > */}
              <div className="flex justify-center gap-8 items-center">


                <button onClick={function (e) { handleButtonSubmit(product._id), e.preventDefault(); }} className="text-white upper  flex justify-centern items-center gap-2 bg-green-700 hover:bg-green-800 focus:ring-4 focus:ring-green-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800" >
                Cart
                <FontAwesomeIcon icon={faCartArrowDown} className="text-white text-sm " />


                </button>
                <button 
              onClick={function(e){handleWishListButton(product._id),e.preventDefault(); }}
               className="text-white flex justify-centern items-center gap-2 bg-green-700 hover:bg-green-800 focus:ring-4 focus:ring-green-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800" >
            
            Wishlist
            <FontAwesomeIcon icon={faHeart} className="text-white text-sm " />

          </button>
              </div>
              

              {/* <Link to={`/specificBrand/${product.brand._id}`}>
          <button className="absolute bottom-2 left-1/2 transform -translate-x-1/2 bg-red-600 text-white px-4 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition duration-300" >
          Get brand
          </button>
          </Link> */}
            </div>




          </div>
        </Link>)}


      </div>
















    </>
  )
>>>>>>> 1587a31 (Initial commit or update from local)
}