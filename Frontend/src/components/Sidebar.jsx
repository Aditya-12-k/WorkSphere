import { NavLink } from "react-router-dom";

function Sidebar({ isOpen, closeSidebar }) {

    const navigationLinks = [
        {
            name: "Dashboard",
            path: "/"
        },
        {
            name: "Employees",
            path: "/employees"
        },
        {
            name: "Projects",
            path: "/projects"
        },
        {
            name:"organizations",
            path:"/organizations"
        },
        {
            name: "Tasks",
            path: "/tasks"
        }
    ];

    return (
        <aside
            className={`
                ${isOpen ? "block" : "hidden"}
                md:block
                w-64
                min-h-screen
                bg-white
                border-r
                border-slate-200
                p-4
            `}
        >

            <h2 className="text-xl font-bold mb-6">
                WorkSphere
            </h2>

            <nav className="space-y-2">

                {navigationLinks.map((link) => (

                    <NavLink
                        key={link.path}
                        to={link.path}
                        onClick={closeSidebar}
                        end={link.path === "/"}
                        className={({ isActive }) => `
                            block
                            px-4
                            py-3
                            rounded-lg
                            font-medium
                            transition-colors
                            ${
                                isActive
                                    ? "bg-blue-600 text-white"
                                    : "text-slate-600 hover:bg-slate-100"
                            }
                        `}
                    >
                        {link.name}

                    </NavLink>

                ))}

            </nav>

        </aside>
    );
}

export default Sidebar;