<<<<<<< HEAD
import { useQuery } from "@tanstack/react-query"
import axios from "axios"
import { useParams } from "react-router-dom"





export default function SpecificBrand(){
const {id} = useParams()
    function getSpecificBrand(){
        return axios.get(`https://ecommerce.routemisr.com/api/v1/brands/${id}`)
    }
    const {isError , isSuccess , data} = useQuery({
        queryKey:['specific brand'],
        queryFn: getSpecificBrand,
    })
    if(isSuccess){
        console.log(data);
        
    }
    if(isError){
        console.log( 'err');
        
    }
   const specificBrand = data?.data.data

    return (
        <>
        <img src={specificBrand.image} alt="" />
        <h2>{specificBrand.name}</h2>
        
        </>
    )
=======
import { useQuery } from "@tanstack/react-query"
import axios from "axios"
import { useParams } from "react-router-dom"





export default function SpecificBrand(){
const {id} = useParams()
    function getSpecificBrand(){
        return axios.get(`https://ecommerce.routemisr.com/api/v1/brands/${id}`)
    }
    const {isError , isSuccess , data} = useQuery({
        queryKey:['specific brand'],
        queryFn: getSpecificBrand,
    })
    if(isSuccess){
        console.log(data);
        
    }
    if(isError){
        console.log( 'err');
        
    }
   const specificBrand = data?.data.data

    return (
        <>
        <img src={specificBrand.image} alt="" />
        <h2>{specificBrand.name}</h2>
        
        </>
    )
>>>>>>> 1587a31 (Initial commit or update from local)
}