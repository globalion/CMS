import React from 'react';
import '../Setting/setting.css';

const users = [
  {
    id: 1,
    name: 'Admin User',
    email: 'admin@example.com',
    role: 'Admin',
    lastLogin: 'Just now',
    avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
  },
  {
    id: 2,
    name: 'Editor User',
    email: 'editor@example.com',
    role: 'Editor',
    lastLogin: '2 hours ago',
    avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
  },
];

const roles = ['Admin', 'Editor', 'Viewer'];
const permissions = [
  { label: 'Create Pages', admin: true, editor: true, viewer: false },
  { label: 'Publish Pages', admin: true, editor: true, viewer: false },
  { label: 'Manage Media', admin: true, editor: true, viewer: false },
  { label: 'Manage Users', admin: true, editor: false, viewer: false },
  { label: 'Manage Settings', admin: true, editor: false, viewer: false },
];

const UsersPermissions = () => {
  return (
    <div className="settings-content">
      <div className="settings-section">
        <div className="settings-section-title" style={{marginBottom: 18}}>User Management</div>
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 10 }}>
          <button className="settings-save-btn" type="button">
            <span role="img" aria-label="add">👤+</span> Add New User
          </button>
        </div>
        <div className="users-table-card">
          <table className="users-table">
            <thead>
              <tr>
                <th>USER</th>
                <th>ROLE</th>
                <th>LAST LOGIN</th>
                <th>ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {users.map(user => (
                <tr key={user.id}>
                  <td style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <img src={user.avatar} alt={user.name} style={{ width: 36, height: 36, borderRadius: '50%', marginRight: 10 }} />
                    <div>
                      <div style={{ fontWeight: 500 }}>{user.name}</div>
                      <div style={{ fontSize: 13, color: '#888' }}>{user.email}</div>
                    </div>
                  </td>
                  <td>
                    <span className={
                      user.role === 'Admin' ? 'role-badge-admin' :
                      user.role === 'Editor' ? 'role-badge-editor' :
                      'role-badge-viewer'
                    }>{user.role}</span>
                  </td>
                  <td style={{ color: '#888', fontSize: 13 }}>{user.lastLogin}</td>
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
      <div className="settings-section">
        <div className="settings-section-title" style={{marginBottom: 12}}>Role Permissions</div>
        <div className="users-table-card">
          <table className="users-table">
            <thead>
              <tr>
                <th>Permission</th>
                {roles.map(role => (
                  <th key={role}>{role}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {permissions.map((perm, idx) => (
                <tr key={idx}>
                  <td>{perm.label}</td>
                  <td>{perm.admin ? <span className="perm-dot perm-dot-yes" /> : <span className="perm-dot perm-dot-no" />}</td>
                  <td>{perm.editor ? <span className="perm-dot perm-dot-yes" /> : <span className="perm-dot perm-dot-no" />}</td>
                  <td>{perm.viewer ? <span className="perm-dot perm-dot-yes" /> : <span className="perm-dot perm-dot-no" />}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default UsersPermissions; 