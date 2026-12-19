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
        <nav className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 md:px-6">
<h2 className="font-semibold">
    Welcome, {user?.name || "Guest"}
</h2>
            <div className="flex items-center gap-3">

                <button
                    onClick={toggleSidebar}
                    className="md:hidden text-2xl text-slate-600"
                >
                    ☰
                </button>

                <h1 className="text-2xl font-bold text-blue-600">
                    WorkSphere
                </h1>

            </div>

            <div className="flex items-center gap-4">

                <button className="text-slate-600">
                    Notifications
                </button>
                <button
                onClick={handleLogout}
                className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"

                >Logout

                </button>
                <div className="h-9 w-9 rounded-full bg-blue-600 flex items-center justify-center text-white font-semibold">
                    A
                </div>

            </div>

        </nav>
    );
}

export default Navbar;