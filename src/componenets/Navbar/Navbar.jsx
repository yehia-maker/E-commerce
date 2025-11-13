<<<<<<< HEAD
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faShoppingBasket } from "@fortawesome/free-solid-svg-icons";
import { useState, useEffect, useContext } from "react";
import { AuthContext } from "../../context/AuthContext/AuthContext";

export default function Navbar() {
  const { token , settoken } = useContext(AuthContext)
  const location = useLocation();
  const navigate= useNavigate()
  // const token = localStorage.getItem('tkn')
  // const [token, setToken] = useState(localStorage.getItem("tkn"));

  // useEffect(() => {
  //   // Listen for localStorage changes (e.g., login/logout)
  //   const handleStorageChange = () => {
  //     setToken(localStorage.getItem("tkn"));
  //   };

  //   window.addEventListener("storage", handleStorageChange);
  //   return () => window.removeEventListener("storage", handleStorageChange);
  // }, []);

  return (
    <nav className=" shadow-md p-4 bg-green-400">
      <div className="container mx-auto flex justify-between items-center">
        {/* Logo */}
        <Link to="/home">
          <FontAwesomeIcon icon={faShoppingBasket} className="text-2xl" /> 
          <span className="text-2xl">freshcart</span>
        </Link>

        {/* Menu Links */}
        <div className=" sm:block">
          <div className="flex space-x-4">
            {/* Show login/signin if no token, otherwise show brands/cart/orders */}
            {!token ? (
              <>
                <Link to="/login" className={getNavLinkClass(location, "/login")}>
                  Login
                </Link>
                <Link to="/signin" className={getNavLinkClass(location, "/signin")}>
                  SignUp
                </Link>
              </>
            ) : (
              <>
                <Link to="/brands" className={getNavLinkClass(location, "/brands")}>
                  Brands
                </Link>
                <Link to="/cart" className={getNavLinkClass(location, "/cart")}>
                  Cart
                </Link>
                <Link to="/wishlist" className={getNavLinkClass(location, "/wishlist")}>
                  Wishlist
                </Link>
                <Link to="/orders" className={getNavLinkClass(location, "/orders")}>
                  Orders
                </Link>

                {/* Logout Button */}
                <button
                  onClick={() => {
                    localStorage.removeItem("tkn");
                    settoken(null);
                    navigate('/login')
                  }}
                  className="rounded-md px-3 py-2 text-sm font-medium text-black hover:bg-gray-700 hover:text-white"
                >
                  Logout
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

// Helper function for active link styling
function getNavLinkClass(location, path) {
  return `rounded-md px-3 py-2 text-sm font-medium ${
    location.pathname === path ? "bg-gray-900 text-white" : "text-black hover:bg-gray-700 hover:text-white"
  }`;
}
=======
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faShoppingBasket } from "@fortawesome/free-solid-svg-icons";
import { useState, useEffect, useContext } from "react";
import { AuthContext } from "../../context/AuthContext/AuthContext";

export default function Navbar() {
  const { token , settoken } = useContext(AuthContext)
  const location = useLocation();
  const navigate= useNavigate()
  // const token = localStorage.getItem('tkn')
  // const [token, setToken] = useState(localStorage.getItem("tkn"));

  // useEffect(() => {
  //   // Listen for localStorage changes (e.g., login/logout)
  //   const handleStorageChange = () => {
  //     setToken(localStorage.getItem("tkn"));
  //   };

  //   window.addEventListener("storage", handleStorageChange);
  //   return () => window.removeEventListener("storage", handleStorageChange);
  // }, []);

  return (
    <nav className=" shadow-md p-4 bg-green-400">
      <div className="container mx-auto flex justify-between items-center">
        {/* Logo */}
        <Link to="/home">
          <FontAwesomeIcon icon={faShoppingBasket} className="text-2xl" /> 
          <span className="text-2xl">freshcart</span>
        </Link>

        {/* Menu Links */}
        <div className=" sm:block">
          <div className="flex space-x-4">
            {/* Show login/signin if no token, otherwise show brands/cart/orders */}
            {!token ? (
              <>
                <Link to="/login" className={getNavLinkClass(location, "/login")}>
                  Login
                </Link>
                <Link to="/signin" className={getNavLinkClass(location, "/signin")}>
                  SignUp
                </Link>
              </>
            ) : (
              <>
                <Link to="/brands" className={getNavLinkClass(location, "/brands")}>
                  Brands
                </Link>
                <Link to="/cart" className={getNavLinkClass(location, "/cart")}>
                  Cart
                </Link>
                <Link to="/wishlist" className={getNavLinkClass(location, "/wishlist")}>
                  Wishlist
                </Link>
                <Link to="/orders" className={getNavLinkClass(location, "/orders")}>
                  Orders
                </Link>

                {/* Logout Button */}
                <button
                  onClick={() => {
                    localStorage.removeItem("tkn");
                    settoken(null);
                    navigate('/login')
                  }}
                  className="rounded-md px-3 py-2 text-sm font-medium text-black hover:bg-gray-700 hover:text-white"
                >
                  Logout
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

// Helper function for active link styling
function getNavLinkClass(location, path) {
  return `rounded-md px-3 py-2 text-sm font-medium ${
    location.pathname === path ? "bg-gray-900 text-white" : "text-black hover:bg-gray-700 hover:text-white"
  }`;
}
>>>>>>> 1587a31 (Initial commit or update from local)
