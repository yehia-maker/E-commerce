<<<<<<< HEAD
import { useQuery } from "@tanstack/react-query"
import axios from "axios"





export default function Brands(){


  function getAllBrands(){
   return axios.get('https://ecommerce.routemisr.com/api/v1/brands')
  }
 const { isLoading , isSuccess , isError , data}  = useQuery({
    queryKey:['allBrands'],
    queryFn : getAllBrands,
  })

   if(isLoading){
    return <h2>is loading</h2>
   }
   if(isSuccess){
    console.log(data);
  
   }
   if(isError){
    return <h2>error</h2>
   }
  const AllBrands = data?.data.data


    return (
      <>
      <div className="grid grid-cols-5">
      {AllBrands.map((brand)=>
      <div className="grid-col-span-1">
      <img src={brand.image} alt="" />
      <h2>{brand.name}</h2>
      </div>
      )}
      </div>
      
      
      </>
    )
=======
import { useQuery } from "@tanstack/react-query"
import axios from "axios"





export default function Brands(){


  function getAllBrands(){
   return axios.get('https://ecommerce.routemisr.com/api/v1/brands')
  }
 const { isLoading , isSuccess , isError , data}  = useQuery({
    queryKey:['allBrands'],
    queryFn : getAllBrands,
  })

   if(isLoading){
    return <h2>is loading</h2>
   }
   if(isSuccess){
    console.log(data);
  
   }
   if(isError){
    return <h2>error</h2>
   }
  const AllBrands = data?.data.data


    return (
      <>
      <div className="grid grid-cols-5">
      {AllBrands.map((brand)=>
      <div className="grid-col-span-1">
      <img src={brand.image} alt="" />
      <h2>{brand.name}</h2>
      </div>
      )}
      </div>
      
      
      </>
    )
>>>>>>> 1587a31 (Initial commit or update from local)
  }