import React, { useState } from 'react';
import { FaThLarge, FaList, FaUpload, FaFileAlt, FaEye, FaDownload, FaTrash } from 'react-icons/fa';
import './images.css';

const mediaItems = [
  {
    id: 1,
    type: 'image',
    src: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80',
    title: 'Beach Sunset',
    meta: 'image/jpeg • 1.19 MB • 1920x1080',
  },
  {
    id: 2,
    type: 'image',
    src: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80',
    title: 'Company Logo',
    meta: 'image/png • 54.69 KB • 512x512',
  },
  {
    id: 3,
    type: 'file',
    title: 'Product Brochure',
    meta: 'application/pdf • 2.38 MB',
  },
];

const MediaLibrary = () => {
  const [view, setView] = useState('grid');
  const [mediaType, setMediaType] = useState('all');
  const [sortOption, setSortOption] = useState('newest');

  // Filter media items based on selected type
  let filteredMediaItems = mediaItems.filter(item => {
    if (mediaType === 'all') return true;
    if (mediaType === 'image') return item.type === 'image';
    if (mediaType === 'document') return item.type === 'file';
    if (mediaType === 'video') return item.type === 'video';
    return true;
  });

  // Sort logic
  filteredMediaItems = [...filteredMediaItems];
  if (sortOption === 'newest') {
    filteredMediaItems.sort((a, b) => (b.id - a.id));
  } else if (sortOption === 'oldest') {
    filteredMediaItems.sort((a, b) => (a.id - b.id));
  } else if (sortOption === 'az') {
    filteredMediaItems.sort((a, b) => (a.title || '').localeCompare(b.title || ''));
  } else if (sortOption === 'za') {
    filteredMediaItems.sort((a, b) => (b.title || '').localeCompare(a.title || ''));
  }

  return (
    <div className="media-library-container">
      <div className="media-library-header">Media Library</div>
      <div className="media-library-toolbar">
        <input className="media-search" placeholder="Search media..." />
        <select className="media-dropdown" value={mediaType} onChange={e => setMediaType(e.target.value)}>
          <option value="all">All media items</option>
          <option value="image">Images</option>
          <option value="document">Documents</option>
          <option value="video">Videos</option>
        </select>
        <select className="media-dropdown" value={sortOption} onChange={e => setSortOption(e.target.value)}>
          <option value="newest">Date: Newest first</option>
          <option value="oldest">Date: Oldest first</option>
          <option value="az">Name: A-Z</option>
          <option value="za">Name: Z-A</option>
        </select>
        <div className="media-toggle-group">
          <button
            className={`media-toggle-btn${view==='grid'?' active':''}`}
            onClick={()=>setView('grid')}
            aria-label="Grid View"
            type="button"
          >
            <FaThLarge />
          </button>
          <button
            className={`media-toggle-btn${view==='list'?' active':''}`}
            onClick={()=>setView('list')}
            aria-label="List View"
            type="button"
          >
            <FaList />
          </button>
        </div>
        <button className="media-upload-btn"><FaUpload style={{marginRight:6}} /> Upload Files</button>
      </div>
      {view === 'grid' ? (
        <div className="media-grid">
          {filteredMediaItems.map(item => (
            <div className="media-card" key={item.id}>
              {item.type === 'image' ? (
                <img className="media-card-img" src={item.src} alt={item.title} />
              ) : (
                <div className="media-card-img media-card-file"><FaFileAlt size={38} color="#e74c3c" /></div>
              )}
              <div className="media-card-actions">
                <button className="media-card-action-btn"><FaEye /></button>
                <button className="media-card-action-btn"><FaDownload /></button>
                <button className="media-card-action-btn"><FaTrash /></button>
              </div>
              <div className="media-card-title">{item.title}</div>
              <div className="media-card-meta">{item.meta}</div>
            </div>
          ))}
        </div>
      ) : (
        <div className="media-list-view">
          {filteredMediaItems.map(item => (
            <div className="media-list-card" key={item.id}>
              <div className="media-list-thumb">
                {item.type === 'image' ? (
                  <img className="media-list-img" src={item.src} alt={item.title} />
                ) : (
                  <FaFileAlt size={48} color="#e74c3c" />
                )}
              </div>
              <div className="media-list-info">
                <div className="media-list-title">{item.title}</div>
                <div className="media-list-meta">{item.meta}</div>
              </div>
              <div className="media-list-actions">
                <button className="media-list-action-btn"><FaEye /></button>
                <button className="media-list-action-btn"><FaDownload /></button>
                <button className="media-list-action-btn"><FaTrash /></button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MediaLibrary; 