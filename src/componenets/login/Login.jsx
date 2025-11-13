<<<<<<< HEAD
import axios from "axios"
import { useFormik } from "formik"
import { useContext, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import * as yup from 'yup'
import { AuthContext } from "../../context/AuthContext/AuthContext"
const values = {
  email:'',
  password:"",
}

export default function Login(){
  const {settoken} = useContext(AuthContext)
  const navigate = useNavigate()
  const [successMessaage , setsuccessMessaage] = useState(false)
  const [errorMessaage , seterrorMessaage] = useState(false)

  function userLogin(values){
    console.log(values);
    
    axios.post("https://ecommerce.routemisr.com/api/v1/auth/signin",values)
    .then(function(res){
      console.log('res', res);
      setsuccessMessaage(true)
      seterrorMessaage(false)
      settoken(res.data.token)
      setTimeout(()=>{
        navigate('/home')
      },2000)
      console.log('token', res.data.token);
      localStorage.setItem('tkn',res.data.token )
    })
    .catch(function(err){
      console.log('res', err);
      seterrorMessaage(true)

    })
  }
  
 const myformik =  useFormik({
    initialValues:values,
    onSubmit:userLogin,
    validationSchema:yup.object().shape({
       name: yup.string().min(3, 'name must be 3 char').max(12, 'name 12'),
       email: yup.string().required().email('email not match'),
      
    })
  })
  
  
  
  return (
      <>
      <div className="title flex justify-center items-center mt-5 flex-col ">
        <h1 className="font-serif text-5xl text-green-700 border-b-2  ">Welcome Back</h1>
        <p className="text-gray-700 text-lg">sign in into your account</p>
      </div>
      <form class="max-w-md mx-auto mt-11" onSubmit={myformik.handleSubmit}>
      {successMessaage?<div className="bg-green-600 text-white p-2 mt-1 rounded-lg">Account Logged in successfully</div>:''}
      {errorMessaage?<div className="bg-red-700 text-white p-2 mt-1 mb-3 rounded-lg">Account not found</div>:''}
  <div class="relative z-0 w-full mb-5 group">
      <input onChange={myformik.handleChange} onBlur={myformik.handleBlur} value={myformik.values.email} type="email" name="email" id="email" class="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer mt-2" placeholder=" " required />
      <label for="email" class="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-9 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 ">Email address</label>
  </div>
  {myformik.errors.email && myformik.touched.email
  ?<div className="bg-red-600 p-2 mt-1 rounded-full mb-2  ">{myformik.errors.email}</div>
:""}
  <div class="relative z-0 w-full mb-5 group">
      <input onChange={myformik.handleChange} onBlur={myformik.handleBlur} value={myformik.values.password} type="password" name="password" id="password" class="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer" placeholder=" " required />
      <label for="password" class="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-8 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">Password</label>
  </div>
  {myformik.errors.password && myformik.touched.password
  ?<div className="bg-red-600 p-2 mt-1 rounded-full mb-2 ">{myformik.errors.password}</div>
:""}
  <button type="submit" class="text-white bg-green-700 hover:bg-green-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">Submit</button>

    <p className="mt-2 text-center">dont have an account?<Link className="text-green-600 hover:underline text-center " to={'/signin'}>signUp</Link></p>
    </form>
      
      
      
      </>
    )
=======
import axios from "axios"
import { useFormik } from "formik"
import { useContext, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import * as yup from 'yup'
import { AuthContext } from "../../context/AuthContext/AuthContext"
const values = {
  email:'',
  password:"",
}

export default function Login(){
  const {settoken} = useContext(AuthContext)
  const navigate = useNavigate()
  const [successMessaage , setsuccessMessaage] = useState(false)
  const [errorMessaage , seterrorMessaage] = useState(false)

  function userLogin(values){
    console.log(values);
    
    axios.post("https://ecommerce.routemisr.com/api/v1/auth/signin",values)
    .then(function(res){
      console.log('res', res);
      setsuccessMessaage(true)
      seterrorMessaage(false)
      settoken(res.data.token)
      setTimeout(()=>{
        navigate('/home')
      },2000)
      console.log('token', res.data.token);
      localStorage.setItem('tkn',res.data.token )
    })
    .catch(function(err){
      console.log('res', err);
      seterrorMessaage(true)

    })
  }
  
 const myformik =  useFormik({
    initialValues:values,
    onSubmit:userLogin,
    validationSchema:yup.object().shape({
       name: yup.string().min(3, 'name must be 3 char').max(12, 'name 12'),
       email: yup.string().required().email('email not match'),
      
    })
  })
  
  
  
  return (
      <>
      <div className="title flex justify-center items-center mt-5 flex-col ">
        <h1 className="font-serif text-5xl text-green-700 border-b-2  ">Welcome Back</h1>
        <p className="text-gray-700 text-lg">sign in into your account</p>
      </div>
      <form class="max-w-md mx-auto mt-11" onSubmit={myformik.handleSubmit}>
      {successMessaage?<div className="bg-green-600 text-white p-2 mt-1 rounded-lg">Account Logged in successfully</div>:''}
      {errorMessaage?<div className="bg-red-700 text-white p-2 mt-1 mb-3 rounded-lg">Account not found</div>:''}
  <div class="relative z-0 w-full mb-5 group">
      <input onChange={myformik.handleChange} onBlur={myformik.handleBlur} value={myformik.values.email} type="email" name="email" id="email" class="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer mt-2" placeholder=" " required />
      <label for="email" class="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-9 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 ">Email address</label>
  </div>
  {myformik.errors.email && myformik.touched.email
  ?<div className="bg-red-600 p-2 mt-1 rounded-full mb-2  ">{myformik.errors.email}</div>
:""}
  <div class="relative z-0 w-full mb-5 group">
      <input onChange={myformik.handleChange} onBlur={myformik.handleBlur} value={myformik.values.password} type="password" name="password" id="password" class="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer" placeholder=" " required />
      <label for="password" class="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-8 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">Password</label>
  </div>
  {myformik.errors.password && myformik.touched.password
  ?<div className="bg-red-600 p-2 mt-1 rounded-full mb-2 ">{myformik.errors.password}</div>
:""}
  <button type="submit" class="text-white bg-green-700 hover:bg-green-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">Submit</button>

    <p className="mt-2 text-center">dont have an account?<Link className="text-green-600 hover:underline text-center " to={'/signin'}>signUp</Link></p>
    </form>
      
      
      
      </>
    )
>>>>>>> 1587a31 (Initial commit or update from local)
  }