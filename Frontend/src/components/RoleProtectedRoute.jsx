import { Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";

function RoleProtectedRoute({ allowedRoles }) {
const userRole = useSelector(
    (state)=>state.auth.user?.role
);

    const hasPermission = allowedRoles.includes(userRole);
    

    if (!hasPermission) {
        return <Navigate to="/unauthorized" replace />;
    }

    return <Outlet />;
}

export default RoleProtectedRoute;