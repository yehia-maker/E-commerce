<<<<<<< HEAD
import axios from "axios"
import { useFormik } from "formik"
import { useState } from "react"
import { useNavigate } from "react-router-dom"
import * as yup from 'yup'





export default function Signin(){
  const [successMessaage , setsuccessMessaage] = useState(false)
  const [errorMessaage , seterrorMessaage] = useState(false)

    const navigate = useNavigate()
  const values = {
    name: "",
    email: "",
    password: "",
    rePassword: "",
    phone:'',
}
async function signinuser(values){
  
  console.log('values', values);
   axios.post("https://ecommerce.routemisr.com/api/v1/auth/signup",values)
   .then(function(res){
    console.log('res',res);
    setsuccessMessaage(true)
    setTimeout(()=>{
      navigate('/login')
    } , 2000)
   })
   .catch(function(err){
    console.log(err);
    seterrorMessaage(true)
    setTimeout(()=>{
    seterrorMessaage(false)

    },3000)
   })
}




    const myfromik = useFormik({
      initialValues:values,
      onSubmit:signinuser,
      validationSchema:yup.object().shape({
        name: yup.string().min(3, 'name must be 3 char').max(12, 'name 12'),
        email: yup.string().required().email('email not match'),
        password: yup.string().required().min(6,'minimum 3 '),
        rePassword: yup.string().required().oneOf([yup.ref('password')], 'password doesnt match'),
        // phone: yup.string()
        // .required('Phone number is required').matches(
        //     /^{0-9}11$/,
        //     'Phone number must be a valid Egyptian number starting with 010, 011, 012, or 015'
        // )
      })
    
    })
    
    
    
    
    
    
    
    
    return (<>
     <div className="title flex justify-center items-center mt-5">
        <h1 className="font-serif text-5xl text-green-800">Signup</h1>
      </div>

<form class="max-w-md mx-auto mt-8" onSubmit={myfromik.handleSubmit}>
  {successMessaage?<div className="bg-green-600 text-white p-2 mt-1 rounded-lg">Account Created</div>:''}
  {errorMessaage?<div className="bg-red-700 text-white p-2 mt-1 mb-3 rounded-lg">Account Already Exist</div>:''}

  <div class="relative z-0 w-full mb-5 group">
      <input v onChange={myfromik.handleChange} value={myfromik.values.name} onBlur={myfromik.handleBlur} type="text"  name="name" id="name" class="block py-2.5 px-0 w-full text-sm  text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer" placeholder=" " required />
      <label for="name" class="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-7 scale-75 top-3 -z-10 origin-[0]   peer-focus:start-0 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">Name</label>
  </div>

 {myfromik.touched.name && myfromik.errors.name? 
    <div className="bg-red-700 text-white p-2 mt-1 rounded-lg">{ myfromik.errors.name}</div>
    :""
    }

  <div class="relative z-0 w-full mb-5 group">
      <input onChange={myfromik.handleChange} value={myfromik.values.email} onBlur={myfromik.handleBlur} type="email" name="email" id="email" class="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer" placeholder=" " required />
      <label for="email" class="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-7 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">Email</label>
  </div>
  {myfromik.errors.email && myfromik.touched.email
  ? <div className="bg-red-700 text-white p-2 mt-1 rounded-lg">{ myfromik.errors.email}</div>
  :""
  }
  <div class="relative z-0 w-full mb-3 group">
      <input onChange={myfromik.handleChange} value={myfromik.values.password} onBlur={myfromik.handleBlur} type="password" name="password" id="password" class="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer" placeholder=" " required />
      <label for="password" class="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-7 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6"> Password</label>
  </div>
  {myfromik.errors.password && myfromik.touched.password
  ? <div className="bg-red-700 text-white p-2 mt-1 rounded-lg">{ myfromik.errors.password}</div>
  :""
  }
  <div class="relative z-0 w-full mb-5 group">
      <input onChange={myfromik.handleChange} value={myfromik.values.rePassword} onBlur={myfromik.handleBlur} type="password" name="rePassword" id="rePassword" class="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer" placeholder=" " required />
      <label for="rePassword" class="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">Confirm password</label>
  </div>
  {myfromik.errors.rePassword && myfromik.touched.rePassword
  ? <div className="bg-red-700 text-white p-2 mt-1 rounded-lg">{ myfromik.errors.rePassword}</div>
  :""
  }
  <div class="relative z-0 w-full mb-5 group">
      <input onChange={myfromik.handleChange} value={myfromik.values.phone} onBlur={myfromik.handleBlur} type="text" name="phone" id="phone" class="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer" placeholder=" " required />
      <label for="phone" class="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-7 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">Phone</label>
  </div>
  {myfromik.errors.phone && myfromik.touched.phone
  ? <div className="bg-red-700 text-white p-2 mt-1 rounded-lg">{ myfromik.errors.phone}</div>
  :""
  }
  <button type="submit" class="text-white bg-green-700 hover:bg-green-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">Submit</button>
</form>

    
    
    
    
    
    
    
    </>
    )  
=======
import axios from "axios"
import { useFormik } from "formik"
import { useState } from "react"
import { useNavigate } from "react-router-dom"
import * as yup from 'yup'





export default function Signin(){
  const [successMessaage , setsuccessMessaage] = useState(false)
  const [errorMessaage , seterrorMessaage] = useState(false)

    const navigate = useNavigate()
  const values = {
    name: "",
    email: "",
    password: "",
    rePassword: "",
    phone:'',
}
async function signinuser(values){
  
  console.log('values', values);
   axios.post("https://ecommerce.routemisr.com/api/v1/auth/signup",values)
   .then(function(res){
    console.log('res',res);
    setsuccessMessaage(true)
    setTimeout(()=>{
      navigate('/login')
    } , 2000)
   })
   .catch(function(err){
    console.log(err);
    seterrorMessaage(true)
    setTimeout(()=>{
    seterrorMessaage(false)

    },3000)
   })
}




    const myfromik = useFormik({
      initialValues:values,
      onSubmit:signinuser,
      validationSchema:yup.object().shape({
        name: yup.string().min(3, 'name must be 3 char').max(12, 'name 12'),
        email: yup.string().required().email('email not match'),
        password: yup.string().required().min(6,'minimum 3 '),
        rePassword: yup.string().required().oneOf([yup.ref('password')], 'password doesnt match'),
        // phone: yup.string()
        // .required('Phone number is required').matches(
        //     /^{0-9}11$/,
        //     'Phone number must be a valid Egyptian number starting with 010, 011, 012, or 015'
        // )
      })
    
    })
    
    
    
    
    
    
    
    
    return (<>
     <div className="title flex justify-center items-center mt-5">
        <h1 className="font-serif text-5xl text-green-800">Signup</h1>
      </div>

<form class="max-w-md mx-auto mt-8" onSubmit={myfromik.handleSubmit}>
  {successMessaage?<div className="bg-green-600 text-white p-2 mt-1 rounded-lg">Account Created</div>:''}
  {errorMessaage?<div className="bg-red-700 text-white p-2 mt-1 mb-3 rounded-lg">Account Already Exist</div>:''}

  <div class="relative z-0 w-full mb-5 group">
      <input v onChange={myfromik.handleChange} value={myfromik.values.name} onBlur={myfromik.handleBlur} type="text"  name="name" id="name" class="block py-2.5 px-0 w-full text-sm  text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer" placeholder=" " required />
      <label for="name" class="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-7 scale-75 top-3 -z-10 origin-[0]   peer-focus:start-0 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">Name</label>
  </div>

 {myfromik.touched.name && myfromik.errors.name? 
    <div className="bg-red-700 text-white p-2 mt-1 rounded-lg">{ myfromik.errors.name}</div>
    :""
    }

  <div class="relative z-0 w-full mb-5 group">
      <input onChange={myfromik.handleChange} value={myfromik.values.email} onBlur={myfromik.handleBlur} type="email" name="email" id="email" class="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer" placeholder=" " required />
      <label for="email" class="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-7 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">Email</label>
  </div>
  {myfromik.errors.email && myfromik.touched.email
  ? <div className="bg-red-700 text-white p-2 mt-1 rounded-lg">{ myfromik.errors.email}</div>
  :""
  }
  <div class="relative z-0 w-full mb-3 group">
      <input onChange={myfromik.handleChange} value={myfromik.values.password} onBlur={myfromik.handleBlur} type="password" name="password" id="password" class="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer" placeholder=" " required />
      <label for="password" class="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-7 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6"> Password</label>
  </div>
  {myfromik.errors.password && myfromik.touched.password
  ? <div className="bg-red-700 text-white p-2 mt-1 rounded-lg">{ myfromik.errors.password}</div>
  :""
  }
  <div class="relative z-0 w-full mb-5 group">
      <input onChange={myfromik.handleChange} value={myfromik.values.rePassword} onBlur={myfromik.handleBlur} type="password" name="rePassword" id="rePassword" class="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer" placeholder=" " required />
      <label for="rePassword" class="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">Confirm password</label>
  </div>
  {myfromik.errors.rePassword && myfromik.touched.rePassword
  ? <div className="bg-red-700 text-white p-2 mt-1 rounded-lg">{ myfromik.errors.rePassword}</div>
  :""
  }
  <div class="relative z-0 w-full mb-5 group">
      <input onChange={myfromik.handleChange} value={myfromik.values.phone} onBlur={myfromik.handleBlur} type="text" name="phone" id="phone" class="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer" placeholder=" " required />
      <label for="phone" class="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-7 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">Phone</label>
  </div>
  {myfromik.errors.phone && myfromik.touched.phone
  ? <div className="bg-red-700 text-white p-2 mt-1 rounded-lg">{ myfromik.errors.phone}</div>
  :""
  }
  <button type="submit" class="text-white bg-green-700 hover:bg-green-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">Submit</button>
</form>

    
    
    
    
    
    
    
    </>
    )  
>>>>>>> 1587a31 (Initial commit or update from local)
  }