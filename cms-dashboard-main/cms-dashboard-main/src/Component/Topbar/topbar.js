// import React, { useState, useRef, useEffect } from 'react';
// import { FaSyncAlt, FaBell, FaChevronDown, FaUser, FaCog, FaSignOutAlt } from 'react-icons/fa';
// import './topbar.css';

// const Topbar = ({ onLogout, title }) => {
//   const [open, setOpen] = useState(false);
//   const dropdownRef = useRef(null);

//   useEffect(() => {
//     function handleClickOutside(event) {
//       if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
//         setOpen(false);
//       }
//     }
//     document.addEventListener('mousedown', handleClickOutside);
//     return () => document.removeEventListener('mousedown', handleClickOutside);
//   }, []);

//   return (
//     <div className="dashboard-topbar">
//       <div className="topbar-title">{title}</div>
//       <div className="topbar-actions">
//         <FaSyncAlt className="topbar-icon" />
//         <div className="topbar-notification">
//           <FaBell className="topbar-icon" />
//           <span className="notification-dot"></span>
//         </div>
//         <div style={{ position: 'relative' }} ref={dropdownRef}>
//           <div
//             className="topbar-user-trigger"
//             onClick={() => setOpen((v) => !v)}
//             style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}
//           >
//             <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="Admin User" className="topbar-avatar" />
//             <span className="topbar-username">Admin User</span>
//             <FaChevronDown className="topbar-dropdown" />
//           </div>
//           {open && (
//             <div className="topbar-dropdown-menu">
//               <div className="dropdown-title">My Account</div>
//               <div className="dropdown-item"><FaUser className="dropdown-icon" /> Profile</div>
//               <div className="dropdown-item"><FaCog className="dropdown-icon" /> Settings</div>
//               <div className="dropdown-item" onClick={onLogout}><FaSignOutAlt className="dropdown-icon" /> Sign out</div>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Topbar;

// src/components/Topbar/Topbar.jsx
import React, { useState, useRef, useEffect } from 'react';
import {
  FaBars,
  FaTimes,
  FaSyncAlt,
  FaBell,
  FaChevronDown,
  FaUser,
  FaCog,
  FaSignOutAlt,
} from 'react-icons/fa';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { useDispatch } from "react-redux"
import { logout } from '../../Store/auth/authSlice';

const Topbar = ({ title, sidebarOpen, setSidebarOpen }) => {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);
  const dispatch = useDispatch();
  const { getLogout } = useAuth();
  const navigate = useNavigate();

  /*────────── click outside dropdown ──────────*/
  useEffect(() => {
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  /*────────── logout ──────────*/
  const handleLogout = async () => {
    try {
      const res = await getLogout();
      if (res.status === 200) {
        toast.success(res.message);
        dispatch(logout());
        navigate('/login');
      } else {
        console.error('Logout failed');
      }
    } catch (err) {
      console.error('Logout error:', err);
    }
  };

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center justify-between bg-white px-4 sm:px-6 shadow-sm ring-1 ring-gray-100 rounded-xl">
      {/* Mobile menu button */}
      <button
        className="mr-2 rounded-md p-2 hover:bg-gray-100 md:hidden"
        onClick={() => setSidebarOpen(!sidebarOpen)}
      >
        {sidebarOpen ? <FaTimes className="h-5 w-5" /> : <FaBars className="h-5 w-5" />}
      </button>

      {/* Title */}
      <h1 className="truncate text-lg font-semibold text-red-600">{title}</h1>

      {/* Right‑side actions */}
      <div className="flex items-center gap-5">
        <FaSyncAlt className="h-5 w-5 cursor-pointer text-gray-700 hover:text-blue-600" />

        {/* Notifications */}
        <div className="relative">
          <FaBell className="h-5 w-5 cursor-pointer text-gray-700 hover:text-blue-600" />
          <span className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full border-2 border-white bg-red-600" />
        </div>

        {/* User dropdown */}
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setOpen((v) => !v)}
            className="flex items-center gap-2 text-gray-800 focus:outline-none"
          >
            <img
              src="https://randomuser.me/api/portraits/men/32.jpg"
              alt="Admin"
              className="h-8 w-8 rounded-full border object-cover"
            />
            <span className="hidden text-sm font-medium sm:inline">Admin</span>
            <FaChevronDown
              className={`transition-transform ${open ? 'rotate-180' : ''}`}
            />
          </button>

          {/* Dropdown menu */}
          {open && (
            <div className="absolute right-0 mt-2 w-44 rounded-lg border border-gray-100 bg-white py-1 shadow-lg">
              <p className="px-4 py-2 text-sm font-semibold text-gray-800">
                My Account
              </p>
              {[
                { icon: FaUser, label: 'Profile' },
                { icon: FaCog, label: 'Settings' },
              ].map(({ icon: Icon, label }) => (
                <button
                  key={label}
                  className="flex w-full items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                >
                  <Icon className="h-4 w-4 text-gray-500" />
                  {label}
                </button>
              ))}
              <button
                onClick={handleLogout}
                className="flex w-full items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
              >
                <FaSignOutAlt className="h-4 w-4 text-gray-500" />
                Sign out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Topbar;
