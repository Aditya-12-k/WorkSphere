import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate,useLocation } from "react-router-dom";
import { loginUser } from "../redux/slices/authSlice";
function Login() {

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();
    const { isLoading, error } = useSelector(
        (state) => state.auth
    );

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

   const handleLogin = async (e) => {
    e.preventDefault();

    try {
        await dispatch(
            loginUser({ email, password })
        ).unwrap();

        // Get previous requested URL
        const from = location.state?.from;

        // Redirect to previous page or Dashboard
        if (from) {
            navigate(
                `${from.pathname}${from.search}${from.hash}`,
                { replace: true }
            );
        } else {
            navigate("/", { replace: true });
        }

    } catch (error) {
        console.log("Login Error:", error);
    }
};

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4 py-6">

            <form
                onSubmit={handleLogin}
                className="bg-white p-6 sm:p-8 rounded-xl shadow-md w-full max-w-md"
            >

                <h1 className="text-2xl font-bold mb-6">
                    WorkSphere Login
                </h1>

                <input
                    type="email"
                    placeholder="Enter Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full border p-3 rounded-lg mb-4"
                    required
                />

                <input
                    type="password"
                    placeholder="Enter Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full border p-3 rounded-lg mb-4"
                    required
                />

                {error && (
                    <p className="text-red-500 mb-4">
                        {error}
                    </p>
                )}

                <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50"
                >
                    {isLoading ? "Logging in..." : "Login"}
                </button>

            </form>
        </div>
    );
}

export default Login;