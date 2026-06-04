

import { Navigate } from "react-router-dom";
function ProtectedRoute({ children }) {
    const isAuthenicated = localStorage.getItem('access')
    return isAuthenicated ? children : <Navigate to="/" />
}
export default ProtectedRoute
