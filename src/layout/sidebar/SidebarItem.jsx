import { NavLink } from "react-router"

const SidebarItem = ({ to, children }) => {
    return (
        <li>
            <NavLink
                to={to}
                className={({ isActive }) => `block hover:bg-violet-300 dark:hover:bg-violet-400 p-2 rounded w-full h-full ${isActive ? "bg-violet-200 dark:bg-violet-500/20" : ""
                    }`
                }
            >
                {children}
            </NavLink>
        </li>
    )
}

export default SidebarItem