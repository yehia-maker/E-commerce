<<<<<<< HEAD
import axios from 'axios'
import { useFormik } from 'formik'
import React, { useContext } from 'react'
import { AuthContext } from '../../context/AuthContext/AuthContext'

const values = {
   shippingAddress:{
        details:'',
        phone: '',
        city: ''
        }
}
export default function Orders() {

  const {token} = useContext(AuthContext)
    
    function getAllOrders(values){
        
        console.log(values);
                                                                   //data.data._id  
         axios.post('https://ecommerce.routemisr.com/api/v1/orders/67b3323065be6f3a8cef42cc',{
            values
         },{
            headers:{
                token: token
            }
         })
         .then(function(res){
            console.log('order',res);
            
         })
         .catch(function(err){
            console.log('order',err);
            
         })
    }
   const myFormik =  useFormik({
        initialValues:values,
        onSubmit:getAllOrders
    })








  return (
   <>
   <form class="max-w-md mx-auto" onSubmit={myFormik.handleSubmit} >
  <div class="relative z-0 w-full mb-5 group">
      <input value={myFormik.values.details} onChange={myFormik.handleChange} onBlur={myFormik.handleBlur}  type="text" name="details" id="details" class="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer" placeholder=" " required />
      <label for="details" class="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">details</label>
  </div>
  <div class="relative z-0 w-full mb-5 group">
      <input  value={myFormik.values.phone} onChange={myFormik.handleChange} onBlur={myFormik.handleBlur}  type="number" name="phone" id="phone" class="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer" placeholder=" " required />
      <label for="phone" class="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">phone</label>
  </div>
  <div class="mb-5">
    <p class="text-sm text-gray-500 dark:text-gray-400">Select your city:</p>
    {/* <div class="relative z-0 w-full mb-5 group">
      <input  value={myFormik.values.city} onChange={myFormik.handleChange} onBlur={myFormik.handleBlur}  type="text" name="city" id="city" class="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer" placeholder=" " required />
      <label for="city" class="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">phone</label>
  </div> */}
    <div class="flex gap-4 mt-2">
        <label class="flex items-center gap-2 cursor-pointer">
            <input value="Cairo" checked={myFormik.values.city === "Cairo"} onChange={myFormik.handleChange} onBlur={myFormik.handleBlur}  type="radio" name="city"  class="city"  />
            <span class="peer-checked:text-blue-600">Cairo</span>
        </label>
        <label class="flex items-center gap-2 cursor-pointer">
            <input value="Alex" checked={myFormik.values.city === "Alex"} onChange={myFormik.handleChange} onBlur={myFormik.handleBlur}  type="radio" name="city"  class="city" />
            <span class="peer-checked:text-blue-600">Alex</span>
        </label>
        <label class="flex items-center gap-2 cursor-pointer">
            <input  value="Ismailia" checked={myFormik.values.city === "Ismailia"} onChange={myFormik.handleChange} onBlur={myFormik.handleBlur} type="radio" name="city" class="city" />
            <span class="peer-checked:text-blue-600">ismailia</span>
        </label>
    </div>
  <button type="submit" class="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">Submit</button>
</div>

  </form>
   
   
   </>
  )
}
=======
import axios from 'axios'
import { useFormik } from 'formik'
import React, { useContext } from 'react'
import { AuthContext } from '../../context/AuthContext/AuthContext'

const values = {
   shippingAddress:{
        details:'',
        phone: '',
        city: ''
        }
}
export default function Orders() {

  const {token} = useContext(AuthContext)
    
    function getAllOrders(values){
        
        console.log(values);
                                                                   //data.data._id  
         axios.post('https://ecommerce.routemisr.com/api/v1/orders/67b3323065be6f3a8cef42cc',{
            values
         },{
            headers:{
                token: token
            }
         })
         .then(function(res){
            console.log('order',res);
            
         })
         .catch(function(err){
            console.log('order',err);
            
         })
    }
   const myFormik =  useFormik({
        initialValues:values,
        onSubmit:getAllOrders
    })








  return (
   <>
   <form class="max-w-md mx-auto" onSubmit={myFormik.handleSubmit} >
  <div class="relative z-0 w-full mb-5 group">
      <input value={myFormik.values.details} onChange={myFormik.handleChange} onBlur={myFormik.handleBlur}  type="text" name="details" id="details" class="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer" placeholder=" " required />
      <label for="details" class="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">details</label>
  </div>
  <div class="relative z-0 w-full mb-5 group">
      <input  value={myFormik.values.phone} onChange={myFormik.handleChange} onBlur={myFormik.handleBlur}  type="number" name="phone" id="phone" class="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer" placeholder=" " required />
      <label for="phone" class="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">phone</label>
  </div>
  <div class="mb-5">
    <p class="text-sm text-gray-500 dark:text-gray-400">Select your city:</p>
    {/* <div class="relative z-0 w-full mb-5 group">
      <input  value={myFormik.values.city} onChange={myFormik.handleChange} onBlur={myFormik.handleBlur}  type="text" name="city" id="city" class="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer" placeholder=" " required />
      <label for="city" class="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">phone</label>
  </div> */}
    <div class="flex gap-4 mt-2">
        <label class="flex items-center gap-2 cursor-pointer">
            <input value="Cairo" checked={myFormik.values.city === "Cairo"} onChange={myFormik.handleChange} onBlur={myFormik.handleBlur}  type="radio" name="city"  class="city"  />
            <span class="peer-checked:text-blue-600">Cairo</span>
        </label>
        <label class="flex items-center gap-2 cursor-pointer">
            <input value="Alex" checked={myFormik.values.city === "Alex"} onChange={myFormik.handleChange} onBlur={myFormik.handleBlur}  type="radio" name="city"  class="city" />
            <span class="peer-checked:text-blue-600">Alex</span>
        </label>
        <label class="flex items-center gap-2 cursor-pointer">
            <input  value="Ismailia" checked={myFormik.values.city === "Ismailia"} onChange={myFormik.handleChange} onBlur={myFormik.handleBlur} type="radio" name="city" class="city" />
            <span class="peer-checked:text-blue-600">ismailia</span>
        </label>
    </div>
  <button type="submit" class="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">Submit</button>
</div>

  </form>
   
   
   </>
  )
}
>>>>>>> 1587a31 (Initial commit or update from local)
