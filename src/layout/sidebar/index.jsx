import Darkmode from "../../components/Darkmode";
import SidebarItem from "./SidebarItem";

export default function Sidebar() {
    return (
        <div className="fixed right-0 h-screen w-26 md:w-64 shadow-lg flex flex-col justify-between">
            {/* top content */}
            <div className="flex items-center justify-between h-16 p-2 shadow-md bg-white dark:bg-[#211D35]">
                <div>
                    <h1 className="text-sm md:text-lg">پنل مدیریت</h1>
                </div>
                <div>
                    <Darkmode />
                </div>
            </div>
            {/* bottom content */}
            <div className="flex flex-col gap-4 flex-1 p-2 md:p-4 bg-violet-100 dark:bg-[#211D35] rounded-b-lg text-sm md:text-lg">
                <ul>
                    <SidebarItem to="/users">کاربران</SidebarItem>
                    <SidebarItem to="/posts">پست ها</SidebarItem>
                    <SidebarItem to="/comments">کامنت ها</SidebarItem>
                    <SidebarItem to="/tasks">تسک ها</SidebarItem>
                </ul>
            </div>
        </div>
    )
}

