import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";

function ProtectedRoute() {

    const { isAuthenticated, isAuthChecked } = useSelector(
        (state) => state.auth
    );

    const location = useLocation();

    // Wait for authentication check
    if (!isAuthChecked) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p>Checking authentication...</p>
            </div>
        );
    }

    // Redirect to login and preserve requested URL
    if (!isAuthenticated) {
        return (
            <Navigate
                to="/login"
                state={{ from: location }}
                replace
            />
        );
    }

    return <Outlet />;
}

export default ProtectedRoute;