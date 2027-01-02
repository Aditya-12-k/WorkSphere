import {useSelector,useDispatch} from "react-redux";
import { useNavigate } from "react-router-dom";
import{logout} from "../redux/slices/authSlice"
import api from "../services/api";
function Navbar({ toggleSidebar }) {
    
//    const isAuthenticated = useSelector(
//     (state)=>state.auth.isAuthenticated
//    );
//    const isLoading = useSelector(
//     (state)=>state.auth.isLoading
//    );
   const dispatch = useDispatch();
   const navigate = useNavigate();
   const user = useSelector((state)=>state.auth.user);
    const handleLogout = async ()=>{
        try{
            // backendd logout api call
            await api.post("/auth/logout");
            // Redux state clear
            dispatch(logout());
            //login page par redirect
            navigate("/login");
        }catch(error){
            console.error("Logout Failed:",error);
        }
    }
    return (
        <nav className="sticky top-0 z-50 h-16 bg-white border-b border-slate-200 flex items-center justify-between gap-2 px-3 sm:px-4 lg:px-6">
            <div className="flex items-center gap-2 sm:gap-3 min-w-0">

                <button
                    type="button"
                    onClick={toggleSidebar}
                    aria-label="Toggle menu"
                    className="lg:hidden shrink-0 inline-flex items-center justify-center p-2 rounded-lg text-2xl leading-none text-slate-600 hover:bg-slate-100"
                >
                    ☰
                </button>

                <h1 className="text-lg sm:text-xl lg:text-2xl font-bold text-blue-600 whitespace-nowrap shrink-0">
                    WorkSphere
                </h1>

                <h2 className="hidden md:block font-semibold text-slate-700 truncate ml-2">
                    Welcome, {user?.name || "Guest"}
                </h2>

            </div>

            <div className="flex items-center gap-1.5 sm:gap-3 lg:gap-4 shrink-0">

                <button className="whitespace-nowrap shrink-0 text-xs sm:text-sm font-medium text-slate-600 hover:text-slate-900 px-2 py-1.5 sm:px-3 sm:py-2 rounded-lg hover:bg-slate-100">
                    Notifications
                </button>
                <button
                    onClick={handleLogout}
                    className="whitespace-nowrap shrink-0 bg-red-500 text-white text-xs sm:text-sm font-medium px-2.5 py-1.5 sm:px-4 sm:py-2 rounded-lg hover:bg-red-600"
                >
                    Logout
                </button>
                <div className="hidden sm:flex h-9 w-9 shrink-0 rounded-full bg-blue-600 items-center justify-center text-white font-semibold">
                    A
                </div>

            </div>

        </nav>
    );
}

export default Navbar;