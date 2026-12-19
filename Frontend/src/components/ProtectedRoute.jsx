import { Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";

function ProtectedRoute() {

    const { isAuthenticated, isAuthChecked } = useSelector(
        (state) => state.auth
    );

    // Authentication check complete hone ka wait
    if (!isAuthChecked) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p>Checking authentication...</p>
            </div>
        );
    }

    // User authenticated nahi hai
    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    // User authenticated hai
    return <Outlet />;
}

export default ProtectedRoute;