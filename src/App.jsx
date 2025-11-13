import { createBrowserRouter, RouterProvider } from "react-router-dom"
import Layout from "./componenets/Layou/Layout"
import Home from "./componenets/home/Home"
import Brands from "./componenets/Brands/Brands"
import Cart from "./componenets/Cart/Cart"
import Login from "./componenets/login/Login"
import Signin from "./componenets/sign-in/Signin"
import NotFound from "./componenets/NotFound/NotFound"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import AuthProvider from "./context/AuthContext/AuthContext"
<<<<<<< HEAD
import ProtectedData from './componenets/protectedData/protectedData';
=======
import ProtectedData from './componenets/protectedData/ProtectedData';
>>>>>>> 1587a31 (Initial commit or update from local)
import ProductDetails from "./componenets/ProductDetails/ProductDetails"
import ProductContextProvider, { ProductContext } from "./context/ProductContext/ProductContext"
import { Toaster } from "react-hot-toast"
import SpecificBrand from "./componenets/SpecificBrand/SpecificBrand"
import ProductsFromCategory from "./componenets/ProductsFromCategory/ProductsFromCategory"
import Orders from "./componenets/Orders/Orders"
import Wishlist from "./componenets/Wishlist/Wishlist"

const client = new QueryClient

const router = createBrowserRouter([
  {path: '' , element : <Layout/> , children:[
<<<<<<< HEAD
=======
    {path: '' , element:<ProtectedData> <Home/></ProtectedData>},
>>>>>>> 1587a31 (Initial commit or update from local)
    {path: '/home' , element:<ProtectedData> <Home/></ProtectedData>},
    {path: '/brands' , element:<ProtectedData> <Brands/> </ProtectedData>},
    {path: '/cart' , element:<ProtectedData> <Cart/> </ProtectedData>},
    {path: '/productDetails/:id' , element:<ProtectedData> <ProductDetails/> </ProtectedData>},
    {path: '/SpecificBrand/:id' , element:<ProtectedData> <SpecificBrand/> </ProtectedData>},
    {path: '/orders' , element:<ProtectedData> <Orders/> </ProtectedData>},
    {path: '/wishlist' , element:<ProtectedData> <Wishlist/> </ProtectedData>},



    {path: '/ProductsFromCategory/:categoryId' , element:<ProtectedData> <ProductsFromCategory/> </ProtectedData>},

    {path: '/login' , element: <Login/> },
    {path: '/signin' , element: <Signin/>},
    {path: '*' , element: <NotFound/>},
    ]
  }
]);


export default function App(){
  return (
    <>
    <QueryClientProvider client={client}>

    <AuthProvider>

    <ProductContextProvider>

    <RouterProvider router={router}/>
    <Toaster/>
 
    </ProductContextProvider>

    </AuthProvider>

    </QueryClientProvider>
    
    </>
  )
}