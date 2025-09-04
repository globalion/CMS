import Blogs from "../Component/Blogs/blogs";
import Home from "../Component/Home/Home";
import ForgotPassword from "../LoginPage/ForgotPassword";
import Login from "../LoginPage/Login";
import AllPages from '../Component/pages/Pages';
import PageEditLayout from '../Component/pages/PageEditLayout';
import Images from '../Component/Images/images';
import Setting from '../Component/Setting/Setting';
import MediaLibrary from '../Component/Images/MediaLibrary';
import Users from '../Component/Users/Users';
import SmartEditor from '../Component/SmartEditor/SmartEditor';
import UsersPermissions from '../Component/pages/UsersPermissions';
import CreatePage from "../Component/pages/CreatePage";
import ConfirmPass from "../LoginPage/ConfirmPassword";


const authRoutes = [
    { id: 101, path: "/login", element: <Login /> },
    { id: 102, path: "/forgot-password", element: <ForgotPassword /> },
    { id: 103, path: "/confirm-password/:token", element: <ConfirmPass /> },
];


const commonRoutes = [
    { id: 1, path: "/", element: <Home />, index: true },
    // { id: 2, path: "/dashboard", element: <Dashboard /> },
    { id: 2, path: "/blogs", element: <Blogs /> },
    { id: 3, path: "/pages", element: <AllPages /> },
    { id: 4, path: "/pages/create", element: <CreatePage /> },
    { id: 5, path: "/pages/edit/:id/:tab", element: <PageEditLayout /> },
    { id: 6, path: "/images", element: <Images /> },
    { id: 7, path: "/settings", element: <Setting /> },
    { id: 8, path: "/media", element: <MediaLibrary /> },
    { id: 9, path: "/users", element: <Users /> },
    { id: 10, path: "/editor", element: <SmartEditor /> },
    { id: 11, path: "/users-permissions", element: <UsersPermissions /> },
    // { id: 12, path: "*", element: <NotFound /> }, 
];

export { authRoutes, commonRoutes };
