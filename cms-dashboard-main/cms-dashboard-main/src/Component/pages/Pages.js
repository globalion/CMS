import React, { useState, useRef } from 'react';
import './pages.css';
import CreatePage from './CreatePage';

const initialPages = [
  {
    id: 1,
    title: 'Homepage',
    url: '/home',
    status: 'Published',
    updated: new Date(Date.now() - 17000), // 17 seconds ago
    author: {
      name: 'Admin User',
      avatar: 'https://randomuser.me/api/portraits/men/1.jpg',
    },
  },
  {
    id: 2,
    title: 'About Us',
    url: '/about',
    status: 'Published',
    updated: new Date(Date.now() - 17000), // 17 seconds ago
    author: {
      name: 'Admin User',
      avatar: 'https://randomuser.me/api/portraits/men/1.jpg',
    },
  },
];

function timeAgo(date) {
  const seconds = Math.floor((Date.now() - date.getTime()) / 1000);
  if (seconds < 60) return `${seconds} seconds ago`;
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes} minutes ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} hours ago`;
  const days = Math.floor(hours / 24);
  return `${days} days ago`;
}

const websiteOptions = [
  { label: 'Main Website', value: 'main', color: '#2196f3' },
  { label: 'Blog', value: 'blog', color: '#ff9800' },
  { label: 'Documentation', value: 'docs', color: '#23272f' },
];

const pageStatusOptions = [
  { label: 'All pages', value: 'all' },
  { label: 'Published', value: 'Published' },
  { label: 'Draft', value: 'Draft' },
  { label: 'Scheduled', value: 'Scheduled' },
];

const sortOptions = [
  { label: 'Sort by: Newest', value: 'newest' },
  { label: 'Sort by: Oldest', value: 'oldest' },
  { label: 'Sort by: Title A-Z', value: 'az' },
  { label: 'Sort by: Title Z-A', value: 'za' },
];

const Pages = () => {
  const [pages, setPages] = useState(initialPages);
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: '', url: '', status: 'Published' });
  const [selectedWebsite, setSelectedWebsite] = useState(websiteOptions[0]);
  const [websiteDropdownOpen, setWebsiteDropdownOpen] = useState(false);
  const [websiteSearch, setWebsiteSearch] = useState('');
  const websiteDropdownRef = useRef(null);
  const [selectedStatus, setSelectedStatus] = useState(pageStatusOptions[0]);
  const [statusDropdownOpen, setStatusDropdownOpen] = useState(false);
  const [selectedSort, setSelectedSort] = useState(sortOptions[0]);
  const [sortDropdownOpen, setSortDropdownOpen] = useState(false);
  const [showCreatePage, setShowCreatePage] = useState(false);

  // Filter and sort pages
  let filteredPages = pages.filter(page => {
    const matchesSearch =
      page.title.toLowerCase().includes(search.toLowerCase()) ||
      page.url.toLowerCase().includes(search.toLowerCase());
    const matchesStatus =
      selectedStatus.value === 'all' || page.status === selectedStatus.value;
    return matchesSearch && matchesStatus;
  });

  // Sort logic
  if (selectedSort.value === 'newest') {
    filteredPages = filteredPages.sort((a, b) => b.updated - a.updated);
  } else if (selectedSort.value === 'oldest') {
    filteredPages = filteredPages.sort((a, b) => a.updated - b.updated);
  } else if (selectedSort.value === 'az') {
    filteredPages = filteredPages.sort((a, b) => a.title.localeCompare(b.title));
  } else if (selectedSort.value === 'za') {
    filteredPages = filteredPages.sort((a, b) => b.title.localeCompare(a.title));
  }

  // Filter website options by search
  const filteredWebsites = websiteOptions.filter(opt =>
    opt.label.toLowerCase().includes(websiteSearch.toLowerCase())
  );

  // Close dropdown on outside click
  React.useEffect(() => {
    function handleClickOutside(event) {
      if (websiteDropdownRef.current && !websiteDropdownRef.current.contains(event.target)) {
        setWebsiteDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleAddPage = (e) => {
    e.preventDefault();
    if (!form.title || !form.url) return;
    const newPage = {
      id: pages.length + 1,
      title: form.title,
      url: form.url,
      status: form.status,
      updated: new Date(),
      author: {
        name: 'Admin User',
        avatar: 'https://randomuser.me/api/portraits/men/1.jpg',
      },
    };
    setPages([newPage, ...pages]);
    setForm({ title: '', url: '', status: 'Published' });
    setShowForm(false);
  };

  if (showCreatePage) {
    return <CreatePage onBack={() => setShowCreatePage(false)} />;
  }

  return (
    <div className="pages-main-container">
      <div className="pages-content-wrapper">
        <div className="pages-header-row">
          <h1 className="pages-title">Pages</h1>
          <button className="create-page-btn" onClick={() => setShowCreatePage(true)}>+ Create Page</button>
        </div>
        <div className="pages-filter-bar">
          <input
            className="pages-search-input"
            type="text"
            placeholder="Search pages..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <div className="website-dropdown-wrapper" ref={websiteDropdownRef}>
            <div
              className="website-dropdown-selected"
              onClick={() => setWebsiteDropdownOpen(v => !v)}
              tabIndex={0}
            >
              <span className="website-dot" style={{ background: selectedWebsite.color }} />
              {selectedWebsite.label}
              <span className="website-dropdown-arrow">▼</span>
            </div>
            {websiteDropdownOpen && (
              <div className="website-dropdown-menu">
                <input
                  className="website-dropdown-search"
                  type="text"
                  placeholder="Search websites..."
                  value={websiteSearch}
                  onChange={e => setWebsiteSearch(e.target.value)}
                  autoFocus
                />
                {filteredWebsites.map(opt => (
                  <div
                    key={opt.value}
                    className={`website-dropdown-option${selectedWebsite.value === opt.value ? ' selected' : ''}`}
                    onClick={() => {
                      setSelectedWebsite(opt);
                      setWebsiteDropdownOpen(false);
                      setWebsiteSearch('');
                    }}
                  >
                    {selectedWebsite.value === opt.value && <span className="website-dropdown-check">✔</span>}
                    <span className="website-dot" style={{ background: opt.color }} />
                    {opt.label}
                  </div>
                ))}
              </div>
            )}
          </div>
          <div className="status-dropdown-wrapper">
            <div
              className="status-dropdown-selected"
              onClick={() => setStatusDropdownOpen(v => !v)}
              tabIndex={0}
            >
              {selectedStatus.label}
              <span className="status-dropdown-arrow">▼</span>
            </div>
            {statusDropdownOpen && (
              <div className="status-dropdown-menu">
                {pageStatusOptions.map(opt => (
                  <div
                    key={opt.value}
                    className={`status-dropdown-option${selectedStatus.value === opt.value ? ' selected' : ''}`}
                    onClick={() => {
                      setSelectedStatus(opt);
                      setStatusDropdownOpen(false);
                    }}
                  >
                    {selectedStatus.value === opt.value && <span className="status-dropdown-check">✔</span>}
                    {opt.label}
                  </div>
                ))}
              </div>
            )}
          </div>
          <div className="sort-dropdown-wrapper">
            <div
              className="sort-dropdown-selected"
              onClick={() => setSortDropdownOpen(v => !v)}
              tabIndex={0}
            >
              {selectedSort.label}
              <span className="sort-dropdown-arrow">▼</span>
            </div>
            {sortDropdownOpen && (
              <div className="sort-dropdown-menu">
                {sortOptions.map(opt => (
                  <div
                    key={opt.value}
                    className={`sort-dropdown-option${selectedSort.value === opt.value ? ' selected' : ''}`}
                    onClick={() => {
                      setSelectedSort(opt);
                      setSortDropdownOpen(false);
                    }}
                  >
                    {selectedSort.value === opt.value && <span className="sort-dropdown-check">✔</span>}
                    {opt.label}
                  </div>
                ))}
              </div>
            )}
          </div>
          <button className="create-page-btn" onClick={() => setShowCreatePage(true)}>+ Create Page</button>
        </div>
        {showForm && (
          <form className="add-page-form" onSubmit={handleAddPage}>
            <input
              type="text"
              name="title"
              placeholder="Page Title"
              value={form.title}
              onChange={handleInputChange}
              required
            />
            <input
              type="text"
              name="url"
              placeholder="/url"
              value={form.url}
              onChange={handleInputChange}
              required
            />
            <select name="status" value={form.status} onChange={handleInputChange}>
              <option value="Published">Published</option>
              <option value="Draft">Draft</option>
            </select>
            <button type="submit">Create</button>
          </form>
        )}
        <div className="pages-table-container">
          <table className="pages-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Status</th>
                <th>Author</th>
                <th>Last Updated</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredPages.map(page => (
                <tr key={page.id}>
                  <td>
                    <div className="page-title-cell">
                      <span className="page-title-bold">{page.title}</span>
                      <div className="page-url-cell">{page.url}</div>
                    </div>
                  </td>
                  <td>
                    <span className={`status-badge ${page.status === 'Published' ? 'published' : 'draft'}`}>{page.status}</span>
                  </td>
                  <td>
                    <div className="author-cell">
                      <img src={page.author.avatar} alt="avatar" className="author-avatar" />
                      <span>{page.author.name}</span>
                    </div>
                  </td>
                  <td>{timeAgo(page.updated)}</td>
                  <td className="actions-cell">
                    <button className="action-link">Copy Link</button>
                    <button className="action-edit">Edit</button>
                    <button className="action-delete">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Pages;
