import { Navigate, Outlet } from "react-router-dom"
import { useAppSelector } from "../app/hooks"

const ProtectedRoute = () => {
    const {user, isLoading} = useAppSelector((state) => state.auth)

    if(isLoading) {
        return <p>Checking authentication...</p>
    }
  
    if(!user) {
        return <Navigate to="/login" replace />
    }

    return <Outlet />
}

export default ProtectedRoute
