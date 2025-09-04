// import React, { useState } from 'react';
// import './dashboard.css';
// import Topbar from '../Topbar/topbar';
// import { FaFileAlt, FaUsers, FaRegFileImage, FaSyncAlt, FaBell, FaChevronDown } from 'react-icons/fa';

// const stats = [
//   {
//     icon: <FaFileAlt />,
//     label: 'Total Pages',
//     value: 7,
//     sub: <span className="stat-up">↑ 12% from last month</span>,
//     color: 'stat-primary',
//   },
//   {
//     icon: <FaFileAlt />,
//     label: 'Draft Pages',
//     value: 3,
//     sub: <span className="stat-neutral">— Same as last week</span>,
//     color: 'stat-warning',
//   },
//   {
//     icon: <FaUsers />,
//     label: 'Team Members',
//     value: 2,
//     sub: <span className="stat-up">↑ 2 new this month</span>,
//     color: 'stat-success',
//   },
//   {
//     icon: <FaRegFileImage />,
//     label: 'Media Files',
//     value: 5,
//     sub: <span className="stat-up">↑ 34 new uploads</span>,
//     color: 'stat-danger',
//   },
// ];

// const updates = [
//   {
//     user: 'Admin User',
//     avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
//     action: 'updated Homepage',
//     time: '29 minutes ago',
//   },
//   {
//     user: 'Admin User',
//     avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
//     action: 'updated About Us',
//     time: '1 hour ago',
//   },
//   {
//     user: 'Editor User',
//     avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
//     action: 'updated Services',
//     time: '4 hours ago',
//   },
// ];

// const Dashboard = () => {
//   const [draft, setDraft] = useState({ title: '', content: '' });

//   return (
//     <>
//       <Topbar />
//       <div className="dashboard-main">
//         <h1 className="dashboard-title">Dashboard</h1>
//         <div className="dashboard-stats">
//           {stats.map((stat, idx) => (
//             <div className={`dashboard-card ${stat.color}`} key={idx}>
//               <div className="dashboard-card-icon">{stat.icon}</div>
//               <div className="dashboard-card-label">{stat.label}</div>
//               <div className="dashboard-card-value">{stat.value}</div>
//               <div className="dashboard-card-sub">{stat.sub}</div>
//             </div>
//           ))}
//         </div>
//         <div className="dashboard-content">
//           <div className="dashboard-updates">
//             <h2>Recent Updates</h2>
//             {updates.map((u, idx) => (
//               <div className="dashboard-update" key={idx}>
//                 <img src={u.avatar} alt={u.user} className="dashboard-update-avatar" />
//                 <span className="dashboard-update-user">{u.user}</span> <span className="dashboard-update-action">{u.action}</span>
//                 <span className="dashboard-update-time">{u.time}</span>
//               </div>
//             ))}
//             <div className="dashboard-view-all">View all activity</div>
//           </div>
//           <div className="dashboard-draft">
//             <h2>Quick Draft</h2>
//             <form className="dashboard-draft-form">
//               <input
//                 type="text"
//                 placeholder="Enter title"
//                 value={draft.title}
//                 onChange={e => setDraft({ ...draft, title: e.target.value })}
//               />
//               <textarea
//                 placeholder="Enter content"
//                 value={draft.content}
//                 onChange={e => setDraft({ ...draft, content: e.target.value })}
//               />
//               <button type="button">Save Draft</button>
//             </form>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// export default Dashboard; 
