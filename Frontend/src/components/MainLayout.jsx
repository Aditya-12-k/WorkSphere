import { useState, useEffect } from "react";
import { Outlet } from "react-router-dom";
import { useDispatch } from "react-redux";

import api from "../services/api";

import {
    setOrganizations,
    setCurrentOrganization
} from "../redux/slices/organizationSlice";

import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

function MainLayout() {

    const dispatch = useDispatch();

const [isOrganizationLoading, setIsOrganizationLoading] = useState(true);

useEffect(() => {

    const initializeOrganization = async () => {

        try {

            const response = await api.get("/organizations");

            const organizations = response.data.organizations || [];

            // Store all organizations in Redux
            dispatch(setOrganizations(organizations));

            // Get previously selected organization
            const savedOrganizationId = localStorage.getItem(
                "currentOrganizationId"
            );

            // Find previously selected organization
            let selectedOrganization = organizations.find(
                (organization) => organization.id === savedOrganizationId
            );

            // If no saved organization, select first organization
            if (!selectedOrganization && organizations.length > 0) {

                selectedOrganization = organizations[0];

                localStorage.setItem(
                    "currentOrganizationId",
                    selectedOrganization.id
                );

            }

            // Store selected organization in Redux
            if (selectedOrganization) {

                dispatch(setCurrentOrganization(selectedOrganization));

            } else {

                localStorage.removeItem("currentOrganizationId");

            }

        } catch (error) {

            console.error(
                "Organization initialization failed:",
                error.response?.data?.message || error.message
            );

            dispatch(setCurrentOrganization(null));

        } finally {

            setIsOrganizationLoading(false);

        }

    };

    initializeOrganization();

}, [dispatch]);
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    const toggleSidebar = () => {
        setIsSidebarOpen(!isSidebarOpen);
    };

    const closeSidebar = () => {
        setIsSidebarOpen(false);
    };

    if (isOrganizationLoading) {
    return (
        <div className="min-h-screen flex items-center justify-center">
            <p className="text-lg font-medium text-blue-600">
                Loading organization...
            </p>
        </div>
    );
}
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