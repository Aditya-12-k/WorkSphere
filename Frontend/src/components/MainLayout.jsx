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
        <div className="min-h-screen flex flex-col overflow-x-hidden bg-slate-50">

            <Navbar toggleSidebar={toggleSidebar} />

            <div className="relative flex flex-1 min-w-0">

                {isSidebarOpen && (
                    <div
                        className="fixed inset-0 top-16 z-30 bg-black/40 lg:hidden"
                        onClick={closeSidebar}
                        aria-hidden="true"
                    />
                )}

                <Sidebar
                    isOpen={isSidebarOpen}
                    closeSidebar={closeSidebar}
                />

                <main className="flex-1 min-w-0 w-full bg-slate-50 p-4 sm:p-6 lg:p-8">

                    <Outlet />

                </main>

            </div>

        </div>
    );
}

export default MainLayout;