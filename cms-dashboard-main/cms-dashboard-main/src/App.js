// import './App.css';
// import { Routes, Route, useLocation, BrowserRouter as Router } from 'react-router-dom';
// import Images from './Component/Images/images.js';
// import Setting from './Component/Setting/Setting.js';
// import Sidebar from '../src/Component/sidebar/Sidebar.js';
// import Blogs from './Component/Blogs/blogs.js';
// import AllPages from './Component/pages/Pages.js';
// import Home from './Component/Home/Home.js';
// import Dashboard from './Component/Dashboard/Dashboard.js';
// import Topbar from './Component/Topbar/topbar.js';
// import CreatePage from './Component/pages/CreatePage';
// import PageEditLayout from './Component/pages/PageEditLayout';
// import MediaLibrary from './Component/Images/MediaLibrary';
// import Users from './Component/Users/Users.js';
// import SmartEditor from './Component/SmartEditor/SmartEditor.js';
// import UsersPermissions from './Component/pages/UsersPermissions';
// import Login from './LoginPage/Login';
// import ForgotPassword from './LoginPage/ForgotPassword';
// import React, { useState } from 'react';
// import { ToastContainer } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';

// function App() {

//   const location = useLocation();
//   const [sidebarOpen, setSidebarOpen] = useState(false);

//   const routeTitleMap = {
//     '/': 'Home',
//     '/dashboard': 'Dashboard',
//     '/blogs': 'Blogs',
//     '/pages': 'Pages',
//     '/pages/create': 'Create Page',
//     '/images': 'Images',
//     '/settings': 'Settings',
//     '/media': 'Media Library',
//     '/users': 'Users',
//     '/editor': 'Smart Editor',
//     '/users-permissions': 'Users & Permissions',
//   };


//   let pageTitle = routeTitleMap[location.pathname];
//   if (!pageTitle) {
//     if (location.pathname.startsWith('/pages/edit')) {
//       pageTitle = 'Edit Page';
//     } else {
//       pageTitle = '';
//     }
//   }


//   return (
//   <div className="flex min-h-screen">
//       <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
//     <div className="flex flex-col flex-1 md:ml-64">
//         <div className="px-4 pt-2">
//            <Topbar
//             title={pageTitle}
//             sidebarOpen={sidebarOpen}
//             setSidebarOpen={setSidebarOpen}
//           />   
//            </div>
//           <main className="p-4">
//         <Routes>
//           <Route path="/forgot-password" element={<ForgotPassword />} />
//           <Route path="*" element={<Login />} />
//           <Route path="/" element={<Home />} />
//           <Route path="/dashboard" element={<Dashboard />} />
//           <Route path="/blogs" element={<Blogs />} />
//           <Route path="/pages" element={<AllPages />} />
//           <Route path="/pages/create" element={<CreatePage />} />
//           <Route path="/pages/edit/:id/:tab" element={<PageEditLayout />} />
//           <Route path="/images" element={<Images />} />
//           <Route path="/settings" element={<Setting />} />
//           <Route path="/media" element={<MediaLibrary />} />
//           <Route path="/users" element={<Users />} />
//           <Route path="/editor" element={<SmartEditor />} />
//           <Route path="/users-permissions" element={<UsersPermissions />} />
//         </Routes>
//          </main>
//       </div>
//       <ToastContainer />
//     </div>

//   );
// }

// function AppWithLocation() {
//   return (
//     <Router>
//       <App />
//     </Router>
//   );
// }

// export default AppWithLocation;
import { Routes, Route } from "react-router-dom";
import AdminLayout from "./Layouts/adminLayout";
import ProtectedRoute from "./Routes/protectedRoutes";
import { authRoutes, commonRoutes } from "./Routes/allRoutes";
import NotFound from "./Component/ExtraPages/NotFound";
import { ToastContainer } from "react-toastify";

function App() {

  return (
    <>
      <ToastContainer position="top-right" autoClose={3000} />
      <Routes>
        {/*Auth Routes */}
        {authRoutes.map(({ id, path, element }) => (
          <Route key={id} path={path} element={element} />
        ))}

        {/* Protected Routes with Layout */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          {commonRoutes.map(({ id, path, element, index }) => (
            <Route key={id} path={path} element={element} index={index || undefined} />
          ))}
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;