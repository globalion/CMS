import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "../Component/sidebar/Sidebar";
import Topbar from "../Component/Topbar/topbar";
import { useState } from "react";

const AdminLayout = () => {
    const location = useLocation();
    
    const routeTitleMap = {
        '/': 'Home',
        '/dashboard': 'Dashboard',
        '/blogs': 'Blogs',
        '/pages': 'Pages',
        '/pages/create': 'Create Page',
        '/images': 'Images',
        '/settings': 'Settings',
        '/media': 'Media Library',
        '/users': 'Users',
        '/editor': 'Smart Editor',
        '/users-permissions': 'Users & Permissions',
    };

    let pageTitle = routeTitleMap[location.pathname];
    if (!pageTitle) {
        if (location.pathname.startsWith('/pages/edit')) {
            pageTitle = 'Edit Page';
        } else {
            pageTitle = '';
        }
    }
    const [sidebarOpen, setSidebarOpen] = useState(false);
    return (
        // <div className="flex h-screen w-full">
        //     <Sidebar />

        //     {/* Main Content*/}
        //     <div className="flex flex-col flex-1 overflow-hidden">
        //         <Topbar title={pageTitle}/>

        //         {/* Page content */}
        //         <div className="flex-1 overflow-auto">
        //             <Outlet />
        //         </div>
        //     </div>
        // </div>
        <div className="flex min-h-screen">
            <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
                 <div className="flex-1 flex flex-col md:ml-64 bg-gray-50 min-h-screen">
                  <div className="p-4">
                <Topbar
                    title={pageTitle}
                    sidebarOpen={sidebarOpen}
                    setSidebarOpen={setSidebarOpen}
                />
                </div>
                <main className="flex-1 p-4 pt-0">
                <Outlet />
                </main>
            </div>
        </div>

    );
};

export default AdminLayout;

