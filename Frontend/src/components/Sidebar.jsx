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
        fixed
        top-16
        bottom-0
        left-0
        z-40
        w-64
        max-w-[80vw]
        bg-white
        border-r
        border-slate-200
        p-4
        overflow-y-auto
        transition-transform
        duration-300
        ease-in-out

        ${isOpen ? "translate-x-0" : "-translate-x-full"}

        lg:sticky
        lg:top-16
        lg:h-[calc(100vh-4rem)]
        lg:max-w-none
        lg:translate-x-0
        lg:shrink-0
    `}
>

            <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold">
                    WorkSphere
                </h2>

                <button
                    type="button"
                    onClick={closeSidebar}
                    aria-label="Close menu"
                    className="lg:hidden p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-800 text-lg leading-none"
                >
                    ✕
                </button>
            </div>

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
                            capitalize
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