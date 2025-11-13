<<<<<<< HEAD
import axios from "axios";
import { createContext, useContext, useEffect, useState } from "react";
import { AuthContext } from "../AuthContext/AuthContext";





export const ProductContext = createContext()

export default function ProductContextProvider({children}){
const {  token } = useContext(AuthContext)
const [totalCartPrice, settotalCartPrice] = useState(null)
const [numOfCartItems, setnumOfCartItems] = useState(null)
const [products, setProducts] = useState('')
const [wishListproducts, setwishListProducts] = useState([])



async function addProductToCart(id){
   const res = await axios.post('https://ecommerce.routemisr.com/api/v1/cart',{
        productId : id,
    },{
        headers:{
                token:token
        }
    })
    .then(function(res){
        console.log("sah", res);
        getProductsCart()
        return true
    })
    .catch(function(err){
        console.log(err);
        return false
    })
    return res
}
async function addProductToWishlist(id){
    const res = await axios.post('https://ecommerce.routemisr.com/api/v1/wishlist',{
        productId:id
    },{
        headers:{token}
    }).then((res)=>{
        console.log('wishlist',res);
        getProductsWishlist()
        return true
        
    }).catch((err)=>{
        console.log(err);
        return false
        
    })
    return res
}

function getProductsCart(){
    axios.get('https://ecommerce.routemisr.com/api/v1/cart',{
        headers: {
            token,
        }
    })
    .then(function(res){
        console.log("cart", res);
        setnumOfCartItems(res.data.numOfCartItems);
        settotalCartPrice( res.data.data.totalCartPrice);
        setProducts(  res.data.data.products);

    })
    .catch(function(err){
        console.log('cart',err);
        
    })
}
function getProductsWishlist(){
    axios.get('https://ecommerce.routemisr.com/api/v1/wishlist',{
        headers: {
            token,
        }
    })
    .then(function(res){
        console.log("wishlist", res);
        setwishListProducts(res.data?.data)
    })
    .catch(function(err){
        console.log('wishlist',err);
        
    })
}

useEffect(function(){
    getProductsCart()
    getProductsWishlist()
},[token])


function UpdateuserCount(id,userCount){
    axios.put(`https://ecommerce.routemisr.com/api/v1/cart/${id}`,{

            "count": userCount
         },{
            headers:{
                token:token,
            }
         })
         .then(function(res){
            console.log(res);
        setnumOfCartItems(res.data.numOfCartItems);
        settotalCartPrice( res.data.data.totalCartPrice);
        setProducts(  res.data.data.products);
            
         })
        .catch(function(err){
            console.log(err);
            
        })
}

async function deleteProductFromCart(id){
   const res = await  axios.delete(`https://ecommerce.routemisr.com/api/v1/cart/${id}`,{
        headers : {
            token:token
        }
    })
    .then(function(res){
        console.log('delete cart' , res);
        setnumOfCartItems(res.data.numOfCartItems);
        settotalCartPrice( res.data.data.totalCartPrice);
        setProducts(  res.data.data.products);
        return true

        
    })
    .catch(function(err){
        console.log('delete cart err' , err);
        return false
        
    })
    return res
}
async function deleteProductFromWishlist(id){
   const res = await  axios.delete(`https://ecommerce.routemisr.com/api/v1/wishlist/${id}`,{
        headers : {
            token:token
        }
    })
    .then(function(res){
        console.log('delete wishlist' , res);
        getProductsWishlist()
        return true

        
    })
    .catch(function(err){
        console.log('delete wishlist err' , err);
        return false
        
    })
    return res
}



    return <ProductContext.Provider value={{
        addProductToCart,
        totalCartPrice,
        numOfCartItems,
        products,
        UpdateuserCount,
        deleteProductFromCart,
        addProductToWishlist,
        getProductsWishlist,
        wishListproducts,
        deleteProductFromWishlist
    }}>
    {children}
    </ProductContext.Provider>
=======
import axios from "axios";
import { createContext, useContext, useEffect, useState } from "react";
import { AuthContext } from "../AuthContext/AuthContext";





export const ProductContext = createContext()

export default function ProductContextProvider({children}){
const {  token } = useContext(AuthContext)
const [totalCartPrice, settotalCartPrice] = useState(null)
const [numOfCartItems, setnumOfCartItems] = useState(null)
const [products, setProducts] = useState('')
const [wishListproducts, setwishListProducts] = useState([])



async function addProductToCart(id){
   const res = await axios.post('https://ecommerce.routemisr.com/api/v1/cart',{
        productId : id,
    },{
        headers:{
                token:token
        }
    })
    .then(function(res){
        console.log("sah", res);
        getProductsCart()
        return true
    })
    .catch(function(err){
        console.log(err);
        return false
    })
    return res
}
async function addProductToWishlist(id){
    const res = await axios.post('https://ecommerce.routemisr.com/api/v1/wishlist',{
        productId:id
    },{
        headers:{token}
    }).then((res)=>{
        console.log('wishlist',res);
        getProductsWishlist()
        return true
        
    }).catch((err)=>{
        console.log(err);
        return false
        
    })
    return res
}

function getProductsCart(){
    axios.get('https://ecommerce.routemisr.com/api/v1/cart',{
        headers: {
            token,
        }
    })
    .then(function(res){
        console.log("cart", res);
        setnumOfCartItems(res.data.numOfCartItems);
        settotalCartPrice( res.data.data.totalCartPrice);
        setProducts(  res.data.data.products);

    })
    .catch(function(err){
        console.log('cart',err);
        
    })
}
function getProductsWishlist(){
    axios.get('https://ecommerce.routemisr.com/api/v1/wishlist',{
        headers: {
            token,
        }
    })
    .then(function(res){
        console.log("wishlist", res);
        setwishListProducts(res.data?.data)
    })
    .catch(function(err){
        console.log('wishlist',err);
        
    })
}

useEffect(function(){
    getProductsCart()
    getProductsWishlist()
},[token])


function UpdateuserCount(id,userCount){
    axios.put(`https://ecommerce.routemisr.com/api/v1/cart/${id}`,{

            "count": userCount
         },{
            headers:{
                token:token,
            }
         })
         .then(function(res){
            console.log(res);
        setnumOfCartItems(res.data.numOfCartItems);
        settotalCartPrice( res.data.data.totalCartPrice);
        setProducts(  res.data.data.products);
            
         })
        .catch(function(err){
            console.log(err);
            
        })
}

async function deleteProductFromCart(id){
   const res = await  axios.delete(`https://ecommerce.routemisr.com/api/v1/cart/${id}`,{
        headers : {
            token:token
        }
    })
    .then(function(res){
        console.log('delete cart' , res);
        setnumOfCartItems(res.data.numOfCartItems);
        settotalCartPrice( res.data.data.totalCartPrice);
        setProducts(  res.data.data.products);
        return true

        
    })
    .catch(function(err){
        console.log('delete cart err' , err);
        return false
        
    })
    return res
}
async function deleteProductFromWishlist(id){
   const res = await  axios.delete(`https://ecommerce.routemisr.com/api/v1/wishlist/${id}`,{
        headers : {
            token:token
        }
    })
    .then(function(res){
        console.log('delete wishlist' , res);
        getProductsWishlist()
        return true

        
    })
    .catch(function(err){
        console.log('delete wishlist err' , err);
        return false
        
    })
    return res
}



    return <ProductContext.Provider value={{
        addProductToCart,
        totalCartPrice,
        numOfCartItems,
        products,
        UpdateuserCount,
        deleteProductFromCart,
        addProductToWishlist,
        getProductsWishlist,
        wishListproducts,
        deleteProductFromWishlist
    }}>
    {children}
    </ProductContext.Provider>
>>>>>>> 1587a31 (Initial commit or update from local)
}