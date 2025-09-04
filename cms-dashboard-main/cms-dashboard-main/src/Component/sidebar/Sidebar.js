// import React, { useState } from 'react';
// import { FaHome, FaFileAlt, FaImages, FaUser, FaCog, FaChevronDown, FaChevronRight, FaUserCircle, FaSignOutAlt, FaMagic, FaBars } from 'react-icons/fa';
// import './sidebar.css';
// import { NavLink, useNavigate } from 'react-router-dom';
// import { useAuth } from '../../hooks/useAuth';
// import { toast } from 'react-toastify';

// const Sidebar = () => {
//     const { getLogout } = useAuth();
//     const [openDropdown, setOpenDropdown] = useState(null);
//     const [sidebarOpen, setSidebarOpen] = useState(false);

//     const navigate = useNavigate();

//     const handleLogout = async () => {
//         try {
//             const response = await getLogout();
//             if (response.status === 200) {
//                 toast.success(response.message);
//                 navigate('/login');
//             } else {
//                 console.error('Logout failed');
//             }
//         } catch (err) {
//             console.error('Logout error:', err);
//         }
//     };

//     return (
//         <>

//             <button className="sidebar-hamburger" onClick={() => setSidebarOpen(true)}>
//                 <FaBars />
//             </button>
//             {sidebarOpen && <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)}></div>}
//             <aside className={`sidebar${sidebarOpen ? ' open' : ''}`}>
//                 <div className="sidebar-logo">
//                     <span className="logo-bold">REACT</span><span className="logo-light">CMS</span>
//                 </div>
//                 <nav className='sidebar-nav'>
//                     <ul>
//                         <li>
//                             <NavLink to="/" className={({ isActive }) => isActive ? 'sidebar-link active' : 'sidebar-link'} onClick={() => setSidebarOpen(false)}>
//                                 <FaHome className="sidebar-icon" /> Dashboard
//                             </NavLink>
//                         </li>
//                         <li className="sidebar-dropdown">
//                             <div
//                                 className="sidebar-link sidebar-dropdown-toggle"
//                                 onClick={() => setOpenDropdown(openDropdown === 'pages' ? null : 'pages')}
//                             >
//                                 <FaFileAlt className="sidebar-icon" /> Pages
//                                 <FaChevronDown className={openDropdown === 'pages' ? 'dropdown-arrow open' : 'dropdown-arrow'} />
//                             </div>
//                             {openDropdown === 'pages' && (
//                                 <ul className="sidebar-dropdown-menu">
//                                     <li>
//                                         <NavLink to="/pages" className={({ isActive }) => isActive ? 'sidebar-link active' : 'sidebar-link'} onClick={() => setSidebarOpen(false)}>
//                                             All Pages
//                                         </NavLink>
//                                     </li>
//                                     <li>
//                                         <NavLink to="/pages/create" className={({ isActive }) => isActive ? 'sidebar-link active' : 'sidebar-link'} onClick={() => setSidebarOpen(false)}>
//                                             Create Page
//                                         </NavLink>
//                                     </li>
//                                 </ul>
//                             )}
//                         </li>
//                         <li>
//                             <NavLink to="/media" className={({ isActive }) => isActive ? 'sidebar-link active' : 'sidebar-link'} onClick={() => setSidebarOpen(false)}>
//                                 <FaImages className="sidebar-icon" /> Media
//                             </NavLink>
//                         </li>
//                         <li>
//                             <NavLink to="/users" className={({ isActive }) => isActive ? 'sidebar-link active' : 'sidebar-link'} onClick={() => setSidebarOpen(false)}>
//                                 <FaUser className="sidebar-icon" /> Users
//                             </NavLink>
//                         </li>
//                         <li>
//                             <NavLink to="/editor" className={({ isActive }) => isActive ? 'sidebar-link active' : 'sidebar-link'} onClick={() => setSidebarOpen(false)}>
//                                 <FaMagic className="sidebar-icon" /> Smart Editor
//                             </NavLink>
//                         </li>
//                         <li>
//                             <NavLink to="/settings" className={({ isActive }) => isActive ? 'sidebar-link active' : 'sidebar-link'} onClick={() => setSidebarOpen(false)}>
//                                 <FaCog className="sidebar-icon" /> Settings
//                             </NavLink>
//                         </li>
//                     </ul>
//                 </nav>
//                 <div className="sidebar-profile">
//                     <img className="profile-avatar-img" src="https://randomuser.me/api/portraits/men/32.jpg" alt="Admin Avatar" />
//                     <div className="profile-info">
//                         <div className="profile-name">Admin User</div>
//                         <div className="profile-role">Admin</div>
//                     </div>
//                     <FaSignOutAlt className="profile-logout" onClick={handleLogout} style={{ cursor: 'pointer' }} />
//                 </div>
//             </aside>
//         </>
//     );
// };

// export default Sidebar;



import React, { useState } from 'react';
import {
  FaHome,
  FaFileAlt,
  FaImages,
  FaUser,
  FaCog,
  FaChevronDown,
  FaSignOutAlt,
  FaMagic,
  FaTimes,
} from 'react-icons/fa';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { toast } from 'react-toastify';

const Sidebar = ({ sidebarOpen, setSidebarOpen }) => {
  const { getLogout } = useAuth();
  const [openDropdown, setOpenDropdown] = useState(null);
  const navigate = useNavigate();

  /*────────── Logout ──────────*/
  const handleLogout = async () => {
    try {
      const res = await getLogout();
      if (res.status === 200) {
        toast.success(res.message);
        navigate('/login');
      } else {
        console.error('Logout failed');
      }
    } catch (err) {
      console.error('Logout error:', err);
    }
  };

  /*────────── JSX ──────────*/
  return (
    <>
      {/* Dark overlay (tap to close) */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/20 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar panel */}
      <aside
  className={`fixed top-0 left-0 z-40 h-full w-64 bg-white shadow-md
    transform transition-transform duration-300
    ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
    md:translate-x-0 flex flex-col`}
>
     <div className="flex justify-end p-4 md:hidden">
  <button
    onClick={() => setSidebarOpen(false)}
    className="text-gray-600 hover:text-red-500 md:hidden"
  >
    <FaTimes className="w-6 h-6" />
  </button>
</div>



        {/* Logo */}
        <div className="flex items-center justify-center py-3 text-lg font-semibold">
          <span className="text-cyan-400">REACT</span>
          <span className="ml-1 text-blue-600">CMS</span>
        </div>

        {/* Navigation */}
        <nav className="px-4">
          <ul className="space-y-2">
            {/* Dashboard */}
            <li>
              <NavLink
                to="/"
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `flex items-center px-4 py-2 rounded hover:bg-blue-100 ${
                    isActive
                      ? 'bg-blue-50 font-medium text-blue-600'
                      : 'text-gray-700'
                  }`
                }
              >
                <FaHome className="mr-2" /> Dashboard
              </NavLink>
            </li>



            {/* Pages dropdown */}
            <li>
              <button
                className="flex w-full items-center justify-between px-4 py-2 rounded text-gray-700 hover:bg-blue-100"
                onClick={() =>
                  setOpenDropdown(openDropdown === 'pages' ? null : 'pages')
                }
              >
                <span className="flex items-center">
                  <FaFileAlt className="mr-2" /> Pages
                </span>
                <FaChevronDown
                  className={`transition-transform ${
                    openDropdown === 'pages' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openDropdown === 'pages' && (
                <ul className="ml-6 mt-1 space-y-1">
                  <li>
                    <NavLink
                     to="/pages"
                      end  // ← add this to match ONLY "/pages"
                      onClick={() => setSidebarOpen(false)}
                      className={({ isActive }) =>
                      `block rounded px-3 py-1 hover:bg-blue-50 ${
                       isActive ? 'font-medium text-blue-600' : 'text-gray-700'
                            }`
                           }
                    >
                         All Pages
                        </NavLink>

                  </li>
                  <li>
                    <NavLink
                      to="/pages/create"
                      onClick={() => setSidebarOpen(false)}
                      className={({ isActive }) =>
                        `block rounded px-3 py-1 hover:bg-blue-50 ${
                          isActive
                            ? 'font-medium text-blue-600'
                            : 'text-gray-700'
                        }`
                      }
                    >
                      Create Page
                    </NavLink>
                  </li>
                </ul>
              )}
            </li>

            {/* Single‑level items */}
            {[
              { to: '/media', icon: FaImages, label: 'Media' },
              { to: '/users', icon: FaUser, label: 'Users' },
              { to: '/editor', icon: FaMagic, label: 'Smart Editor' },
              { to: '/settings', icon: FaCog, label: 'Settings' },
            ].map(({ to, icon: Icon, label }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  onClick={() => setSidebarOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center px-4 py-2 rounded hover:bg-blue-100 ${
                      isActive
                        ? 'bg-blue-50 font-medium text-blue-600'
                        : 'text-gray-700'
                    }`
                  }
                >
                  <Icon className="mr-2" /> {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* Profile footer */}
        <div className="mt-auto flex items-center justify-between border-t border-gray-200 px-4 py-3">
          <div className="flex items-center gap-2">
            <img
              src="https://randomuser.me/api/portraits/men/32.jpg"
              alt="Admin"
              className="h-9 w-9 rounded-full border object-cover"
            />
            <div>
              <p className="text-sm font-medium text-gray-800">Admin User</p>
              <p className="text-xs text-gray-500">Admin</p>
            </div>
          </div>
          <FaSignOutAlt
            className="cursor-pointer text-lg text-gray-500 hover:text-red-500"
            onClick={handleLogout}
          />
        </div>
      </aside>
    </>
  );
};

export default Sidebar;