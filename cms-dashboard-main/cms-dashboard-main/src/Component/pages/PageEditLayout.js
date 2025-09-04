import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import SEOCard from './SEOCard';
import './pages.css';

const tabList = [
  { label: 'Content', key: 'content' },
  { label: 'Page Components', key: 'components' },
  { label: 'SEO', key: 'seo' },
  { label: 'History', key: 'history' },
];

const PageEditLayout = () => {
  const { id, tab } = useParams();
  const navigate = useNavigate();
  const activeTab = tab || 'content';

  const handleTabClick = (key) => {
    navigate(`/pages/edit/${id}/${key}`);
  };

  return (
    <div className="page-edit-layout">
      <div className="page-edit-main">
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
            <div className="editor-card">Content Editor Placeholder</div>
          )}
          {activeTab === 'components' && (
            <div className="editor-card">Page Components Placeholder</div>
          )}
          {activeTab === 'seo' && (
            <div className="editor-card">SEO Tab Placeholder</div>
          )}
          {activeTab === 'history' && (
            <div className="editor-card">History Tab Placeholder</div>
          )}
        </div>
      </div>
      <div className="page-edit-side">
        <SEOCard />
      </div>
    </div>
  );
};

export default PageEditLayout; 