import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { initializeAuth } from "./redux/slices/authSlice";
import { lazy, Suspense } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Register from "./pages/Register";
import MainLayout from "./components/MainLayout";
import ProtectedRoute from "./components/ProtectedRoute";
// import RoleProtectedRoute from "./components/RoleProtectedRoute";

const Dashboard = lazy(() => import("./pages/Dashboard"));
const Employees = lazy(() => import("./pages/Employees"));
const Projects = lazy(() => import("./pages/Projects"));
const Tasks = lazy(() => import("./pages/Tasks"));
const ProjectDetails = lazy(() => import("./pages/ProjectDetails"));
// const TaskDetails = lazy(() => import("./pages/TaskDetails"));
const Login = lazy(() => import("./pages/Login"));
const Unauthorized = lazy(() => import("./pages/Unauthorized"));
const NotFound = lazy(() => import("./pages/NotFound"));
const Organizations = lazy(()=>import("./pages/Organizations"));
const AcceptInvitation = lazy(()=>
    import("./pages/AcceptInvitation")
);

function App() {
    const dispatch = useDispatch();
    useEffect(()=>{
        dispatch(initializeAuth());
    },[dispatch])
    

    return (
        <Suspense
            fallback={
                <div className="min-h-screen flex items-center justify-center">
                    <p className="text-lg font-medium text-blue-600">
                        Loading WorkSphere...
                    </p>
                </div>
            }
        >


<Routes>

    {/* Public Routes */}

    <Route path="/login" element={<Login />} />
    <Route path="/register" element={<Register />} />
    <Route path="/unauthorized" element={<Unauthorized />} />

    {/* Protected Routes */}

    <Route element={<ProtectedRoute />}>
        <Route element={<MainLayout />}>
<Route element={<ProtectedRoute />}>
    <Route
        path="/accept-invitation"
        element={<AcceptInvitation />}
    />
</Route>
            <Route index element={<Dashboard />} />

            <Route path="employees" element={<Employees />} />

            <Route path="projects" element={<Projects />} />

            <Route path="projects/:projectId" element={<ProjectDetails />} />

            <Route path="tasks" element={<Tasks />} />
<Route path="organizations" element={<Organizations />} />

        </Route>
    </Route>

    {/* 404 Route */}

    <Route path="*" element={<NotFound />} />

</Routes>
        </Suspense>
    );
}

export default App;