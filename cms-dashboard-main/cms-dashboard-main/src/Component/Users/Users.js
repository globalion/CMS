import React, { useState } from 'react';
import './users.css';

const usersData = [
  {
    id: 1,
    name: 'Admin User',
    email: 'admin@example.com',
    role: 'Admin',
    lastActive: '48 minutes ago',
    avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
  },
  {
    id: 2,
    name: 'Editor User',
    email: 'editor@example.com',
    role: 'Editor',
    lastActive: '48 minutes ago',
    avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
  },
];

const roleOptions = ['All roles', 'Admin', 'Editor', 'Author', 'Viewer'];
const sortOptions = ['Name A-Z', 'Name Z-A', 'Last Active'];

const Users = () => {
  const [search, setSearch] = useState('');
  const [role, setRole] = useState('All roles');
  const [sort, setSort] = useState('Name A-Z');

  // Filter and sort logic (simple for now)
  let filtered = usersData.filter(u =>
    (role === 'All roles' || u.role === role) &&
    (u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase()))
  );
  if (sort === 'Name A-Z') filtered = filtered.sort((a, b) => a.name.localeCompare(b.name));
  if (sort === 'Name Z-A') filtered = filtered.sort((a, b) => b.name.localeCompare(a.name));

  return (
    <div className="users-page">
      <h2 className="users-title">Users</h2>
      <div className="users-card">
        <div className="users-toolbar">
          <input
            className="users-search"
            type="text"
            placeholder="Search users..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <select className="users-role-filter" value={role} onChange={e => setRole(e.target.value)}>
            {roleOptions.map(opt => <option key={opt}>{opt}</option>)}
          </select>
          <select className="users-sort" value={sort} onChange={e => setSort(e.target.value)}>
            {sortOptions.map(opt => <option key={opt}>Sort by: {opt}</option>)}
          </select>
          <button className="users-add-btn">
            <span role="img" aria-label="add">👤+</span> Add New User
          </button>
        </div>
        <table className="users-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Last Active</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(user => (
              <tr key={user.id}>
                <td className="users-name-cell">
                  <img src={user.avatar} alt={user.name} className="users-avatar" />
                  <div>
                    <div className="users-name">{user.name}</div>
                  </div>
                </td>
                <td>{user.email}</td>
                <td><span className="users-role-label">{user.role}</span></td>
                <td>{user.lastActive}</td>
                <td>
                  <button className="users-edit-btn">Edit</button>
                  <button className="users-delete-btn">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Users; 