import { useSelector } from "react-redux"
import { Navigate } from "react-router-dom"
import type { RootState } from "../global/store"




interface protectedProps{
    children: React.ReactNode
}

const ProtectedRoute = ({children} : protectedProps) =>{
    const token = useSelector((state: RootState) => state.auth.token) 
    

    console.log("access", token)

    if (!token) {
        return <Navigate to="/" replace /> 
       }

       return <>{children}</>


}


export default ProtectedRoute