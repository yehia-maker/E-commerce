<<<<<<< HEAD
import { useContext } from "react"
import { useParams } from "react-router-dom"
import { ProductContext } from "../../context/ProductContext/ProductContext"
import toast from "react-hot-toast"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faCartArrowDown } from "@fortawesome/free-solid-svg-icons"

export default function Wishlist() {
    // const { id } = useParams()
    const { getProductsWishlist, wishListproducts, deleteProductFromWishlist, addProductToCart } = useContext(ProductContext)

    //   getProductsWishlist()
    //   const wishlistProducts = data?.data.data
    //   console.log("wishlistProducts",wishListproducts);
    async function handleDeleteProductFromWishlist(id) {
        const res = await deleteProductFromWishlist(id)
        if (res) {
            toast.success('prodcut deleted')

        }
        else {
            toast.error('there is an error please try again')
        }
    }
    async function handleAddProductToCart(id) {
        const res = await addProductToCart(id)
        if (res) {
            toast.success('prodcut added successfully')

        }
        else {
            toast.error('there is an error please try again')
        }
    }


    return (
        <>
            <div className="p-5">
                <div class="relative overflow-x-auto shadow-md sm:rounded-lg">
                    <table class="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                        <thead class="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                            <tr>
                                <th scope="col" class="px-16 py-3">
                                    <span class="sr-only">Image</span>
                                </th>
                                <th scope="col" class="px-6 py-3">
                                    Product
                                </th>
                                {/* <th scope="col" class="px-6 py-3">
                                    Qty
                                </th> */}
                                <th scope="col" class="px-6 py-3">
                                    Price
                                </th>
                                <th scope="col" class="px-6 py-3">
                                    Action
                                </th>
                            </tr>
                        </thead>
                        <tbody>

                            {wishListproducts?.map((product) => (
                                <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200 hover:bg-gray-50 dark:hover:bg-gray-600">
                                    <td className="p-4">
                                        <img src={product?.imageCover} className="w-16 md:w-32 max-w-full max-h-full" alt="Appl/e Watch" />
                                    </td>
                                    <td className="px-6 py-4 font-semibold text-gray-900 dark:text-white">
                                        {product?.title}
                                    </td>
                                    {/* <td className="px-6 py-4">
                                        <div className="flex items-center">
                                            <button onClick={() => handleUserCount(product?._id, product?.count - 1)} className="inline-flex items-center justify-center p-1 me-3 text-sm font-medium h-6 w-6 text-gray-500 bg-white border border-gray-300 rounded-full focus:outline-none hover:bg-gray-100 focus:ring-4 focus:ring-gray-200 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-600 dark:hover:bg-gray-700 dark:hover:border-gray-600 dark:focus:ring-gray-700" type="button">
                                                <span className="sr-only">Quantity button</span>
                                                <svg className="w-3 h-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 18 2">
                                                    <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M1 1h16" />
                                                </svg>
                                            </button>
                                            <div>
                                                <input type="number" id="first_product" className="bg-gray-50 w-14 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block px-2.5 py-1 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" value={product?.count} required />
                                            </div>
                                            <button onClick={() => handleUserCount(product?._id, product?.count + 1)} className="inline-flex items-center justify-center h-6 w-6 p-1 ms-3 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-full focus:outline-none hover:bg-gray-100 focus:ring-4 focus:ring-gray-200 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-600 dark:hover:bg-gray-700 dark:hover:border-gray-600 dark:focus:ring-gray-700" type="button">
                                                <span className="sr-only">Quantity button</span>
                                                <svg className="w-3 h-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 18 18">
                                                    <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 1v16M1 9h16" />
                                                </svg>
                                            </button>
                                        </div>
                                    </td> */}
                                    <td className="px-6 py-4 font-semibold text-gray-900 dark:text-white">
                                        {product?.price}
                                        {/* {product?.price * product?.count} */}
                                    </td>
                                    <td className="px-6 py-4">
                                        <button onClick={() => handleDeleteProductFromWishlist(product?._id)} className="font-medium text-red-600 dark:text-red-500 hover:underline">Remove</button>
                                    </td>
                                    <td className=" py-4">
                                        <button onClick={() => handleAddProductToCart(product?._id)} className="text-white upper  flex justify-centern items-center gap-2 bg-green-700 hover:bg-green-800 focus:ring-4 focus:ring-green-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800" >
                                            Cart
                                            <FontAwesomeIcon icon={faCartArrowDown} className="text-white text-sm " />


                                        </button>                                    </td>

                                </tr>
                            ))}

                        </tbody>
                    </table>
                </div>
            </div>
        </>
    )
=======
import { useContext } from "react"
import { useParams } from "react-router-dom"
import { ProductContext } from "../../context/ProductContext/ProductContext"
import toast from "react-hot-toast"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faCartArrowDown } from "@fortawesome/free-solid-svg-icons"

export default function Wishlist() {
    // const { id } = useParams()
    const { getProductsWishlist, wishListproducts, deleteProductFromWishlist, addProductToCart } = useContext(ProductContext)

    //   getProductsWishlist()
    //   const wishlistProducts = data?.data.data
    //   console.log("wishlistProducts",wishListproducts);
    async function handleDeleteProductFromWishlist(id) {
        const res = await deleteProductFromWishlist(id)
        if (res) {
            toast.success('prodcut deleted')

        }
        else {
            toast.error('there is an error please try again')
        }
    }
    async function handleAddProductToCart(id) {
        const res = await addProductToCart(id)
        if (res) {
            toast.success('prodcut added successfully')

        }
        else {
            toast.error('there is an error please try again')
        }
    }


    return (
        <>
            <div className="p-5">
                <div class="relative overflow-x-auto shadow-md sm:rounded-lg">
                    <table class="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                        <thead class="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                            <tr>
                                <th scope="col" class="px-16 py-3">
                                    <span class="sr-only">Image</span>
                                </th>
                                <th scope="col" class="px-6 py-3">
                                    Product
                                </th>
                                {/* <th scope="col" class="px-6 py-3">
                                    Qty
                                </th> */}
                                <th scope="col" class="px-6 py-3">
                                    Price
                                </th>
                                <th scope="col" class="px-6 py-3">
                                    Action
                                </th>
                            </tr>
                        </thead>
                        <tbody>

                            {wishListproducts?.map((product) => (
                                <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200 hover:bg-gray-50 dark:hover:bg-gray-600">
                                    <td className="p-4">
                                        <img src={product?.imageCover} className="w-16 md:w-32 max-w-full max-h-full" alt="Appl/e Watch" />
                                    </td>
                                    <td className="px-6 py-4 font-semibold text-gray-900 dark:text-white">
                                        {product?.title}
                                    </td>
                                    {/* <td className="px-6 py-4">
                                        <div className="flex items-center">
                                            <button onClick={() => handleUserCount(product?._id, product?.count - 1)} className="inline-flex items-center justify-center p-1 me-3 text-sm font-medium h-6 w-6 text-gray-500 bg-white border border-gray-300 rounded-full focus:outline-none hover:bg-gray-100 focus:ring-4 focus:ring-gray-200 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-600 dark:hover:bg-gray-700 dark:hover:border-gray-600 dark:focus:ring-gray-700" type="button">
                                                <span className="sr-only">Quantity button</span>
                                                <svg className="w-3 h-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 18 2">
                                                    <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M1 1h16" />
                                                </svg>
                                            </button>
                                            <div>
                                                <input type="number" id="first_product" className="bg-gray-50 w-14 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block px-2.5 py-1 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" value={product?.count} required />
                                            </div>
                                            <button onClick={() => handleUserCount(product?._id, product?.count + 1)} className="inline-flex items-center justify-center h-6 w-6 p-1 ms-3 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-full focus:outline-none hover:bg-gray-100 focus:ring-4 focus:ring-gray-200 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-600 dark:hover:bg-gray-700 dark:hover:border-gray-600 dark:focus:ring-gray-700" type="button">
                                                <span className="sr-only">Quantity button</span>
                                                <svg className="w-3 h-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 18 18">
                                                    <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 1v16M1 9h16" />
                                                </svg>
                                            </button>
                                        </div>
                                    </td> */}
                                    <td className="px-6 py-4 font-semibold text-gray-900 dark:text-white">
                                        {product?.price}
                                        {/* {product?.price * product?.count} */}
                                    </td>
                                    <td className="px-6 py-4">
                                        <button onClick={() => handleDeleteProductFromWishlist(product?._id)} className="font-medium text-red-600 dark:text-red-500 hover:underline">Remove</button>
                                    </td>
                                    <td className=" py-4">
                                        <button onClick={() => handleAddProductToCart(product?._id)} className="text-white upper  flex justify-centern items-center gap-2 bg-green-700 hover:bg-green-800 focus:ring-4 focus:ring-green-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800" >
                                            Cart
                                            <FontAwesomeIcon icon={faCartArrowDown} className="text-white text-sm " />


                                        </button>                                    </td>

                                </tr>
                            ))}

                        </tbody>
                    </table>
                </div>
            </div>
        </>
    )
>>>>>>> 1587a31 (Initial commit or update from local)
}