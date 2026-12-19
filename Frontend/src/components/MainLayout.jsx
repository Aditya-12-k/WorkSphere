import { useState } from "react";
import { Outlet } from "react-router-dom";

import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

function MainLayout() {

    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    const toggleSidebar = () => {
        setIsSidebarOpen(!isSidebarOpen);
    };

    const closeSidebar = () => {
        setIsSidebarOpen(false);
    };

    return (
        <div>

            <Navbar toggleSidebar={toggleSidebar} />

            <div className="flex">

                <Sidebar
                    isOpen={isSidebarOpen}
                    closeSidebar={closeSidebar}
                />

                <main className="flex-1 min-w-0 bg-slate-50 p-4 md:p-6 lg:p-8">

                    <Outlet />

                </main>

            </div>

        </div>
    );
}

export default MainLayout;