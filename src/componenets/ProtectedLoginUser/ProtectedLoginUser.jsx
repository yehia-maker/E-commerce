<<<<<<< HEAD


import { Navigate } from "react-router-dom"

export default function ProtectedLoginUser({children}){
    if(!localStorage.getItem('tkn')== null){
      return <Navigate to={'/home'} />
    }
    return children
}
=======


import { Navigate } from "react-router-dom"

export default function ProtectedLoginUser({children}){
    if(!localStorage.getItem('tkn')== null){
      return <Navigate to={'/home'} />
    }
    return children
}
>>>>>>> 1587a31 (Initial commit or update from local)
