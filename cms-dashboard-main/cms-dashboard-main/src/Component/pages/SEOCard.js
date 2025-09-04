import React, { useState } from 'react';
import './pages.css';

const SEOCard = () => {
  const [metaTitle, setMetaTitle] = useState('');
  const [metaDesc, setMetaDesc] = useState('');
  const url = 'https://example.com/page-slug';

  return (
    <div className="seo-card">
      <div className="seo-title">SEO</div>
      <label className="seo-label">Meta Title</label>
      <input
        className="seo-input"
        type="text"
        placeholder="Meta title (for search engines)"
        value={metaTitle}
        onChange={e => setMetaTitle(e.target.value)}
      />
      <label className="seo-label">Meta Description</label>
      <textarea
        className="seo-input"
        placeholder="Meta description (for search engines)"
        value={metaDesc}
        onChange={e => setMetaDesc(e.target.value)}
      />
      <div className="seo-label" style={{marginTop: '1rem'}}>Google Preview</div>
      <div className="seo-preview">
        <div className="seo-preview-title">{metaTitle || 'Page Title'}</div>
        <div className="seo-preview-url">{url}</div>
        <div className="seo-preview-desc">{metaDesc || 'Add a meta description to improve SEO.'}</div>
      </div>
    </div>
  );
};

export default SEOCard; 