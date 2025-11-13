<<<<<<< HEAD
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import React from "react";
import Slider from "react-slick";
import axios from "axios";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import Loader from "../Loader/Loader";

export default function HomeSlider(){
    var settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 4,
        slidesToScroll: 1,
      };


      function getAllCategories(){
        return axios.get('https://ecommerce.routemisr.com/api/v1/categories')
      }
      const { isLoading , isError , isSuccess , data  } = useQuery({
        queryKey:['allCategories'],
        queryFn : getAllCategories
      })


      if(isLoading){
        return <Loader/>;
        
    }

    const allCategories = data?.data?.data

      if(isSuccess){
        console.log(allCategories);
        
    }
    if(isError){
        console.log('error');
        
    }

    return (
    <>
  
  
  <div className="mx-auto p-3 overflow-hidden">
  <Slider {...settings}>
    {allCategories.map((category, index) => (
      <Link to={`/ProductsFromCategory/${category._id}`}>
      <div key={index} className="p-4">
        <div className="   h-52 flex justify-center items-center rounded-lg m-3  ">
          {/* Replace below with category data */}
           <div className="flex-col items-center bg-green-600 w-fit ">
            <figure className="w-full">
            <img src={category.image} alt={category.name} className="w-full h-40" />
           </figure>
           <div className="py-2 overflow-hidden text-center">
              <h3 className="text-white text-2xl font-bold mb-3">{category.name}</h3> 
           </div>
           </div>

           
        </div>
      </div>
      </Link>
    ))}
  </Slider>
</div>


    
    
    
    </>
)
=======
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import React from "react";
import Slider from "react-slick";
import axios from "axios";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import Loader from "../Loader/Loader";

export default function HomeSlider(){
    var settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 4,
        slidesToScroll: 1,
      };


      function getAllCategories(){
        return axios.get('https://ecommerce.routemisr.com/api/v1/categories')
      }
      const { isLoading , isError , isSuccess , data  } = useQuery({
        queryKey:['allCategories'],
        queryFn : getAllCategories
      })


      if(isLoading){
        return <Loader/>;
        
    }

    const allCategories = data?.data?.data

      if(isSuccess){
        console.log(allCategories);
        
    }
    if(isError){
        console.log('error');
        
    }

    return (
    <>
  
  
  <div className="mx-auto p-3 overflow-hidden">
  <Slider {...settings}>
    {allCategories.map((category, index) => (
      <Link to={`/ProductsFromCategory/${category._id}`}>
      <div key={index} className="p-4">
        <div className="   h-52 flex justify-center items-center rounded-lg m-3  ">
          {/* Replace below with category data */}
           <div className="flex-col items-center bg-green-600 w-fit ">
            <figure className="w-full">
            <img src={category.image} alt={category.name} className="w-full h-40" />
           </figure>
           <div className="py-2 overflow-hidden text-center">
              <h3 className="text-white text-2xl font-bold mb-3">{category.name}</h3> 
           </div>
           </div>

           
        </div>
      </div>
      </Link>
    ))}
  </Slider>
</div>


    
    
    
    </>
)
>>>>>>> 1587a31 (Initial commit or update from local)
}