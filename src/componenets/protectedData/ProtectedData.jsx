<<<<<<< HEAD
import { Navigate } from "react-router-dom"




export default function ProtectedData({children}){
    if(localStorage.getItem('tkn')== null){
      return <Navigate to={'/Login'} />
    }
    return children
=======
import { Navigate } from "react-router-dom"




export default function ProtectedData({children}){
    if(localStorage.getItem('tkn')== null){
      return <Navigate to={'/Login'} />
    }
    return children
>>>>>>> 1587a31 (Initial commit or update from local)
}