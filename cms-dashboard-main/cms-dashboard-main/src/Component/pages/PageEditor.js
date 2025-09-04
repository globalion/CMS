import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './pages.css';
import SEOCard from './SEOCard';

const tabList = [
  { label: 'Content', key: 'content' },
  { label: 'Page Components', key: 'components' },
  { label: 'SEO', key: 'seo' },
  { label: 'History', key: 'history' },
];

const PageEditor = () => {
  const { id, tab } = useParams();
  const navigate = useNavigate();
  const activeTab = tab || 'content';

  const handleTabClick = (key) => {
    navigate(`/pages/edit/${id}/${key}`);
  };

  return (
    <div className="page-editor-container">
      <div className="page-editor-tabs">
        {tabList.map(t => (
          <button
            key={t.key}
            className={`page-editor-tab${activeTab === t.key ? ' page-editor-tab-active' : ''}`}
            onClick={() => handleTabClick(t.key)}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div className="page-editor-content">
        {activeTab === 'content' && (
          <div className="editor-card">
            <div className="editor-header">
              <div className="editor-title">Page Content</div>
              <button className="editor-import-btn">Import Content</button>
            </div>
            <div className="editor-tabs">
              <button className="editor-tab editor-tab-active">Formatting</button>
              <button className="editor-tab">Insert</button>
              <button className="editor-tab">Advanced</button>
            </div>
            <div className="editor-toolbar">
              {/* Toolbar buttons placeholder */}
              <button>B</button>
              <button>I</button>
              <button>U</button>
              {/* ...more toolbar buttons... */}
            </div>
            <div className="editor-area">
              <textarea className="editor-textarea" placeholder="Start writing..." />
            </div>
            <div className="editor-footer">
              <button className="editor-ai-btn">AI Assist</button>
              <span className="editor-wordcount">0 words | 0 chars</span>
            </div>
          </div>
        )}
        {activeTab === 'components' && (
          <div className="components-card">
            <div className="components-toolbar">
              <button>Row</button>
              <button>Image</button>
              <button>Gallery</button>
              <button>Video</button>
              <button>Text Block</button>
              <button>Table</button>
            </div>
            <div className="components-dropzone">
              Drag components here or click a component above to add
            </div>
          </div>
        )}
        {activeTab === 'seo' && (
          <SEOCard />
        )}
        {activeTab === 'history' && (
          <div className="history-card">
            <div>Revision 1 - 2 hours ago</div>
            <div>Revision 2 - 1 day ago</div>
            <div>Revision 3 - 3 days ago</div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PageEditor; 