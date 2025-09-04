import React from 'react';

const recentUpdates = [
  {
    user: 'Admin User',
    avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
    action: 'updated Homepage',
    time: '2 hours ago',
  },
  {
    user: 'Admin User',
    avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
    action: 'updated About Us',
    time: '3 hours ago',
  },
  {
    user: 'Editor User',
    avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
    action: 'updated Services',
    time: '6 hours ago',
  },
];

const RecentUpdates = () => (
  <div className="home-updates">
    <h2 className="home-updates-title">Recent Updates</h2>
    {recentUpdates.map((u, idx) => (
      <div className="home-update" key={idx}>
        <img src={u.avatar} alt={u.user} className="home-update-avatar" />
        <div>
          <span className="home-update-user">{u.user}</span> <span className="home-update-action">{u.action}</span>
          <div className="home-update-time">{u.time}</div>
        </div>
      </div>
    ))}
    <div className="home-view-all">View all activity</div>
  </div>
);

export default RecentUpdates; 