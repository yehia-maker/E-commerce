<<<<<<< HEAD
import { createContext, useEffect, useState } from "react"


export const AuthContext = createContext()
export default function AuthProvider({children}){
  const [token , settoken] = useState('')

useEffect(function(){
    const tkn = localStorage.getItem('tkn')
if(localStorage.getItem!= null){
    settoken(tkn)
}
},[])
 

    return<AuthContext.Provider value={{
        settoken,
        token,
    }}>
    {children}
    </AuthContext.Provider>
=======
import { createContext, useEffect, useState } from "react"


export const AuthContext = createContext()
export default function AuthProvider({children}){
  const [token , settoken] = useState('')

useEffect(function(){
    const tkn = localStorage.getItem('tkn')
if(localStorage.getItem!= null){
    settoken(tkn)
}
},[])
 

    return<AuthContext.Provider value={{
        settoken,
        token,
    }}>
    {children}
    </AuthContext.Provider>
>>>>>>> 1587a31 (Initial commit or update from local)
}